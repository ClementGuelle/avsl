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
                    <Link href={`evenements/${event.linkId}`}>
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

export function SoonEventsCards() {

    // TODO En attendant d'avoir une base de donnée
    const soonEvents = [
        { src: '/soon_event_belote.webp', linkId: 'https://google.fr' },
        { src: '/soon_event_crochet.webp', linkId: 'https://amazon.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://dior.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://qsdqsd.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://qsqsdqsddqsd.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://qsdqsdqs.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://qsqsdqsdqsddqsd.fr' },
        { src: '/soon_event_belote.webp', linkId: 'https://qsqsdqsdqsdsdqsd.fr' },
    ];

    return (
            <div className='flex flex-wrap justify-center gap-5 mt-5'>
                {soonEvents.map((event) => (
                    <div key={event.linkId} >
                        <Link className="inline-flex" href={`evenements/${event.linkId}`}>
                            <Image
                            key={event.src}
                            src={event.src}
                            width={288}
                            height={360}
                            loading="eager"
                            alt="Photo événement"
                            className="block rounded-lg border-2 border-black hover:scale-110"
                            />
                        </Link>
                    </div>
                ))} 
            </div>
    )
}
