"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const photos = [
  "/images/image1-min.jpg",
  "/images/image2-min.jpg",
  "/images/image3-min.jpg",
  "/images/image4-min.jpg",
  "/images/image5-min.jpg",
  "/images/image6-min.jpg",
  "/images/image7-min.jpg",
  "/images/image8-min.jpg",
];

export default function ProjectGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    setSelectedImage((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  };

  const previousImage = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );
  };

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();

      if (event.key === "ArrowRight") {
        setSelectedImage((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          current === null
            ? null
            : (current - 1 + photos.length) % photos.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  useEffect(() => {
    if (selectedImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  return (
    <>
      {/* PROJECT GRID */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo}
            type="button"
            onClick={() => setSelectedImage(index)}
            aria-label={`View landscaping project ${index + 1}`}
            className="group overflow-hidden rounded-2xl bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tropical-forest"
          >
            <div className="relative h-72 w-full overflow-hidden">
              <Image
                src={photo}
                alt={`Tropical Landscaping project`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="border-t border-green-100 p-5">
              <p className="text-sm font-semibold text-tropical-dark">
                Landscaping Project {index + 1}
              </p>

              <p className="mt-1 text-xs text-tropical-text">
                Tropical Landscaping Co.
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* LIGHTBOX */}
      {selectedImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Landscaping project photo viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={closeLightbox}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute right-4 top-4 z-20 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30"
          >
            <XMarkIcon className="h-7 w-7" />
          </button>

          {/* PREVIOUS */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30 md:left-6"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          {/* IMAGE */}
          <div
            className="relative h-[75vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={photos[selectedImage]}
              alt={`Enlarged landscaping project ${selectedImage + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {/* NEXT */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30 md:right-6"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>

          {/* IMAGE COUNTER */}
          <p className="absolute bottom-5 text-sm font-medium text-white">
            {selectedImage + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}