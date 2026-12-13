import Image from "next/image";
import Link from 'next/link';

export function SpecialEventCards() {

      // TODO En attendant d'avoir une base de donnée
      const specialEvents = [
        { src: '/special_event_belote.jpg', linkId: 'https://google.fr' },
        { src: '/special_event_crochet.jpg', linkId: 'https://amazon.fr' },
      ];

      return (
        <>
            {specialEvents.map((event) => (
                <div className="flex-[0_0_100%] min-w-0" key={event.linkId}>
                    <Link 
                    href={event.linkId} 
                    target="_blank" 
                    rel="noopener noreferrer" >
                        <Image
                        key={event.src}
                        src={event.src}
                        width={1440}
                        height={400}
                        loading="eager"
                        alt="Photo évènement spécial"
                        />
                    </Link>
                </div>
            ))} 
        </>
      )
}