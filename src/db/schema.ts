import { pgTable, integer, text, timestamp } from "drizzle-orm/pg-core";
import { nanoid } from "nanoid";

export const taskSchema = pgTable("task_table", {
    id: text("id").primaryKey()
        .$defaultFn(() => nanoid())
    ,
    title: text("title").notNull(),
    description: text("description").notNull(),
    order: integer("order").notNull(),
})
