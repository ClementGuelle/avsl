import { allura } from '@/app/ui/fonts';
import { SpecialEventCarousel } from '@/app/ui/carousel';
import { SoonEventsCards } from './ui/eventsCards';
import Link from 'next/link';

export default function Home() {
  return (
    <> 
      <div className="px-6 lg:px-0 flex flex-col items-center py-5 background_cards border-y-2 border-black">
        <h1 className={`${allura.className} antialiased`}> Qui sommes-nous ? </h1>
        <p className="text-center max-w-4xl mt-5">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>

      <div className="px-6 lg:px-0 flex flex-col items-center py-5">
        <h1 className={`${allura.className} antialiased`}> Événements spéciaux ! </h1>
        <SpecialEventCarousel />
      </div>

      <div className="px-6 lg:px-0 flex flex-col items-center py-5">
        <h1 className={`${allura.className} antialiased`}> Événements en approche !</h1>
        <SoonEventsCards />
        <Link href="/evenements" className="underline mt-5">
          Voir plus d'évènements
        </Link>
      </div>
    </>
  );
}
