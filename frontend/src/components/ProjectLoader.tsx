import { useEffect, useState } from "react";
import { Alert, Stack, Typography } from "@mui/material";

type ProjectConfig = {
  id: string;
  title: string;
  description?: string;
};

const ProjectLoader = () => {
  const [project, setProject] = useState<ProjectConfig | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProject = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/[INVULLEN]`);
        if (!response.ok) {
          throw new Error("Kon projectconfig niet laden.");
        }
        const data = (await response.json()) as ProjectConfig;
        setProject(data);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    void loadProject();
  }, []);

  return (
    <Stack spacing={1} sx={{ mb: 2 }}>
      <Typography variant="subtitle1">Projectstatus</Typography>
      {project && (
        <Alert severity="success">
          Config geladen voor <strong>{project.title}</strong>
        </Alert>
      )}
      {!project && !error && <Alert severity="info">Wachten op projectconfig...</Alert>}
      {error && <Alert severity="warning">{error}</Alert>}
    </Stack>
  );
};

export default ProjectLoader;
