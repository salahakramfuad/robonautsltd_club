import type { GalleryVideo } from '@/types/gallery'

/** Cloudinary's per-video limit on the Free plan; also its single-request upload limit. */
export const MAX_GALLERY_VIDEO_BYTES = 100 * 1024 * 1024
export const GALLERY_VIDEO_FORMATS = ['mp4', 'mov', 'webm']
export const MAX_GALLERY_VIDEO_CAPTION = 500

const CLOUDINARY_VIDEO = /^https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\//

export function isCloudinaryVideoUrl(url: string): boolean {
  return CLOUDINARY_VIDEO.test(url)
}

/** Still frame of a Cloudinary video, taken `second` seconds in. */
export function cloudinaryVideoPoster(url: string, second = 2): string {
  return url
    .replace('/video/upload/', `/video/upload/so_${second},w_1280,c_limit,q_auto/`)
    .replace(/\.[a-z0-9]+$/i, '.jpg')
}

/** Reads stored or submitted videos, dropping anything that is not a Cloudinary video. */
export function mapGalleryVideos(raw: unknown): GalleryVideo[] {
  if (!Array.isArray(raw)) return []
  const videos: GalleryVideo[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue
    const { url, poster, caption } = item as Record<string, unknown>
    if (typeof url !== 'string' || !isCloudinaryVideoUrl(url.trim())) continue
    const cleanUrl = url.trim()
    videos.push({
      url: cleanUrl,
      poster:
        typeof poster === 'string' && isCloudinaryVideoUrl(poster) ? poster : cloudinaryVideoPoster(cleanUrl),
      caption: typeof caption === 'string' ? caption.trim().slice(0, MAX_GALLERY_VIDEO_CAPTION) : '',
    })
  }
  return videos
}
