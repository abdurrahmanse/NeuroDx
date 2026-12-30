declare module "@citation-js/core" {
  export class Cite {
    constructor(data: unknown);
    data: unknown;
    format(format: string): unknown;
  }
}
declare module "@citation-js/plugin-bibtex";
