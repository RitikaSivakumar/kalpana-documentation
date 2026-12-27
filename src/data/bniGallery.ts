export interface BniGalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Unique BNI photographs stored in /public/images/bni/.
 * To add or replace a photograph later, place the file in /public/images/bni/
 * and add/update its entry here. If this array is empty, BniGallery renders a
 * clean, compact placeholder with no broken images or blank space.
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
];
