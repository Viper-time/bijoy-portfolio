
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const interests = [
  {
    number: "01",
    title: "Travel & Exploration",
    description:
      "New places, memorable journeys, and the stories found along the way.",
    label: "PLACES & EXPERIENCES",
    images: [
      "/images/travel/travel-01.jpg",
      "/images/travel/travel-02.jpg",
      "/images/travel/travel-03.jpg",
      "/images/travel/travel-04.jpg",
    ],
  },
  {
    number: "02",
    title: "Cricket",
    description: "The game I enjoy playing, watching, and learning from.",
    label: "SPORT & PASSION",
    images: [
      "/images/cricket/cricket-01.jpg",
      "/images/cricket/cricket-02.jpg",
    ],
  },
  {
    number: "03",
    title: "Photography",
    description:
      "Everyday moments, beautiful landscapes, and details worth remembering.",
    label: "MOMENTS & MEMORIES",
    images: [
      "/images/photography/photo-01.jpg",
      "/images/photography/photo-02.jpg",
      "/images/photography/photo-03.jpg",
    ],
  },
];

export default function BeyondAcademia() {
  const [selectedImage, setSelectedImage] = useState(null);

  const allImages = interests.flatMap((interest) =>
    interest.images.map((src) => ({
      src,
      title: interest.title,
    }))
  );

  const selectedIndex = allImages.findIndex(
    (image) => image.src === selectedImage
  );

  const showPrevious = () => {
    if (selectedIndex < 0) return;
    const previousIndex =
      (selectedIndex - 1 + allImages.length) % allImages.length;
    setSelectedImage(allImages[previousIndex].src);
  };

  const showNext = () => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + 1) % allImages.length;
    setSelectedImage(allImages[nextIndex].src);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, selectedIndex]);

  return (
    <div className="min-h-screen bg-[#F4F1E9] text-[#22251F]">
      {/* Navigation */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-[#22251F]/15 px-6 py-5 md:px-12">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Bijoy<span className="text-[#D94A35]">.</span>
        </Link>

        <nav className="flex items-center gap-4 text-xs text-[#77766E] sm:gap-8 sm:text-sm">
          <Link
            to="/academic-portfolio"
            className="transition-colors hover:text-[#D94A35]"
          >
            Academic Portfolio
          </Link>

          <Link to="/beyond-academia" className="text-[#D94A35]">
            Beyond Academia
          </Link>

          <Link
            to="/blog"
            className="transition-colors hover:text-[#D94A35]"
          >
            Blog
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24">
        {/* Hero */}
        <section className="max-w-4xl">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#D94A35]">
            Life beyond the classroom
          </p>

          <h1 className="text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
            Curious by nature.
            <span className="mt-2 block font-normal italic text-[#77766E]">
              Always exploring.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#77766E] md:text-lg">
            Beyond teaching and research, I enjoy discovering new places,
            following my passion for cricket, and capturing moments through
            photography. This is a little corner of the internet for the
            things that inspire me outside academia.
          </p>

          <a
            href="#interests"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#D94A35] pb-2 text-sm transition-colors hover:text-[#D94A35]"
          >
            Explore my interests
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        {/* Interests */}
        <section id="interests" className="mt-24 md:mt-32">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#D94A35]">
                Outside the everyday
              </p>

              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Things I enjoy
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[#77766E]">
              A few interests that make life beyond work meaningful.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {interests.map((interest) => (
              <article
                key={interest.number}
                className="group min-w-0 border-t border-[#22251F]/20 pt-5"
              >
                {/* Number and category */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[#D94A35]">
                    {interest.number}
                  </span>

                  <span className="text-right text-[10px] tracking-[0.12em] text-[#77766E] sm:tracking-[0.16em]">
                    {interest.label}
                  </span>
                </div>

                {/* Title and description ABOVE the gallery */}
                <h3 className="mt-5 text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-[#D94A35]">
                  {interest.title}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-[#77766E]">
                  {interest.description}
                </p>

                {/* Editorial photo gallery */}
                <div className="mt-5 grid grid-cols-2 auto-rows-[100px] gap-3 sm:auto-rows-[125px] sm:gap-4">
                  {interest.images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className={`group/photo relative block min-w-0 w-full cursor-zoom-in overflow-hidden bg-[#EAE6DC] ring-1 ring-[#22251F]/10 transition-all duration-300 hover:ring-[#D94A35]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94A35] ${
                        index === 0
                          ? "row-span-2"
                          : interest.images.length >= 3 && index === 2
                            ? "col-span-2"
                            : "row-span-1"
                      }`}
                      aria-label={`Enlarge ${interest.title} photograph ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${interest.title} photograph ${index + 1}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </button>
                  ))}
                </div>

                {/* Footer label */}
                <div className="mt-6 flex items-center gap-2 text-xs text-[#D94A35]">
                  <span className="h-px w-6 bg-[#D94A35]" />
                  Personal journal
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#22251F]/95 p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-4 z-10 flex h-10 w-10 items-center justify-center text-3xl text-[#F4F1E9] transition-colors hover:text-[#D94A35]"
              aria-label="Close photograph viewer"
            >
              &times;
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-3xl text-[#F4F1E9] transition-colors hover:text-[#D94A35] sm:left-6"
              aria-label="Previous photograph"
            >
              &#8249;
            </button>

            <img
              src={selectedImage}
              alt={
                selectedIndex >= 0
                  ? `${allImages[selectedIndex].title} enlarged photograph`
                  : "Enlarged photograph"
              }
              className="max-h-[85vh] max-w-[calc(100%-4rem)] object-contain"
              onClick={(event) => event.stopPropagation()}
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-3xl text-[#F4F1E9] transition-colors hover:text-[#D94A35] sm:right-6"
              aria-label="Next photograph"
            >
              &#8250;
            </button>

            <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-[#F4F1E9]/70">
              {selectedIndex + 1} / {allImages.length}
              <span className="ml-3 hidden sm:inline">
                Use ← and → to navigate · Esc to close
              </span>
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-24 border-t border-[#22251F]/15 pt-6 text-xs text-[#77766E] md:mt-32">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Bijoy Kumar Das</p>

            <Link
  to="/"
  className="inline-flex items-center gap-2 border border-[#22251F]/20 px-5 py-3 text-sm transition-all duration-300 hover:border-[#D94A35] hover:bg-[#D94A35] hover:text-white"
>
  ← Back to Welcome Page
</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
