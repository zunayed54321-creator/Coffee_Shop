import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Coffee, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/cafeData';

function GalleryFrame({
  photo,
  className,
  onClick,
}: {
  photo: GalleryPhoto;
  className: string;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative block w-full cursor-pointer overflow-hidden bg-[#F5F0EA] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] ${className}`}
      aria-label={`View cafe photograph: ${photo.alt}`}
    >
      {!failed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3ECE3] to-[#E6DACB] p-6 text-center text-[#6B6560]">
          <Coffee className="h-7 w-7 text-[#9E7B56]" strokeWidth={1.5} />
          <span className="font-serif text-lg text-[#1A1A1A]">{photo.caption}</span>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/10"
        aria-hidden="true"
      />
    </button>
  );
}

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const leftPhoto = GALLERY_PHOTOS[0];
  const middlePhoto = GALLERY_PHOTOS[1];
  const rightTopPhoto = GALLERY_PHOTOS[2];
  const rightBottomPhoto = GALLERY_PHOTOS[3];

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section aria-label="Cafe atmosphere gallery" className="bg-white pt-4 pb-14 sm:pt-6 sm:pb-20">
      <div className="mx-auto max-w-[1040px] px-6">
        {/* Responsive Photo Grid: 2x2 on mobile, 3-column asymmetric on desktop */}
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-4">
          {/* Mobile Row 1 / Desktop Col 1: Latte Art & Plants */}
          <div className="col-span-2 md:col-span-1">
            <GalleryFrame
              photo={leftPhoto}
              className="h-[220px] sm:h-[270px] md:h-[440px]"
              onClick={() => setActiveIndex(0)}
            />
          </div>

          {/* Mobile Row 2 Left / Desktop Col 2: Coffee Bean Scoop */}
          <div className="col-span-1">
            <GalleryFrame
              photo={middlePhoto}
              className="h-[300px] sm:h-[380px] md:h-[440px]"
              onClick={() => setActiveIndex(1)}
            />
          </div>

          {/* Mobile Row 2 Right / Desktop Col 3: Stacked 3rd & 4th Photos */}
          <div className="col-span-1 flex h-[300px] flex-col gap-3.5 sm:h-[380px] md:h-[440px] md:gap-4">
            <GalleryFrame
              photo={rightTopPhoto}
              className="h-0 flex-1"
              onClick={() => setActiveIndex(2)}
            />
            <GalleryFrame
              photo={rightBottomPhoto}
              className="h-0 flex-1"
              onClick={() => setActiveIndex(3)}
            />
          </div>
        </div>
      </div>

      {/* Clean Lightbox Overlay */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute -top-11 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#D2AC7E]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-[#D2AC7E] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full rounded-[2px] object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-[#D2AC7E] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-center font-serif text-lg text-white/90 sm:text-xl">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
