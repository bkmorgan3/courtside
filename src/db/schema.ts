import { pgTable, uuid, varchar, text, timestamp, boolean, integer, check } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { createInsertSchema } from 'drizzle-zod'

export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    email: varchar('email', {length: 255}).notNull().unique(),
    username: varchar('username', {length: 50}).notNull().unique(),
    password: varchar('password', {
    length: 255,
    }).notNull(),
    skillLevel: varchar('skill_level', {length: 20}),
    locationCity: varchar('location_city', {length: 20}),
    locationState: varchar('location_state', {length: 10}),
    bio: text('bio'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    isActive: boolean('is_active').default(true)

},(table) => ({
    skillLevelCheck: check('skill_level_check', sql`${table.skillLevel} IN ('beginner', 'intermediate', 'advanced', 'pro')`)
}))

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

export const insertUserSchema = createInsertSchema(users)