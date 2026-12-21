export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#fbfbf8] transition-opacity"
      aria-label="Loading content"
      role="status"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#0b0b0c]/15 border-t-[#2261e9] animate-spin" />
        <span className="font-['Funnel_Display',sans-serif] text-xs font-medium tracking-wider uppercase text-[#0b0b0c]/50">
          Loading
        </span>
      </div>
    </div>
  );
}
