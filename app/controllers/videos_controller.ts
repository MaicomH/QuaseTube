import type { HttpContext } from '@adonisjs/core/http'
import Video from '#models/video'

export default class VideosController {
  
  async index({ view }: HttpContext) {
    const videos = await Video.query().orderByRaw('RANDOM()').limit(6)
    return view.render('pages/videos/index', { videos })
  }

  
  async lista({ request, view }: HttpContext) {
    const q = String(request.input('q', '')).trim()
    const consulta = Video.query().orderBy('id', 'desc')

    if (q) {
      const padrao = `%${q}%`
      consulta.where((grupo) => {
        grupo
          .where('title', 'like', padrao)
          .orWhere('description', 'like', padrao)
          .orWhere('channel', 'like', padrao)
      })
    }

    const videos = await consulta
    return view.render('pages/videos/videos', { videos, q })
  }
}