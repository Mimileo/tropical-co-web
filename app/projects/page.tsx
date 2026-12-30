import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import CallToAction from "../ui/call-to-action";

export const metadata: Metadata = {
  title: "Landscaping Projects in Salinas, CA | Tropical Landscaping Co",
  description:
    "Explore landscaping projects by Tropical Landscaping Co. View examples of outdoor spaces, garden landscaping, and landscape improvements in Salinas, Monterey County, and surrounding areas.",
};

const photos = [
  { src: "/images/image1-min.jpg", width: 600, height: 400 },
  { src: "/images/image2-min.jpg", width: 600, height: 400 },
  { src: "/images/image3-min.jpg", width: 600, height: 400 },
  { src: "/images/image4-min.jpg", width: 600, height: 400 },
  { src: "/images/image5-min.jpg", width: 600, height: 400 },
  { src: "/images/image6-min.jpg", width: 600, height: 400 },
  { src: "/images/image7-min.jpg", width: 600, height: 400 },
  { src: "/images/image8-min.jpg", width: 600, height: 400 },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-tropical-cream">

     
      <header className="bg-gradient-to-br from-tropical-dark via-tropical-forest to-tropical-dark px-6 py-20 text-center text-white md:py-24">

        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-100">
            Our Work
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl">
            Our Landscaping Projects
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-green-100">
            Explore our current and previous landscaping
            projects. See how Tropical Landscaping helps
            create beautiful outdoor spaces throughout
            Salinas and surrounding communities.
          </p>

        </div>
      </header>

     
      <section className="mx-auto max-w-6xl px-5 py-20">

        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-tropical-forest">
            Project Gallery
          </p>

          <h2 className="mb-5 text-3xl font-bold text-tropical-dark">
            Explore Our Landscaping Work
          </h2>

          <p className="mx-auto max-w-2xl leading-relaxed text-tropical-text">
            Browse photos of our landscaping projects,
            garden improvements, and outdoor spaces.
          </p>

        </div>

       
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {photos.map((photo, index) => (
            <div
              key={photo.src}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="relative h-72 w-full overflow-hidden">

                <Image
                  src={photo.src}
                  alt={`Tropical Landscaping project photo ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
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

            </div>
          ))}

        </div>

      </section>

    
     <CallToAction
        variant="sage"
        title="Transform Your Landscape Today"
        description="Ready to improve your outdoor space? Contact Tropical Landscaping to discuss your landscaping needs and request a free consultation."
      />

    </main>
  );
}