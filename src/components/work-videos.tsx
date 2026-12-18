import { DEMOS } from "@/lib/demos";

export function WorkVideos() {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 items-stretch gap-3 overflow-x-auto overscroll-x-contain px-4 pb-4 pt-1 no-scrollbar sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0">
      {DEMOS.map((demo) => (
        <li key={demo.id} data-testid={`work-video-${demo.id}`} className="surface flex w-[72%] max-w-[260px] shrink-0 snap-start flex-col overflow-hidden sm:w-64">
          <video
            aria-label={`${demo.title} featured demo video`}
            controls
            playsInline
            preload="none"
            poster={demo.poster}
            src={demo.video}
            width={540}
            height={960}
            className="aspect-[9/16] w-full shrink-0 bg-foreground object-contain"
          >
            Your browser does not support video playback. <a href={demo.video}>Open demo video</a>.
          </video>
          <div className="flex-1 p-3.5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
              <h3 className="break-words text-sm font-bold leading-snug">{demo.title}</h3>
              <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-semibold tabular-nums text-secondary-foreground">{demo.duration}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{demo.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}