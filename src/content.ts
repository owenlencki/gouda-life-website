/* ------------------------------------------------------------------
   Single source of truth for site content.

   Everything here is drawn from the business's REAL listings: their
   own site (and its AJAX content endpoints), Google reviews, Yelp,
   and the Waupaca County Post feature "Main Street gets cheesier"
   (James Card). Reviews are verbatim and attributed. Nothing is
   fabricated. A few items are flagged <verify> - see README notes.
------------------------------------------------------------------ */

// Resolve asset URLs against Vite's base so images work in local dev
// (served at /) and on GitHub Pages (served at /gouda-life-website/).
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const business = {
  name: 'The Gouda Life',
  fullName: 'The Gouda Life Cheese & Market',
  tagline: 'Cheese & Market',
  owner: 'Sheila Jacobsen', // <verify> - sourced from local press, not the shop's own site
  city: 'Waupaca',
  region: 'WI',
  phone: '(715) 942-2312',
  phoneHref: 'tel:+17159422312',
  email: 'thegoudalife@icloud.com', // <verify>
  address: {
    street: '112 N. Main St.',
    city: 'Waupaca',
    state: 'WI',
    zip: '54981',
  },
  mapsQuery: 'The+Gouda+Life+Cheese+%26+Market+112+N+Main+St+Waupaca+WI+54981',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100092184018435',
    instagram: 'https://www.instagram.com/thegoudalifewaupaca/',
    yelp: 'https://www.yelp.com/biz/the-gouda-life-cheese-and-market-waupaca',
  },
  areasServed: [
    'Waupaca',
    'Stevens Point',
    'Iola',
    'King',
    'Scandinavia',
    'Manawa',
    'Weyauwega',
    'Amherst',
  ],
} as const

export type Hour = { day: string; open: string; closed?: boolean }

// Reconciled from three sources (own site, Yelp/Yahoo, Google). Current.
export const hours: Hour[] = [
  { day: 'Monday', open: 'Closed', closed: true },
  { day: 'Tuesday', open: '10:00 AM – 4:00 PM' },
  { day: 'Wednesday', open: '10:00 AM – 4:00 PM' },
  { day: 'Thursday', open: '10:00 AM – 4:00 PM' },
  { day: 'Friday', open: '10:00 AM – 5:00 PM' },
  { day: 'Saturday', open: '10:00 AM – 5:00 PM' },
  { day: 'Sunday', open: 'Closed', closed: true },
]
export const hoursNote = 'Holiday hours may vary, so please call ahead.'

export type Offer = {
  title: string
  body: string
  image: string
  alt: string
}

export const offers: Offer[] = [
  {
    title: 'Hand-Cut Artisan Cheese',
    body: 'A rotating case of Wisconsin-made wedges and wheels, cut to order. Not sure what you like? Point at anything and we’ll slice you a taste first.',
    image: asset('images/offer-cheese.webp'),
    alt: 'An artisan cheese and charcuterie board at The Gouda Life in Waupaca, WI',
  },
  {
    title: 'Wine, Spirits & Cocktails',
    body: 'Fine wines, craft liquors, and an expanded cocktail-and-mixer selection picked to pair with the case, plus zero-proof options for the table.',
    image: asset('images/offer-wine.webp'),
    alt: 'Wine bottles and craft spirits on the shelves at The Gouda Life market',
  },
  {
    title: 'Custom Grazing Tables',
    body: 'Showstopping grazing tables and charcuterie boards built for your party, shower, or office spread. Salami roses included, stress not.',
    image: asset('images/offer-grazing.webp'),
    alt: 'A custom grazing board with cheese, grapes and salami roses from The Gouda Life',
  },
  {
    title: 'Gift Baskets & Market Finds',
    body: 'A curated gift boutique and specialty grocery: build-your-own Wisconsin gift boxes, local treats, candles, and that perfect host gift.',
    image: asset('images/offer-gift.webp'),
    alt: 'A curated Wisconsin gift box with cheese, peppers and honey from The Gouda Life',
  },
]

// REAL customer reviews, verbatim and attributed. (Star value for the
// Yelp review is shown conservatively per source.)
export type Review = {
  text: string
  author: string
  rating: number
  platform: string
}

export const reviews: Review[] = [
  {
    text:
      'A hidden gem in downtown Waupaca! Gouda Life is one of those rare finds that instantly becomes a favorite. From the moment you walk in, you’re greeted with warm, friendly service that makes every visit a pleasure. Their cheese selection is absolutely top-notch. Their charcuterie boards are truly next level. Beautifully arranged and thoughtfully curated, they’ve become my go-to gift.',
    author: 'Nicole Filiatrault',
    rating: 5,
    platform: 'Google',
  },
  {
    text:
      'Love this place. I visit as often as I can and buy a personal charcuterie box, gluten-free soda, and other miscellaneous goodies. The owner is super friendly, and I always end up chatting with her until another customer comes in.',
    author: 'Patrick Verner',
    rating: 5,
    platform: 'Google',
  },
  {
    text:
      'Such a cute local shop with very sweet owners. Lots of neat snacks and stuff that you don’t see other places, and good selection of wines. The daily soups are also a must try! Highly recommend a stop :)',
    author: 'Jellyshark',
    rating: 5,
    platform: 'Google',
  },
  {
    text:
      'Cute shop with cheese… need I say more? Stopped in and got a great bowl of mushroom soup and tried some cheese. The person working (assumed owner?) was really friendly.',
    author: 'John F.',
    rating: 4,
    platform: 'Yelp',
  },
  {
    text:
      'Great place. Found a lot of jams and cheeses I did not see elsewhere, and they are pet friendly. Definitely worth the stop.',
    author: 'Sophia VanDyke',
    rating: 5,
    platform: 'Google',
  },
  {
    text:
      'Very good place to go. The owner is great and very knowledgeable. Also great conversation.',
    author: 'Jeff Peters',
    rating: 5,
    platform: 'Google',
  },
]

