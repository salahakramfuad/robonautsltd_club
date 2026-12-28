import type { GalleryVideo } from '@/types/gallery'
import { useTranslations } from 'next-intl'

/** Playable videos with captions. Nothing but the poster loads until play is pressed. */
export default function GalleryVideoGrid({ videos }: { videos: GalleryVideo[] }) {
  const t = useTranslations('gallery.videos')

  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:gap-8">
      {videos.map((video, index) => (
        <li key={video.url} className="min-w-0">
          <figure className="m-0 flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <video
              controls
              playsInline
              preload="none"
              poster={video.poster}
              src={video.url}
              aria-label={video.caption || t('label', { index: index + 1 })}
              className="aspect-video w-full bg-slate-950 object-contain"
            />
            {video.caption ? (
              <figcaption className="p-4 text-sm leading-relaxed text-gray-700 sm:p-5 sm:text-base">
                {video.caption}
              </figcaption>
            ) : null}
          </figure>
        </li>
      ))}
    </ul>
  )
}
