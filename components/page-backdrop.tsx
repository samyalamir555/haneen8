/**
 * The hero background painted once behind the whole page, so every section
 * sits on the exact same gradient, glow, grid and grain with no seams.
 */
export function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="page-backdrop absolute inset-0" />
      <div className="page-backdrop-violet absolute -bottom-48 -left-40 size-[46rem] rounded-full blur-2xl" />
      <div className="page-backdrop-aqua absolute -right-44 top-1/4 size-[40rem] rounded-full blur-2xl" />
      <div className="grid-fade absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
