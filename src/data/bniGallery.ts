export interface BniGalleryPhoto {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Unique BNI photographs stored in /public/images/bni/.
 * To add more photographs later:
 *   1. Drop the image file into /public/images/bni/
 *   2. Add a single entry `{ src: '/images/bni/your-file.jpg', alt: '...' }` below.
 *
 * The gallery, thumbnail strip, and image counter update automatically for any
 * number of portrait, landscape, or square photographs.
 */
export const BNI_GALLERY_PHOTOS: BniGalleryPhoto[] = [
  {
    src: '/images/bni/bni-01.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C addressing members during a BNI meeting session',
  },
  {
    src: '/images/bni/bni-02.jpg',
    width: 747,
    height: 1600,
    alt: 'Prof. Kalpana C candid portrait at a BNI event',
  },
  {
    src: '/images/bni/bni-03.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C receiving a BNI Capital award on stage',
  },
  {
    src: '/images/bni/bni-04.jpg',
    width: 900,
    height: 1600,
    alt: 'Prof. Kalpana C with the BNI Notable Networker Award for Highest Visitor and trophy',
  },
  {
    src: '/images/bni/bni-05.jpg',
    width: 900,
    height: 1600,
    alt: 'Prof. Kalpana C giving a thumbs up beside the BNI Notable Networker Award and trophy',
  },
  {
    src: '/images/bni/bni-06.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C receiving recognition pin at BNI Capital',
  },
  {
    src: '/images/bni/bni-07.jpg',
    width: 1280,
    height: 960,
    alt: 'BNI Capital award presentation with chapter leadership and members',
  },
  {
    src: '/images/bni/bni-08.jpg',
    width: 1280,
    height: 960,
    alt: 'BNI Capital group photograph with members and guests',
  },
  {
    src: '/images/bni/bni-09.jpg',
    width: 1600,
    height: 715,
    alt: 'Prof. Kalpana C in a business networking meeting at the office',
  },
  {
    src: '/images/bni/bni-10.jpg',
    width: 1600,
    height: 747,
    alt: 'Prof. Kalpana C holding a BNI One to One Planner during a member meeting',
  },
  {
    src: '/images/bni/bni-11.jpg',
    width: 715,
    height: 1600,
    alt: 'Prof. Kalpana C sharing BNI She Leads outreach material with local business staff',
  },
  {
    src: '/images/bni/bni-12.jpg',
    width: 728,
    height: 1600,
    alt: 'Prof. Kalpana C presenting a BNI She Leads flyer to women entrepreneurs',
  },
  {
    src: '/images/bni/bni-13.jpg',
    width: 1600,
    height: 715,
    alt: 'Prof. Kalpana C presenting a BNI She Leads flyer at a boutique visit',
  },
  {
    src: '/images/bni/bni-14.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C with women business owners during BNI She Leads outreach',
  },
  {
    src: '/images/bni/bni-15.jpg',
    width: 1280,
    height: 960,
    alt: 'BNI Capital recognition moment with chapter president and leadership team',
  },
  {
    src: '/images/bni/bni-16.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C with entrepreneurs holding a BNI She Leads invitation flyer',
  },
  {
    src: '/images/bni/bni-17.jpg',
    width: 715,
    height: 1600,
    alt: 'Prof. Kalpana C conducting a BNI One to One Planner meeting',
  },
  {
    src: '/images/bni/bni-18.jpg',
    width: 715,
    height: 1600,
    alt: 'Prof. Kalpana C holding a BNI One to One Planner with a fellow business owner',
  },
  {
    src: '/images/bni/bni-19.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C sharing a BNI One to One Planner during an office visit',
  },
  {
    src: '/images/bni/bni-20.jpg',
    width: 1280,
    height: 1600,
    alt: 'BNI Capital Unsung Hero of the Month poster featuring Prof. Kalpana C',
  },
  {
    src: '/images/bni/bni-21.jpg',
    width: 1600,
    height: 1200,
    alt: 'BNI Coimbatore Certificate of Achievement for Best New Member of the Month for Kalpana C',
  },
  {
    src: '/images/bni/bni-22.jpg',
    width: 1280,
    height: 1600,
    alt: 'BNI Capital Network Leaders of April poster recognizing Kalpana C for Highest Visitor and Highest 1 to 1',
  },
  {
    src: '/images/bni/bni-23.jpg',
    width: 1600,
    height: 1200,
    alt: 'BNI Capital Best Social Media Chapter of the Month certificate and trophy',
  },
  {
    src: '/images/bni/bni-24.jpg',
    width: 1060,
    height: 463,
    alt: 'Prof. Kalpana C meeting fellow BNI members over coffee',
  },
  {
    src: '/images/bni/bni-25.jpg',
    width: 1200,
    height: 1600,
    alt: 'BNI Capital crystal achievement trophy and certificate display',
  },
  {
    src: '/images/bni/bni-26.jpg',
    width: 1200,
    height: 1600,
    alt: 'Prof. Kalpana C holding a BNI One to One Planner during an outdoor member meeting',
  },
  {
    src: '/images/bni/bni-27.jpg',
    width: 900,
    height: 1600,
    alt: 'BNI member speaking during a chapter meeting session',
  },
  {
    src: '/images/bni/bni-28.jpg',
    width: 715,
    height: 1600,
    alt: 'Prof. Kalpana C holding a BNI One to One Business Strategy Planner with a fellow member',
  },
  {
    src: '/images/bni/bni-29.jpg',
    width: 715,
    height: 1600,
    alt: 'Prof. Kalpana C sharing a BNI One to One Planner at a jewellery showroom',
  },
  {
    src: '/images/bni/bni-30.jpg',
    width: 1600,
    height: 1200,
    alt: 'Prof. Kalpana C visiting a BNI member showroom',
  },
  {
    src: '/images/bni/bni-31.jpg',
    width: 1280,
    height: 960,
    alt: 'Prof. Kalpana C presenting a BNI She Leads flyer with women business leaders',
  },
  {
    src: '/images/bni/bni-32.jpg',
    width: 1125,
    height: 2000,
    alt: 'Prof. Kalpana C in a BNI One to One Planner meeting beside BNI recognition trophies',
  },
];
