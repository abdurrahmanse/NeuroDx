import type { Publication } from "../domain/publication.schema";
import { PublicationItem } from "./publication-item";

export function PublicationList({ publications }: { publications: Publication[] }) {
  return (
    <ul className="divide-y">
      {publications.map((publication) => (
        <li key={publication.id}>
          <PublicationItem publication={publication} />
        </li>
      ))}
    </ul>
  );
}
