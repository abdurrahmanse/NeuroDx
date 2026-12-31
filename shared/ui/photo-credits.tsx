import { listMedia } from "@/shared/lib/media";

export function PhotoCredits() {
  return (
    <details className="text-sm text-muted-foreground">
      <summary className="cursor-pointer font-medium">Photo credits (public domain and CC0)</summary>
      <ul className="mt-4 columns-1 gap-8 md:columns-2">
        {listMedia().map((item) => (
          <li key={item.key} className="mb-2 break-inside-avoid">
            <a href={item.source} target="_blank" rel="noopener noreferrer" className="fx-link">
              {item.title} · {item.license}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
