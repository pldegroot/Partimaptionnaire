import { Router } from "express";
import { z } from "zod";
import { Pool } from "pg";
import { parsePartimapKml } from "../services/kmlParser.js";
import { addProject, getProject, listProjects } from "../services/projectStore.js";

const router = Router();
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const projectSchema = z.object({
  kml: z.string().min(1),
});

const geometrySchema = z.object({
  type: z.string().min(1),
  coordinates: z.any(),
});

const contributionSchema = z.object({
  geometry: geometrySchema,
  properties: z.record(z.any()).optional().default({}),
  theme: z.string().optional(),
});

router.post("/projects", async (req, res) => {
  const parsed = projectSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Ongeldig request body",
      details: parsed.error.flatten(),
    });
  }

  try {
    const config = parsePartimapKml(parsed.data.kml);
    const id = crypto.randomUUID();
    const stored = addProject(config, id);

    return res.status(201).json(stored);
  } catch (error) {
    return res.status(422).json({
      error: (error as Error).message,
    });
  }
});

router.get("/projects", (_req, res) => {
  const projects = listProjects().map(({ id, title, description, createdAt }) => ({
    id,
    title,
    description,
    createdAt,
  }));

  return res.json(projects);
});

router.get("/projects/:id/config", (req, res) => {
  const project = getProject(req.params.id);

  if (!project) {
    return res.status(404).json({ error: "Project niet gevonden" });
  }

  return res.json(project);
});

router.get("/projects/:id/contributions", async (req, res) => {
  const projectId = req.params.id;

  const result = await pool.query(
    "SELECT id, project_id, theme, ST_AsGeoJSON(geometry) AS geometry, properties, created_at FROM contributions WHERE project_id = $1 ORDER BY created_at DESC",
    [projectId]
  );

  return res.json({
    type: "FeatureCollection",
    features: result.rows.map((row) => ({
      type: "Feature",
      id: row.id,
      geometry: JSON.parse(row.geometry),
      properties: {
        projectId: row.project_id,
        theme: row.theme,
        ...row.properties,
        createdAt: row.created_at,
      },
    })),
  });
});

router.post("/projects/:id/contributions", async (req, res) => {
  const projectId = req.params.id;
  const parsed = contributionSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Ongeldige bijdrage",
      details: parsed.error.flatten(),
    });
  }

  const { geometry, properties, theme } = parsed.data;

  const result = await pool.query(
    "INSERT INTO contributions (project_id, theme, geometry, properties) VALUES ($1, $2, ST_SetSRID(ST_GeomFromGeoJSON($3), 4326), $4) RETURNING id, created_at",
    [projectId, theme ?? null, JSON.stringify(geometry), properties]
  );

  return res.status(201).json({
    id: result.rows[0].id,
    createdAt: result.rows[0].created_at,
  });
});

export default router;
