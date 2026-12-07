import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Video from '#models/video'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    const user = await User.firstOrFail()

    await Video.updateOrCreateMany('youtubeId', [
      { title: 'Introdução ao AdonisJS', description: 'Com esse vídeo e os seguintes, você aprenderá tudo que tem pra saber sobre o AdonisJS.', channel: 'Adocasts', youtubeId: 'JoEuKrs1HLs', userId: user.id },
      { title: 'Rotas e views no AdonisJS 7', description: 'Como definir rotas e renderizar views.', channel: 'Adocasts', youtubeId: 'IGK-lW8jxrw', userId: user.id },
      { title: 'Sintaxe do Edge: views e tags', description: 'A sintaxe do EdgeJS para montar as páginas.', channel: 'Adocasts', youtubeId: 'yGYjsf9j-eU', userId: user.id },
      { title: 'Componentes, layouts e partials', description: 'Como organizar e reutilizar partes das páginas com o Edge.', channel: 'Adocasts', youtubeId: '20HA4C1uQHI', userId: user.id },
      { title: 'Validação e mensagens flash', description: 'Validar os dados de um formulário e mostrar mensagens ao usuário.', channel: 'Adocasts', youtubeId: 'CRLuVNMPxcY', userId: user.id },
      { title: 'Migrations do banco de dados', description: 'Como criar e alterar tabelas com migrations.', channel: 'Adocasts', youtubeId: 'kbzgiyTWs54', userId: user.id },
      { title: 'Middleware e agrupamento de rotas', description: 'Proteger rotas e aplicar regras a grupos de rotas.', channel: 'Adocasts', youtubeId: 's9iO5xPXyiw', userId: user.id },
      { title: 'Paginação no AdonisJS', description: 'Como dividir uma lista grande em páginas.', channel: 'Adocasts', youtubeId: 'TjBT1dix808', userId: user.id },
      { title: 'Vingadores: Doutor Destino', description: 'Filme nos cinemas em 16 de dezembro.', channel: 'Marvel Brasil', youtubeId: 'OCvR-nay2K0', userId: user.id },
      { title: 'Bootstrap CSS Framework - Curso completo para iniciantes', description: 'Grid, componentes, navbars, formulários e um projeto completo com Bootstrap 5.', channel: 'freeCodeCamp.org', youtubeId: '-qfEOE4vtxE', userId: user.id },
      { title: 'Learn Node.js - Tutorial completo para iniciantes', description: 'Tudo o que você precisa saber para começar com Node.js, incluindo o Express Router.', channel: 'freeCodeCamp.org', youtubeId: 'RLtyhwFtXQA', userId: user.id },
      { title: 'Node.js e Express.js - Curso completo', description: 'Do básico ao avançado: módulos, HTTP, Express, APIs REST e projetos práticos.', channel: 'freeCodeCamp.org', youtubeId: 'Oe421EPjeBE', userId: user.id },
    ])
  }
}