// Honest framing: we don't publish a fabricated aggregate. We show the
// real reviews and the platforms they came from.
export const reviewMeta = {
  platforms: 'Google, Yelp & Facebook',
  heroQuote: 'A hidden gem in downtown Waupaca.',
  heroQuoteAuthor: 'Nicole F.',
}

// Founding / origin story - distilled from the Waupaca County Post
// feature and the shop's own About copy.
export const story = {
  eyebrow: 'Our Story',
  heading: 'A cheese counter worth the trip to Main Street',
  body: [
    'When Cheesie Bob’s Bleu Cheese House closed in 2018, Waupaca lost its cheese shop. The Gouda Life set out to fill that hole, and on opening weekend the little shop sold out of six different cheeses before the first week was through.',
    'You’ll find it at 112 N. Main St., in a building with real Waupaca history: a 1908 tavern with a basement billiards hall, later a salon, then a glass studio. The high ceilings and an original brick wall stayed; subway tile and a cheese-cutting counter moved in.',
    'The whole idea is simple: taste before you buy. Everything in the case leans Wisconsin-made, and there’s almost always a daily soup on.',
  ],
  quote:
    'People may be apt to try something new if they can actually taste it. With all of the wedges, you could say, “Oh, I never had that,” and I could cut you a piece to taste before you commit to buying it.',
  quoteAttribution: 'Sheila Jacobsen, owner · Waupaca County Post',
  image: asset('images/storefront.webp'),
  imageAlt:
    'The brick storefront of The Gouda Life Cheese & Market on Main Street in Waupaca, Wisconsin',
}

export type Faq = { q: string; a: string }
export const faqs: Faq[] = [
  {
    q: 'Can I sample cheese before I buy?',
    a: 'Yes, that’s the whole point. Walk up to the counter, point at any wedge, and we’ll cut you a piece to taste first. You’re also welcome to enjoy a glass of wine while you browse.',
  },
  {
    q: 'Do you build custom charcuterie boards and gift baskets?',
    a: 'Absolutely. Personal charcuterie boxes, full grazing tables, and custom Wisconsin gift baskets are some of our most-loved orders, perfect for holidays, showers, corporate gifts, or treating yourself. Call ahead for larger spreads.',
  },
  {
    q: 'Are your products locally sourced?',
    a: 'Many are. The cheese case leans heavily Wisconsin-made, and local favorites like maple syrup and goat-milk soap fill the shelves. We focus on regional makers wherever we can.',
  },
  {
    q: 'What else do you carry besides cheese?',
    a: 'Plenty: fine wine, craft liquor and cocktail mixers, locally roasted coffee, summer sausage and jerky, jams and hot honey, candies and chocolates, plus candles, home decor, and gifts. There’s usually a daily soup, too.',
  },
  {
    q: 'Where are you located, and when are you open?',
    a: 'We’re at 112 N. Main St. in downtown Waupaca. Open Tuesday–Thursday 10–4, Friday and Saturday 10–5, and closed Sunday and Monday. Holiday hours may vary, so call ahead if you’re making a special trip.',
  },
  {
    q: 'Are you pet friendly?',
    a: 'We are! Well-behaved pups are welcome to shop alongside you. Just keep them leashed and close while you browse the case.',
  },
]

export type Photo = { src: string; alt: string }

export const gallery: Photo[] = [
  { src: asset('images/board-branded.webp'), alt: 'A grazing board topped with a branded “The Gouda Life” sign' },
  { src: asset('images/interior-shelves.webp'), alt: 'Curated specialty grocery shelves inside The Gouda Life market' },
  { src: asset('images/board-roses.webp'), alt: 'An overhead charcuterie board with salami roses, grapes and cheese' },
  { src: asset('images/say-cheese-green.webp'), alt: 'A “say cheese” neon sign over a greenery wall and charcuterie board' },
  { src: asset('images/coffee.webp'), alt: 'Bags of locally roasted Ruby coffee on a wooden stand' },
  { src: asset('images/soup.webp'), alt: 'A crock of the daily soup at The Gouda Life cheese market' },
  { src: asset('images/board-abundant.webp'), alt: 'An abundant fruit and cheese grazing table spread' },
  { src: asset('images/interior.webp'), alt: 'Inside the bright, curated market shelves at The Gouda Life' },
  { src: asset('images/offer-gift.webp'), alt: 'A curated Wisconsin gift box with cheese, peppers and honey' },
  { src: asset('images/floor-logo.webp'), alt: 'The Gouda Life logo set into the shop floor' },
]

export const heroPhoto: Photo = {
  src: asset('images/hero-stage.webp'),
  alt: 'The white-brick storefront of The Gouda Life Cheese & Market, with its hanging sign and open door on Main Street in Waupaca',
}
