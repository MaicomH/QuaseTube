import vine from '@vinejs/vine'

/**
 * Validator to use when updating the profile (name and avatar)
 */
export const updateProfileValidator = vine.create({
  fullName: vine.string().trim().minLength(2).maxLength(60),
  avatarColor: vine.string().regex(/^#[0-9a-fA-F]{6}$/),
  avatarIcon: vine.string().maxLength(8),
})