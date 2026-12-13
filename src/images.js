// ====== SAARI IMAGES YAHAN SE CONTROL HOTI HAIN ======
// Apni photos 'public/images/' folder mein rakhein (neeche diye folder/naam ke mutabiq),
// ya yahan sirf naam/path badal dein. Photo na ho to maroon-gold placeholder dikhta hai.
const P = '/images/';

export const IMG = {
  // Hero: full-screen background + 3 gol floating plates (square photos behtar)
  hero: P + 'hero/bg.jpg',
  heroPlates: [P + 'hero/plate1.jpg', P + 'hero/plate2.jpg', P + 'hero/plate3.jpg'],

  // Today's special (Wagyu Ribeye)
  special: P + 'offers/special.jpg',

  // Chef ki photo (gol, square photo behtar)
  chef: P + 'about/chef.jpg',

  // About section ke 4 tiles
  about: [
    { src: P + 'about/dining-room.jpg', label: 'The dining room' },
    { src: P + 'about/cellar.jpg', label: 'Private cellar' },
    { src: P + 'about/kitchen.jpg', label: 'Open kitchen' },
    { src: P + 'about/lounge.jpg', label: 'Champagne lounge' },
  ],

  // Menu: dishes/1.jpg ... dishes/15.jpg (square, plate ki top-view)
  // 1 Scallops, 2 Burrata, 3 Velouté, 4 Wagyu Ribeye, 5 Lobster Risotto,
  // 6 Lamb Shank, 7 Burger, 8 Truffle Fries, 9 Chicken Wrap, 10 Fondant,
  // 11 Crème Brûlée, 12 Pavlova, 13 Old Fashioned, 14 Champagne, 15 Chai Latte
  dish: (id) => P + 'dishes/' + id + '.jpg',

  // Gallery: 8 photos
  gallery: [
    { src: P + 'gallery/1.jpg', label: 'Wine cellar' },
    { src: P + 'gallery/2.jpg', label: 'Wagyu' },
    { src: P + 'gallery/3.jpg', label: 'Lobster' },
    { src: P + 'gallery/4.jpg', label: 'Candlelit dining' },
    { src: P + 'gallery/5.jpg', label: 'Pastry' },
    { src: P + 'gallery/6.jpg', label: 'Champagne' },
    { src: P + 'gallery/7.jpg', label: 'Handmade pasta' },
    { src: P + 'gallery/8.jpg', label: 'Garden terrace' },
  ],

  // Reviewers ki chhoti gol photos: reviewers/1.jpg, 2.jpg, 3.jpg
  reviewer: (i) => P + 'reviewers/' + (i + 1) + '.jpg',
};
