import { type SchemaTypeDefinition } from "sanity";
import { project } from "./project";
import { category } from "./category";
import { about } from "./about";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, category, about],
};
