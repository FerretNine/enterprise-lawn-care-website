export type GalleryCategory = 'lawns' | 'holiday'

export type GalleryItem = {
  src: string
  alt: string
  category: GalleryCategory
}

/**
 * Drop client photos into:
 *   public/assets/gallery/lawns/
 *   public/assets/gallery/holiday/
 * then add an entry here with src, alt, and category.
 */
export const GALLERY: GalleryItem[] = [
  {
    src: '/assets/gallery/lawns/lawn-striped-home.jpg',
    alt: 'Professionally striped residential lawn',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-01.jpg',
    alt: 'Landscaped residential front yard',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-02.jpg',
    alt: 'Stone retaining wall landscaping project',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-03.jpg',
    alt: 'Garden bed refresh with mulch and plantings',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-04.jpg',
    alt: 'Stone border landscaping along a lawn edge',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-05.jpg',
    alt: 'Newly installed garden bed',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-odessa-entrance.jpg',
    alt: 'Odessa community entrance landscaping',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-stripe-field.png',
    alt: 'Wide striped lawn field after mowing',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/holiday/holiday-install-01.jpg',
    alt: 'Home with professionally installed holiday lighting at night',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/placeholder-holiday-02.jpg',
    alt: 'Placeholder for holiday lighting install photo',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/placeholder-holiday-03.jpg',
    alt: 'Placeholder for holiday lighting install photo',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/placeholder-holiday-04.jpg',
    alt: 'Placeholder for holiday lighting install photo',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/placeholder-holiday-05.jpg',
    alt: 'Placeholder for holiday lighting install photo',
    category: 'holiday',
  },
]

export const GALLERY_BY_CATEGORY = {
  lawns: GALLERY.filter((item) => item.category === 'lawns'),
  holiday: GALLERY.filter((item) => item.category === 'holiday'),
} as const
