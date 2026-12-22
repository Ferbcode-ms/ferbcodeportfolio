export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#fbfbf8] text-[#0b0b0c] bg-grid grid-page items-center justify-items-center"
      aria-label="Loading content"
      role="status"
    >
      <div className="col-span-4 md:col-span-12 relative">
        <span className="dither absolute inset-0 translate-1 rounded-full" />
        <div className="relative flex items-center gap-3 rounded-full border border-[#0b0b0c]/15 bg-[#ffffff] px-5 py-2.5">
          <span className="size-2.5 rounded-full bg-[#2261e9] animate-pulse" />
          <span className="font-display text-xs font-semibold tracking-widest uppercase text-[#0b0b0c]/75">
            Loading
          </span>
        </div>
      </div>
    </div>
  );
}
