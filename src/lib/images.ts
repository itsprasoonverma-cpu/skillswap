/*
  Every image on the site goes through this map. The files in
  public/images/ are generated placeholders: replace them with your own
  photography and illustration (same file names), or point a key at a new URL.
  The cut-outs (palms, tiger, flamingo) are transparent WebP.

  Paths start from the base path in vite.config.ts, so the images also load
  when the app is served from a sub-path such as /skillswap/.
*/
const base = import.meta.env.BASE_URL

export const IMAGES = {
  portrait: `${base}images/portrait.webp`,
  palms: `${base}images/palms.webp`,
  tiger: `${base}images/tiger.webp`,
  flamingo: `${base}images/flamingo.webp`,
  coverCourse: `${base}images/cover-course.webp`,
  coverGrids: `${base}images/cover-grids.webp`,
  coverColour: `${base}images/cover-colour.webp`,
  coverType: `${base}images/cover-type.webp`,
  coverMotion: `${base}images/cover-motion.webp`,
  bookTimeBank: `${base}images/books/time-bank.jpg`,
  bookTeachLikeAHuman: `${base}images/books/teach-like-a-human.jpg`,
  bookLearningInPublic: `${base}images/books/learning-in-public.jpg`,
  bookTwoHourRule: `${base}images/books/two-hour-rule.jpg`,
} as const

export type ImageKey = keyof typeof IMAGES
