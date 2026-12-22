import React from 'react';

const TestimonialsMarquee = () => {
    const cardsData = [
        {
            image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
            name: 'Briar Martin',
            handle: '@neilstellar',
            date: 'April 20, 2025',
            text: 'ProjectFlow made tracking our multi-repo sprint deliverables an absolute breeze.'
        },
        {
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
            name: 'Avery Johnson',
            handle: '@averywrites',
            date: 'May 10, 2025',
            text: 'The Kanban board and real-time team collaboration cut our standup time in half.'
        },
        {
            image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
            name: 'Jordan Lee',
            handle: '@jordantalks',
            date: 'June 5, 2025',
            text: 'Switching between multiple client workspaces without re-logging in is a killer feature.'
        },
        {
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
            name: 'Elena Rostova',
            handle: '@elenacodes',
            date: 'July 14, 2025',
            text: 'The PERN stack backend makes queries instantaneous. No lag even with 500+ tasks.'
        },
    ];

    const CreateCard = ({ card }) => (
        <div className="p-4 rounded-xl mx-2.5 sm:mx-4 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm hover:shadow-md dark:hover:border-zinc-700 transition-all duration-200 w-64 sm:w-72 shrink-0">
            <div className="flex gap-2.5 items-center">
                <img className="size-11 rounded-full object-cover ring-2 ring-blue-500/20" src={card.image} alt={card.name} />
                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1">
                        <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{card.name}</p>
                        <svg className="shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
                        </svg>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-zinc-400">{card.handle}</span>
                </div>
            </div>
            <p className="text-sm py-3 text-gray-700 dark:text-zinc-300 leading-relaxed">
                {card.text}
            </p>
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs border-t border-gray-100 dark:border-zinc-800 pt-2.5">
                <div className="flex items-center gap-1.5">
                    <span>Posted on</span>
                    <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 text-gray-500 dark:text-zinc-400">
                        <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="m.027 0 4.247 5.516L0 10h.962l3.742-3.926L7.727 10H11L6.514 4.174 10.492 0H9.53L6.084 3.616 3.3 0zM1.44.688h1.504l6.64 8.624H8.082z" fill="currentColor" />
                        </svg>
                    </a>
                </div>
                <p>{card.date}</p>
            </div>
        </div>
    );

    return (
        <section id="testimonials" className="py-20 bg-gray-50/50 dark:bg-zinc-950/50 overflow-hidden transition-colors">
            <div className="max-w-4xl mx-auto text-center px-4 mb-10">
                <span className="px-3.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full border border-blue-200 dark:border-blue-800">
                    Social Proof
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mt-3">
                    Loved by Agile Engineering Teams
                </h2>
                <p className="text-gray-500 dark:text-zinc-400 mt-2 text-sm sm:text-base">
                    Here is how modern engineering organizations ship faster with our PERN stack workspace.
                </p>
            </div>

            {/* Row 1: Forward Marquee */}
            <div className="marquee-row w-full mx-auto max-w-6xl overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-8 sm:w-16 md:w-32 z-10 pointer-events-none bg-gradient-to-r from-white dark:from-zinc-950 to-transparent"></div>
                <div className="marquee-inner flex transform-gpu min-w-[200%] pt-4 pb-4">
                    {[...cardsData, ...cardsData].map((card, index) => (
                        <CreateCard key={index} card={card} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-8 sm:w-16 md:w-32 z-10 pointer-events-none bg-gradient-to-l from-white dark:from-zinc-950 to-transparent"></div>
            </div>

            {/* Row 2: Reverse Marquee */}
            <div className="marquee-row w-full mx-auto max-w-6xl overflow-hidden relative mt-2">
                <div className="absolute left-0 top-0 h-full w-8 sm:w-16 md:w-32 z-10 pointer-events-none bg-gradient-to-r from-white dark:from-zinc-950 to-transparent"></div>
                <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-4 pb-4">
                    {[...cardsData, ...cardsData].map((card, index) => (
                        <CreateCard key={index} card={card} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-8 sm:w-16 md:w-32 z-10 pointer-events-none bg-gradient-to-l from-white dark:from-zinc-950 to-transparent"></div>
            </div>
        </section>
    );
};

export default TestimonialsMarquee;
