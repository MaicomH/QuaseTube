import type { HttpContext } from '@adonisjs/core/http'
import { updateProfileValidator } from '#validators/profile'

const cores = ['#0d6efd', '#6f42c1', '#d63384', '#dc3545', '#fd7e14', '#198754', '#20c997', '#6c757d']
const icones = ['🎬', '🎮', '🎵', '🚀', '😎', '🦊', '🐱', '⭐']

export default class ProfileController {
  async show({ view, auth }: HttpContext) {
    return view.render('pages/perfil/perfil', { user: auth.user!, cores, icones })
  }

  async update({ request, response, auth, session }: HttpContext) {
    const data = await request.validateUsing(updateProfileValidator)
    const user = auth.user!

    user.fullName = data.fullName
    user.avatarColor = data.avatarColor
    user.avatarIcon = data.avatarIcon === 'iniciais' ? null : data.avatarIcon
    await user.save()

    session.flash('success', 'Perfil atualizado!')
    return response.redirect().toRoute('perfil')
  }
}