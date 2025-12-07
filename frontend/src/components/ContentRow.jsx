import { useRef } from 'react';
import ContentCard from './ContentCard';

const ContentRow = ({ title, content }) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    if (!content || content.length === 0) return null;

    return (
        <div className="mb-8">
            <h2 className="text-white text-2xl font-bold mb-4 px-4">{title}</h2>
            <div className="relative group">
                {/* Left Arrow */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-r opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    ‹
                </button>

                {/* Content Scroll Container */}
                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto scrollbar-hide space-x-4 px-4 pb-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {content.map((item) => (
                        <div key={item.id} className="flex-none w-64">
                            <ContentCard content={item} />
                        </div>
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-l opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    ›
                </button>
            </div>
        </div>
    );
};

export default ContentRow;
