import Image from "next/image";
import { ResilientImage } from "@/components/media/ResilientImage";

// Source order follows the equal desktop grid. The mobile subset preserves the monochrome cross.
const tiles = [
  ["ceremony", "/drive-media/monika-aman/wedding/monika-aman-wedding-915.webp", "Aman and Monika beneath their wedding canopy", "colour", false],
  ["fill-one", "/Ceremonies/hero-mosaic/monika-aman-haldi-laughter-1.jpg", "Aman and Monika laughing during haldi", "colour", true],
  ["fill-three", "/Ceremonies/hero-mosaic/khushali-akshay-bw-close-4843.jpg", "Khushali and Akshay in a close wedding portrait", "mono", true],
  ["red", "/drive-media/aamir-binish/wedding/aamir-binish-wedding-103.webp", "Aamir and Binish together in wedding attire", "colour", true],
  ["fill-two", "/Ceremonies/hero-mosaic/gaurav-dhwani-boat-00767.jpg", "Gaurav and Dhwani together on a boat", "colour", false],
  ["fill-five", "/Ceremonies/hero-mosaic/amrith-chetali-sangeet-01.jpg", "Amrith and Chetali together on the stairs", "colour", true],
  ["smile", "/Ceremonies/hero-mosaic/khushali-akshay-bw-smile-4566.jpg", "A couple smiling together during their wedding ceremony", "mono", true],
  ["fill-six", "/Ceremonies/hero-mosaic/khushali-akshay-haldi-embrace-18.jpg", "A joyful embrace during haldi", "mono", true],
  ["fill-four", "/drive-media/monika-aman/wedding/monika-aman-wedding-917.webp", "Aman and Monika during their wedding", "colour", false],
  ["right", "/drive-media/monika-aman/wedding/monika-aman-wedding-916.webp", "Aman and Monika beneath the floral canopy", "colour", false],
  ["celebration", "/drive-media/aamir-binish/wedding/aamir-binish-wedding-105.webp", "A wedding couple smiling together against red drapery", "colour", false],
  ["coast", "/Ceremonies/hero-mosaic/amrith-chetali-coastal-5595.jpg", "Amrith and Chetali together by the coast", "mono", true],
  ["left", "/drive-media/aamir-binish/wedding/aamir-binish-wedding-137.webp", "Aamir and Binish in a wedding portrait", "colour", true],
  ["ritual", "/drive-media/saurav-khushboo/wedding/saurav-khushboo-wedding-981.webp", "Saurav and Khushboo during their wedding", "colour", false]
] as const;

export function MosaicMemoryWall() {
  return <section className="memory-wall site-rail" aria-label="KT Photography memory wall">
    {tiles.map(([slot, src, alt, tone, mobile]) => <figure className={`memory-wall__tile memory-wall__tile--${slot}`} key={src} data-tone={tone} data-mobile={mobile}>
      <ResilientImage src={src} alt={alt} fill sizes="(max-width: 700px) 33vw, 20vw" />
    </figure>)}
    <div className="memory-wall__mark"><Image src="/kt-logo-transparent.png" alt="KT Photography" width={220} height={120} sizes="(max-width:700px) 20vw, 12vw" /></div>
  </section>;
}
