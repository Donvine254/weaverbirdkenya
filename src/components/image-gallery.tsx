import { useEffect, useState } from "react";

interface ImageGalleryProps {
  images: string[];
  title?: string;
}

export default function ImageGallery({ images, title = "Gallery" }: ImageGalleryProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const openFullscreen = async (src: string) => {
    setActiveImage(src);

    // Fullscreen must be triggered directly by a user interaction.
    // Use the clicked image's viewer container.
    const viewer = document.getElementById("gallery-fullscreen");

    if (viewer?.requestFullscreen) {
      try {
        await viewer.requestFullscreen();
      } catch {
        // The enlarged overlay remains usable if fullscreen is unavailable.
      }
    }
  };

  const closeFullscreen = async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore browser fullscreen exit errors.
      }
    }

    setActiveImage(null);
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setActiveImage(null);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  if (!images?.length) return null;

  return (
    <section className="mt-12 border-t border-border/60 pt-12">
      <div className="mb-4 h-1 w-10 rounded-full bg-primary" />

      <h2
        className="text-2xl font-bold leading-tight tracking-[-0.015em] sm:text-[28px]"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--primary-darker)",
        }}
      >
        {title}
      </h2>

      {/* Gallery grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => openFullscreen(src)}
            aria-label={`View ${title} image ${index + 1} fullscreen`}
            className="group overflow-hidden rounded-xl border border-border/60 bg-secondary/20 text-left"
          >
            <img
              src={src}
              alt={`${title} image ${index + 1}`}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* Fullscreen viewer */}
      {activeImage && (
        <div
          id="gallery-fullscreen"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          <button
            type="button"
            onClick={closeFullscreen}
            aria-label="Close fullscreen image"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-3xl text-white hover:bg-black/80"
          >
            &times;
          </button>

          <img
            src={activeImage}
            alt={`${title} enlarged image`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </section>
  );
}
