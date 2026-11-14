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
    router.on('/estudio').render('pages/videos/estudio').as('estudio')
    router.on('/videos').render('pages/videos/videos').as('videos')

    
    router.on('/dashboard').render('pages/dashboard').as('dashboard')

    router.get('/usuarios', [controllers.Users, 'index']).as('users.index')

    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())