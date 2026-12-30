import { getData } from "@/shared/http/api-client";
import { publicationSchema, type Publication } from "../domain/publication.schema";

export const fetchPublications = (): Promise<Publication[]> =>
  getData("publications", publicationSchema.array());
