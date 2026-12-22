export type GalleryCategory = 'lawns' | 'landscaping' | 'holiday'

export type GalleryItem = {
  src: string
  alt: string
  category: GalleryCategory
  /** Kept out of the public gallery until the photo is confirmed. */
  hold?: boolean
}

/**
 * Drop client photos into:
 *   public/assets/gallery/lawns/
 *   public/assets/gallery/holiday/
 * then add an entry here with src, alt, and category.
 * Landscaping photos can stay in gallery/lawns/; set category to 'landscaping'.
 * Set hold: true to keep a photo registered but out of the public galleries.
 */
export const GALLERY: GalleryItem[] = [
  // Existing lawns
  {
    src: '/assets/gallery/lawns/lawn-striped-home.jpg',
    alt: 'Professionally striped residential lawn',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-01.jpg',
    alt: 'Landscaped residential front yard',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-02.jpg',
    alt: 'Stone retaining wall landscaping project',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-03.jpg',
    alt: 'Garden bed refresh with mulch and plantings',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-04.jpg',
    alt: 'Stone border landscaping along a lawn edge',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-project-05.jpg',
    alt: 'Newly installed garden bed',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-odessa-entrance.jpg',
    alt: 'Odessa community entrance landscaping',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-stripe-field.png',
    alt: 'Wide striped lawn field after mowing',
    category: 'lawns',
  },
  // Added from live site gallery
  {
    src: '/assets/gallery/lawns/lawn-striped-backyard-fence.jpg',
    alt: 'Striped backyard lawn bordered by a wooden fence',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-backyard-tree.jpg',
    alt: 'Green backyard lawn with a mature shade tree',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-patio-firepit.jpg',
    alt: 'Mowed lawn beyond a patio with fire pit seating',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-diagonal-stripes.jpg',
    alt: 'Close-up of diagonal professional mowing stripes',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-sidewalk-edge.jpg',
    alt: 'Clean lawn edge along a concrete sidewalk',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-brick-home-front.jpg',
    alt: 'Front yard of a brick home with freshly maintained turf',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-mulched-evergreen-bed.jpg',
    alt: 'Freshly mulched planting bed with evergreen beside the house',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-yard-cleanup-trailer.jpg',
    alt: 'Dump trailer loaded with cut logs after yard cleanup',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-mulch-bed-brick-wall.jpg',
    alt: 'Garden bed refresh with dark mulch along a brick wall',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-front-curved-walk.jpg',
    alt: 'Residential front yard with a curved concrete walkway',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-front-straight-stripes.jpg',
    alt: 'Front yard lawn with clean straight mowing lines',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-pathside-turf.jpg',
    alt: 'Lush green lawn bordering a wide concrete path',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-landscape-rebuild.jpg',
    alt: 'Landscape rebuild with bare soil prepared for new plantings',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-simple-backyard.jpg',
    alt: 'Neatly mowed residential backyard lawn',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-stone-border-detail.jpg',
    alt: 'Stone masonry garden border detail',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-suburban-front.jpg',
    alt: 'Mowed front lawn of a suburban home',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-wide-striped-property.jpg',
    alt: 'Wide striped lawn stretching toward the house',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-alternating-stripes.jpg',
    alt: 'Front yard with alternating professional mowing stripes',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-turf-stripe-closeup.jpg',
    alt: 'Close-up of thick striped turf after mowing',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-mulch-pile-cleanup.jpg',
    alt: 'Wood mulch pile and trailer during yard cleanup',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-diagonal-backyard.jpg',
    alt: 'Backyard lawn with diagonal stripe pattern',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-sloped-front.jpg',
    alt: 'Sloped front lawn with clean professional mowing',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-stone-wall-edge.jpg',
    alt: 'Green lawn beside a low stone retaining wall',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-blue-sky-front.jpg',
    alt: 'Striped front yard under a clear blue sky',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-debris-trailer-load.jpg',
    alt: 'Trailer loaded with yard waste after cleanup',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-fenced-backyard-patio.jpg',
    alt: 'Fenced backyard lawn with patio seating area',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-open-neighborhood.jpg',
    alt: 'Open green lawn in a suburban neighborhood',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-side-yard-treatment.jpg',
    alt: 'Side yard lawn after seeding or turf treatment',
    category: 'lawns',
  },
  {
    src: '/assets/real-mower.jpg',
    alt: 'Lawn aeration equipment on a residential lawn in early spring',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-street-view-mow.jpg',
    alt: 'Street view of a newly mowed residential front lawn',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-cleanup-equipment.jpg',
    alt: 'Yard cleanup in progress with debris and equipment',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-crosshatch-backyard.jpg',
    alt: 'Backyard with intricate cross-hatch mowing pattern',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-island-bed-stripes.jpg',
    alt: 'Front yard landscaped island bed with striped turf',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-foundation-planting.jpg',
    alt: 'Foundation landscaping work along the side of a home',
    category: 'landscaping',
    hold: true,
  },
  {
    src: '/assets/gallery/lawns/lawn-narrow-fence-stripes.jpg',
    alt: 'Narrow striped lawn strip along a fence line',
    category: 'lawns',
  },
  {
    src: '/assets/gallery/lawns/lawn-weed-fabric-bed.jpg',
    alt: 'New landscape bed with weed fabric prepared for planting',
    category: 'landscaping',
  },
  // Added from client Drive share (lawn / hardscape)
  {
    src: '/assets/gallery/lawns/lawn-fountain-mulch-retaining-wall.jpg',
    alt: 'Curved stone retaining wall with mulch bed and decorative fountain',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-tiered-retaining-wall-ac.jpg',
    alt: 'Three-tier grey stone retaining wall beside a home foundation',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-retaining-wall-construction-loader.jpg',
    alt: 'Crew building a curved dark stone retaining wall with a compact loader',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-tiered-wall-straw-seeding.jpg',
    alt: 'Tiered dark stone retaining wall with straw over newly seeded soil',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-curved-tiered-wall-slope.jpg',
    alt: 'Curved multi-tier retaining wall stepped into a side-yard slope',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-curved-wall-river-rock-maple.jpg',
    alt: 'Curved tan stone wall with river rock bed and a Japanese maple',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-stone-stairs-retaining-wall.jpg',
    alt: 'Dark stone retaining wall with matching stairs beside a driveway',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-flagstone-walkway-mulch.jpg',
    alt: 'Natural flagstone walkway set in dark mulch along a white house',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-pea-gravel-foundation-border.jpg',
    alt: 'Clean pea gravel foundation border with landscape edging',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-front-yard-island-bed-wall.jpg',
    alt: 'Front yard with river-rock island bed and stone retaining wall',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-dusk-fountain-sign-bed.jpg',
    alt: 'Front bed with stone wall and lit rock fountain at dusk',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-river-rock-evergreen-maples.jpg',
    alt: 'River rock garden bed with pruned evergreen and Japanese maples',
    category: 'landscaping',
  },
  {
    src: '/assets/gallery/lawns/lawn-patio-stone-steps-terraces.jpg',
    alt: 'Multi-tier grey stone retaining wall and steps from a patio',
    category: 'landscaping',
  },
  // Holiday lighting — real installs from live site (placeholders removed)
  {
    src: '/assets/gallery/holiday/holiday-install-01.jpg',
    alt: 'Home with professionally installed holiday lighting at night',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-install-boom-lift.jpg',
    alt: 'Crew installing warm white roofline lights with a boom lift',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-ranch-warm-white.jpg',
    alt: 'Ranch home with warm white holiday lights tracing the roofline',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-blue-roofline.jpg',
    alt: 'Home outlined with bright blue holiday lighting at night',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-long-white-roofline.jpg',
    alt: 'Long single-story home with white lights along the roof',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-white-gables.jpg',
    alt: 'Modern home with alternating red and white gable lights',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-multicolor-split-level.jpg',
    alt: 'Split-level home with multicolor holiday lights on the roofline',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-green-red-peaks.jpg',
    alt: 'Two-story home with green and red lights on roof peaks',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-purple-porch-white.jpg',
    alt: 'Two-story home with purple roofline lights and warm porch lighting',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-purple-white-wide.jpg',
    alt: 'Wide night view of a home with purple and white holiday lights',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-garage-warm-white.jpg',
    alt: 'Home and garage outlined in warm white holiday lights',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-porch-white-ridge.jpg',
    alt: 'Dark-sided home with white lights along the roof ridge',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-white-lawn-accents.jpg',
    alt: 'Ranch home with red and white roofline lights and lawn accents',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-blue-gables-driveway.jpg',
    alt: 'Suburban home with blue gable lights and cars in the driveway',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-complex-white-roofline.jpg',
    alt: 'Tall home with a complex white-lit roofline across the lawn',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-blue-red-roofline-detail.jpg',
    alt: 'Close-up of blue and red holiday lights on a roofline',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-green-red-snowy.jpg',
    alt: 'Home with green and red holiday lights over a snowy lawn',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-warm-white-two-story.jpg',
    alt: 'Two-story home with warm white professional holiday lighting',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-commercial-pony-express.jpg',
    alt: 'Commercial storefront with red holiday lights along the facade',
    category: 'holiday',
  },
  // Added from client Drive share (holiday lighting)
  {
    src: '/assets/gallery/holiday/holiday-multicolor-grey-gables.jpg',
    alt: 'Grey two-story home with multicolor holiday lights on complex gables',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-white-porch-glow.jpg',
    alt: 'Two-story home with red and white roofline lights and a warm red porch glow',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-green-white-ranch-trees.jpg',
    alt: 'Ranch home with green and white roofline lights and lit entry trees',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-green-basketball-drive.jpg',
    alt: 'Suburban home with alternating red and green lights along the roofline',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-cool-white-stone-garage.jpg',
    alt: 'Modern home with cool white holiday lights tracing stone and garage gables',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-white-blue-patriotic.jpg',
    alt: 'Two-story home outlined in red, white, and blue holiday lights',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-roofline-reindeer.jpg',
    alt: 'Home with bright red roofline lights and illuminated reindeer on the lawn',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-white-green-lit-tree.jpg',
    alt: 'Home with red, white, and green roofline lights and a lit front-yard tree',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-warm-orange-roofline-dusk.jpg',
    alt: 'Single-story home at dusk with warm orange holiday lights on the roofline',
    category: 'holiday',
  },
  {
    src: '/assets/gallery/holiday/holiday-red-green-white-red-truck.jpg',
    alt: 'Two-story home with red, green, and white lights and a red truck in the drive',
    category: 'holiday',
  },
]

export const GALLERY_BY_CATEGORY = {
  lawns: GALLERY.filter((item) => item.category === 'lawns' && !item.hold),
  landscaping: GALLERY.filter((item) => item.category === 'landscaping' && !item.hold),
  holiday: GALLERY.filter((item) => item.category === 'holiday' && !item.hold),
} as const
