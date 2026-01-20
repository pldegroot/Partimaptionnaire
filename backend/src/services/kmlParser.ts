import { XMLParser } from "fast-xml-parser";
import { ProjectConfig, ThemeConfig, QuestionConfig, GeometryType } from "../types.js";

const toArray = <T>(value?: T | T[]): T[] => {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
};

const normalizeText = (value?: string): string => (value ?? "").toString().trim();

const parseQuestions = (extendedData?: any): QuestionConfig[] => {
  if (!extendedData) return [];

  const dataNodes = toArray(extendedData.Data ?? extendedData.SchemaData?.SimpleData ?? []);

  return dataNodes
    .map((data: any, index: number) => {
      const name = normalizeText(data.name ?? data["@_name"] ?? `q${index + 1}`);
      const value = normalizeText(data.value ?? data["#text"] ?? data.Value ?? "");

      if (!name || !value) return null;

      const normalizedType = normalizeText(data.type ?? data["@_type"] ?? "text").toLowerCase();
      const typeMap: Record<string, QuestionConfig["type"]> = {
        text: "text",
        textarea: "textarea",
        select: "select",
        number: "number",
        date: "date",
        boolean: "boolean",
        checkbox: "boolean",
      };

      const required = normalizeText(data.required ?? data["@_required"] ?? "").toLowerCase();
      const options = normalizeText(data.options ?? data["@_options"] ?? "");

      return {
        id: name.replace(/\s+/g, "_").toLowerCase(),
        label: value,
        type: typeMap[normalizedType] ?? "text",
        required: required === "true",
        options: options ? options.split(",").map((opt) => opt.trim()).filter(Boolean) : undefined,
      } satisfies QuestionConfig;
    })
    .filter((item): item is QuestionConfig => Boolean(item));
};

const extractGeometryTypes = (placemarks: any[]): GeometryType[] => {
  const types = new Set<GeometryType>();

  placemarks.forEach((placemark) => {
    if (placemark.Point) types.add("Point");
    if (placemark.LineString) types.add("LineString");
    if (placemark.Polygon) types.add("Polygon");
    if (placemark.MultiGeometry) {
      if (placemark.MultiGeometry.Point) types.add("MultiPoint");
      if (placemark.MultiGeometry.LineString) types.add("MultiLineString");
      if (placemark.MultiGeometry.Polygon) types.add("MultiPolygon");
    }
  });

  return Array.from(types);
};

export const parsePartimapKml = (kmlText: string): ProjectConfig => {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    trimValues: true,
  });

  const parsed = parser.parse(kmlText);
  const document = parsed.kml?.Document ?? parsed.Document;

  if (!document) {
    throw new Error("KML mist Document element; controleer Partimap KML.md structuur.");
  }

  const folders = toArray(document.Folder);
  if (!folders.length) {
    throw new Error("KML bevat geen Folder elementen voor thema's.");
  }

  const themes: ThemeConfig[] = folders.map((folder: any, index: number) => {
    const placemarks = toArray(folder.Placemark);
    if (!placemarks.length) {
      throw new Error(`Folder '${normalizeText(folder.name ?? index + 1)}' mist Placemark data.`);
    }

    const geometryTypes = extractGeometryTypes(placemarks);
    const extendedData = placemarks[0]?.ExtendedData ?? folder.ExtendedData;

    return {
      id: normalizeText(folder.name ?? `theme-${index + 1}`).toLowerCase().replace(/\s+/g, "-"),
      title: normalizeText(folder.name ?? `Thema ${index + 1}`),
      description: normalizeText(folder.description ?? ""),
      geometryTypes: geometryTypes.length ? geometryTypes : ["Point"],
      questions: parseQuestions(extendedData),
    };
  });

  return {
    id: "project-placeholder",
    title: normalizeText(document.name ?? "Partimap Project"),
    description: normalizeText(document.description ?? ""),
    consentText: "Door verder te gaan ga je akkoord met de privacyverklaring.",
    themes,
    layers: [
      {
        id: "base-project-layer",
        title: "Inzendingen",
        type: "wfs",
        url: "https://geo.burosro.nl:8443/geoserver/web/",
        layerName: "partimap:contributions",
      },
    ],
  };
};
