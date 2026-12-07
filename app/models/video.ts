import { VideoSchema } from '#database/schema'

export default class Video extends VideoSchema {
  
  get fileUrl() {
    return this.videoPath ? `/uploads/${this.videoPath}` : null
  }

  
  get thumbnailUrl() {
    if (this.thumbnailPath) return `/uploads/${this.thumbnailPath}`
    if (this.youtubeId) return `https://img.youtube.com/vi/${this.youtubeId}/hqdefault.jpg`
    return null
  }
}