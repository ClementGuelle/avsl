'use client';

import { useEffect } from 'react'
import Image from "next/image";
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'


export function DefaultCarousel({ children }: { children: React.ReactNode }) {

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 80 }, [Autoplay({ delay: 6000 })])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.plugins().autoplay?.play()
  }, [emblaApi])

  return (
      <div className="overflow-hidden mt-5 " ref={emblaRef}>
        <div className="flex touch-action: pan-y pinch-zoom lg:max-w-4xl">
            { children }
        </div>
      </div>
  )
}

 
export function SpecialEventCarousel() {

  // TODO En attendant d'avoir une base de donnée
  const specialImage = [
      { src: '/event_belote.webp'},
      { src: '/event_crochet.webp'},
  ];

  return (
    <DefaultCarousel>

        {specialImage.map((image) => (
            <Image
            key={image.src}
            src={image.src}
            width={720}
            height={900}
            loading="eager"
            alt="Photo évènement spécial"
            className="flex-[0_0_100%] min-w-0"
            />
        ))}

    </DefaultCarousel>
  );
}
