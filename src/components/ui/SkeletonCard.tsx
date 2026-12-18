export function SkeletonCard() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="aspect-[3/4] w-full bg-[#EFE7DB]" />
      <div className="h-2.5 w-20 bg-[#EFE7DB]" />
      <div className="h-5 w-3/4 bg-[#EFE7DB]" />
      <div className="h-3 w-1/2 bg-[#EFE7DB]" />
    </div>
  )
}
