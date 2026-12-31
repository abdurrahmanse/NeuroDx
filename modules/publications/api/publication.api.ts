import { createResourceApi } from "@/shared/api/resource-api";
import { publicationSchema, type Publication } from "../domain/publication.schema";

export const publicationApi = createResourceApi<Publication>("publications", publicationSchema);
