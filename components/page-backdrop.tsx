/**
 * The hero background painted once behind the whole page, so every section
 * sits on the exact same gradient, glow, grid and grain with no seams.
 */
export function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(125%_90%_at_50%_-12%,#2b156b_0%,#0e0724_44%,#05030c_80%)]" />
      <div className="absolute -bottom-48 -left-40 size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(130,83,255,0.34),transparent_65%)] blur-2xl" />
      <div className="absolute -right-44 top-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.16),transparent_65%)] blur-2xl" />
      <div className="grid-fade absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
