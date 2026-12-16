declare module 'pagedjs' {
  export class Previewer {
    constructor(options?: unknown)
    preview(
      content: string | Node,
      stylesheets?: (string | object)[],
      renderTo?: HTMLElement,
    ): Promise<{ total: number; pages: unknown[] }>
  }
  /** Lớp gốc cho handler: phương thức trùng tên hook (onOverflow, afterPageLayout…) được paged.js gọi. Dùng ở src/lib/paged.ts. */
  export class Handler {
    constructor(chunker: unknown, polisher: unknown, caller: unknown)
  }
  export function registerHandlers(...handlers: (new (chunker: unknown, polisher: unknown, caller: unknown) => Handler)[]): void
}
