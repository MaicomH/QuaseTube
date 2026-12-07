import vine from '@vinejs/vine'

/**
 * Validator para publicar um vídeo pelo Estúdio
 */
export const videoValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(100),
  description: vine.string().trim().maxLength(2000).nullable(),
  channel: vine.string().trim().maxLength(60).nullable(),
  link: vine.string().trim().url().nullable(),
})

/**
 * Validator para editar um vídeo (o link não muda)
 */
export const videoUpdateValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(100),
  description: vine.string().trim().maxLength(2000).nullable(),
  channel: vine.string().trim().maxLength(60).nullable(),
})