import { ProjectConfig } from "../types.js";

export type ProjectRecord = ProjectConfig & {
  createdAt: string;
};

const projectStore = new Map<string, ProjectRecord>();

export const addProject = (project: ProjectConfig, id: string): ProjectRecord => {
  const record: ProjectRecord = {
    ...project,
    id,
    createdAt: new Date().toISOString(),
  };
  projectStore.set(id, record);
  return record;
};

export const getProject = (id: string): ProjectRecord | undefined => {
  return projectStore.get(id);
};

export const listProjects = (): ProjectRecord[] => {
  return Array.from(projectStore.values());
};
