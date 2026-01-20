export type GeometryType = "Point" | "LineString" | "Polygon" | "MultiPoint" | "MultiLineString" | "MultiPolygon";

export type QuestionConfig = {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "date" | "boolean";
  required?: boolean;
  options?: string[];
};

export type ThemeConfig = {
  id: string;
  title: string;
  description?: string;
  geometryTypes: GeometryType[];
  questions: QuestionConfig[];
};

export type LayerConfig = {
  id: string;
  title: string;
  type: "wms" | "wfs";
  url: string;
  layerName: string;
  style?: string;
};

export type ProjectConfig = {
  id: string;
  title: string;
  description?: string;
  consentText?: string;
  themes: ThemeConfig[];
  layers: LayerConfig[];
};
