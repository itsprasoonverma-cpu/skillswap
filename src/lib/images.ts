/*
  Every image on the site goes through this map. The files in
  public/images/ are generated placeholders: replace them with your own
  photography and illustration (same file names), or point a key at a new URL.
  The cut-outs (palms, tiger, flamingo) are transparent WebP.
*/
export const IMAGES = {
  portrait: '/images/portrait.webp',
  palms: '/images/palms.webp',
  tiger: '/images/tiger.webp',
  flamingo: '/images/flamingo.webp',
  coverCourse: '/images/cover-course.webp',
  coverGrids: '/images/cover-grids.webp',
  coverColour: '/images/cover-colour.webp',
  coverType: '/images/cover-type.webp',
  coverMotion: '/images/cover-motion.webp',
  bookTimeBank: '/images/books/time-bank.jpg',
  bookTeachLikeAHuman: '/images/books/teach-like-a-human.jpg',
  bookLearningInPublic: '/images/books/learning-in-public.jpg',
  bookTwoHourRule: '/images/books/two-hour-rule.jpg',
} as const

export type ImageKey = keyof typeof IMAGES
