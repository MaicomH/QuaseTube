import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'videos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.string('title').notNullable()
      table.text('description').nullable()
      table.string('channel').nullable()

      // Vídeo do YouTube (por enquanto é o caminho principal)
      table.string('youtube_id').nullable()
      // Upload de arquivo (extra, para depois). Se não for fazer, apague esta linha
      table.string('video_path').nullable()

      table
        .integer('user_id')
        .unsigned()
        .references('id')
        .inTable('users')
        .onDelete('CASCADE')
        .notNullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}