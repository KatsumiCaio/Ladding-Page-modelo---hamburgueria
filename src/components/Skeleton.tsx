export function SkeletonCard() {
  return (
    <div className="bg-zinc-900/70 border border-zinc-800/90 rounded-2xl p-5 flex flex-col justify-between animate-pulse">
      <div>
        <div className="w-full aspect-square rounded-xl bg-zinc-800/80 mb-5" />
        <div className="h-3 w-24 bg-zinc-800 rounded mb-2" />
        <div className="h-6 w-3/4 bg-zinc-800 rounded mb-3" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-zinc-800 rounded" />
          <div className="h-3 w-5/6 bg-zinc-800 rounded" />
        </div>
      </div>
      <div className="flex items-center justify-between pt-5 mt-5 border-t border-zinc-800/80">
        <div>
          <div className="h-3 w-16 bg-zinc-800 rounded mb-1" />
          <div className="h-5 w-20 bg-zinc-800 rounded" />
        </div>
        <div className="h-10 w-28 bg-zinc-800 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonTestimonial() {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 flex flex-col justify-between animate-pulse">
      <div>
        <div className="flex gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-3.5 h-3.5 bg-zinc-800 rounded" />
          ))}
        </div>
        <div className="space-y-2 mb-5">
          <div className="h-3.5 w-full bg-zinc-800 rounded" />
          <div className="h-3.5 w-5/6 bg-zinc-800 rounded" />
          <div className="h-3.5 w-4/6 bg-zinc-800 rounded" />
        </div>
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/70">
        <div className="w-9 h-9 rounded-full bg-zinc-800 shrink-0" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3.5 w-32 bg-zinc-800 rounded" />
          <div className="h-3 w-24 bg-zinc-800 rounded" />
        </div>
      </div>
    </div>
  );
}
