/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/', [controllers.Videos, 'index']).as('home')
    router.get('/videos', [controllers.Videos, 'lista']).as('videos.index')

    router.get('/estudio', [controllers.Studio, 'index']).as('estudio')
    router.post('/estudio', [controllers.Studio, 'store']).as('estudio.store')
    router.post('/estudio/:id/editar', [controllers.Studio, 'update']).as('estudio.update')
    router.post('/estudio/:id/remover', [controllers.Studio, 'destroy']).as('estudio.destroy')

    router.get('/perfil', [controllers.Profile, 'show']).as('perfil')
    router.post('/perfil', [controllers.Profile, 'update']).as('perfil.update')

    router.on('/dashboard').render('pages/dashboard').as('dashboard')
    router.get('/usuarios', [controllers.Users, 'index']).as('users.index')
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())