import { NextResponse } from 'next/server'
import cloudinary from '@/lib/cloudinary'
import { canCreateArea, canEditOthersArea, getServerSession } from '@/lib/auth'
import { GALLERY_VIDEO_FORMATS } from '@/lib/gallery-videos'

/**
 * Signs a gallery video upload. The browser sends the file straight to
 * Cloudinary, because videos are too large to pass through the Worker.
 */
export async function POST() {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!canCreateArea(session, 'gallery') && !canEditOthersArea(session, 'gallery')) {
    return NextResponse.json({ error: 'You do not have permission to upload gallery videos.' }, { status: 403 })
  }

  const { cloud_name, api_key, api_secret } = cloudinary.config()
  if (!cloud_name || !api_key || !api_secret) {
    return NextResponse.json({ error: 'Cloudinary is not configured.' }, { status: 500 })
  }

  const params = {
    allowed_formats: GALLERY_VIDEO_FORMATS.join(','),
    folder: 'gallery',
    timestamp: Math.floor(Date.now() / 1000),
  }
  const signature = cloudinary.utils.api_sign_request(params, api_secret)

  return NextResponse.json({
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloud_name}/video/upload`,
    fields: { ...params, api_key, signature },
  })
}
