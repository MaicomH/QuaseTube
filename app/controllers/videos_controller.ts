import type { HttpContext } from '@adonisjs/core/http'

export default class VideosController {
  async index({ view }: HttpContext) {
    const videos = [
      { title: 'Criando um site com AdonisJS', channel: 'Canal Dev', description: 'Aprenda passo a passo a criar aplicacoes.', youtubeId: 'dQw4w9WgXcQ' },
      { title: 'Dominando o Bootstrap 5', channel: 'Design Web', description: 'Dicas de componentes e layout.', youtubeId: 'M7lc1UVf-VE' },
      { title: 'O poder do Vite no Adonis', channel: 'Fullstack Brasil', description: 'Como o Vite acelera o projeto.', youtubeId: 'L_LUpnjgPso' }
    ]

    return view.render('pages/videos/index', { videos })
  }
}