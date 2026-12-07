import type { HttpContext } from '@adonisjs/core/http'
import { randomUUID } from 'node:crypto'
import { unlink } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import Video from '#models/video'
import { videoValidator, videoUpdateValidator } from '#validators/video'

type Arquivo = NonNullable<ReturnType<HttpContext['request']['file']>>

const REGRAS_VIDEO = { size: '300mb', extnames: ['mp4', 'webm', 'mov'] }
const REGRAS_THUMB = { size: '3mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] }


function extrairYoutubeId(link: string): string | null {
  try {
    const url = new URL(link)
    const host = url.hostname.replace('www.', '')
    let id: string | null = null

    if (host === 'youtu.be') {
      id = url.pathname.slice(1)
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (url.pathname === '/watch') {
        id = url.searchParams.get('v')
      } else {
        const match = url.pathname.match(/^\/(embed|shorts)\/([\w-]{11})/)
        id = match ? match[2] : null
      }
    }

    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}


async function salvarArquivo(arquivo: Arquivo): Promise<string> {
  const nome = `${randomUUID()}.${arquivo.extname ?? 'bin'}`
  await arquivo.move(app.makePath('public/uploads'), { name: nome })
  return nome
}


async function apagarArquivo(nome: string | null) {
  if (!nome) return
  try {
    await unlink(app.makePath('public/uploads', nome))
  } catch {
    
  }
}

export default class StudioController {
  
  async index({ view, auth }: HttpContext) {
    const videos = await Video.query().where('userId', auth.user!.id).orderBy('id', 'desc')
    return view.render('pages/videos/estudio', { videos })
  }

  
  async store({ request, response, auth, session }: HttpContext) {
    const data = await request.validateUsing(videoValidator)
    const videoFile = request.file('videoFile', REGRAS_VIDEO)
    const thumbnail = request.file('thumbnail', REGRAS_THUMB)

    if (videoFile && !videoFile.isValid) {
      session.flash('error', videoFile.errors[0].message)
      return response.redirect().back()
    }
    if (thumbnail && !thumbnail.isValid) {
      session.flash('error', thumbnail.errors[0].message)
      return response.redirect().back()
    }

    if (data.link && videoFile) {
      session.flash('error', 'Use o link do YouTube OU o arquivo, não os dois.')
      return response.redirect().back()
    }
    if (!data.link && !videoFile) {
      session.flash('error', 'Informe um link do YouTube ou envie um arquivo de vídeo.')
      return response.redirect().back()
    }

    let youtubeId: string | null = null
    if (data.link) {
      youtubeId = extrairYoutubeId(data.link)
      if (!youtubeId) {
        session.flash('error', 'Esse link não parece ser de um vídeo do YouTube.')
        return response.redirect().back()
      }
    }

    await Video.create({
      title: data.title,
      description: data.description,
      channel: data.channel,
      youtubeId,
      videoPath: videoFile ? await salvarArquivo(videoFile) : null,
      thumbnailPath: thumbnail ? await salvarArquivo(thumbnail) : null,
      userId: auth.user!.id,
    })

    session.flash('success', 'Vídeo publicado!')
    return response.redirect().toRoute('estudio')
  }

  async update({ request, response, params, auth, session }: HttpContext) {
    const video = await Video.query()
      .where('id', params.id)
      .where('userId', auth.user!.id)
      .firstOrFail()

    const data = await request.validateUsing(videoUpdateValidator)
    const thumbnail = request.file('thumbnail', REGRAS_THUMB)

    if (thumbnail && !thumbnail.isValid) {
      session.flash('error', thumbnail.errors[0].message)
      return response.redirect().back()
    }

    video.merge(data)
    if (thumbnail) {
      await apagarArquivo(video.thumbnailPath)
      video.thumbnailPath = await salvarArquivo(thumbnail)
    }
    await video.save()

    session.flash('success', 'Vídeo atualizado!')
    return response.redirect().toRoute('estudio')
  }

  
  async destroy({ response, params, auth, session }: HttpContext) {
    const video = await Video.query()
      .where('id', params.id)
      .where('userId', auth.user!.id)
      .firstOrFail()

    await apagarArquivo(video.videoPath)
    await apagarArquivo(video.thumbnailPath)
    await video.delete()

    session.flash('success', 'Vídeo removido.')
    return response.redirect().toRoute('estudio')
  }
}