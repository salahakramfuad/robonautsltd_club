export type GalleryImage = {
  url: string
}

export type GalleryVideo = {
  /** Cloudinary video URL */
  url: string
  /** Still image shown before playback */
  poster: string
  caption: string
}

export type GalleryGroup = {
  id: string
  title: string
  location: string
  images: GalleryImage[]
  videos: GalleryVideo[]
  /** Total images in album; may exceed `images.length` on lean listing payloads. */
  imageCount?: number
  sortOrder: number
  /** Manual display date; falls back to createdAt in UI when absent */
  displayDate?: Date | string | null
  createdAt: Date | string
  updatedAt: Date | string
  createdBy: string
}
