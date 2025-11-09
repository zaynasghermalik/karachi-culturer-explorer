import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Category enum for type safety
export const categoryEnum = ['food', 'art', 'events'] as const;
export type Category = typeof categoryEnum[number];

// Places table - stores Karachi cultural locations
export const places = pgTable("places", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  nameEn: text("name_en").notNull(),
  nameUr: text("name_ur").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionUr: text("description_ur").notNull(),
  category: text("category").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  neighborhood: text("neighborhood").notNull(),
  images: jsonb("images").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  hours: text("hours"),
  contact: text("contact"),
  address: text("address"),
  priceRange: text("price_range"),
  featured: text("featured").notNull().default('false'),
});

export const insertPlaceSchema = createInsertSchema(places).omit({
  id: true,
});

export type InsertPlace = z.infer<typeof insertPlaceSchema>;
export type Place = typeof places.$inferSelect;

// Client-side types for bookmarks and settings
export interface Bookmark {
  placeId: string;
  timestamp: number;
}

export interface UserSettings {
  language: 'en' | 'ur';
  lastCache?: number;
}

// Filter options
export interface PlaceFilters {
  category?: Category;
  neighborhood?: string;
  search?: string;
  openNow?: boolean;
}
