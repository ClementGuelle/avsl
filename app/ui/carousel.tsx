'use client';

import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import {
  ArrowLeftIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { SpecialEventCards } from '@/app/ui/eventsCards';

export function DefaultCarousel({ children }: { children: React.ReactNode }) {

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 80 }, [Autoplay({ delay: 6000 })])

  useEffect(() => {
    if (!emblaApi) return

    const updateCounter = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setSlideCount(emblaApi.slideNodes().length);
    };

    updateCounter();

    emblaApi.on('select', updateCounter);
    emblaApi.on('reInit', updateCounter);

    emblaApi.plugins().autoplay?.play()

    return () => {
      emblaApi.off('select', updateCounter);
      emblaApi.off('reInit', updateCounter);
    };
    
}, [emblaApi])

  return (
    <div>
      <div className="overflow-hidden mt-5 rounded-lg border-2 border-black" ref={emblaRef}>
        <div className="flex touch-action: pan-y pinch-zoom lg:max-w-4xl">
          { children }
        </div>
      </div>
      <div className="flex justify-center mt-5 gap-2">
        <button onClick={() => emblaApi?.scrollPrev()} >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>

        <div>
          {selectedIndex + 1} / {slideCount}
        </div>

        <button onClick={() => emblaApi?.scrollNext()}>
          <ArrowRightIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  )
}

export function SpecialEventCarousel() {

  return (
    <DefaultCarousel>
      <SpecialEventCards />
    </DefaultCarousel>
  );
}