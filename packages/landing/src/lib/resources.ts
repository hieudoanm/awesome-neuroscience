import resourcesJson from '@/data/resources.json';
import {
  listCategories,
  type Resource,
} from '@awesome-neuroscience/data/resources';

const resources = resourcesJson as Resource[];

export const getResources = (): Resource[] => resources;

export const getCategories = (): string[] => listCategories(resources);
