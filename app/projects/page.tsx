import type { Metadata } from "next";
import Image from "next/image";
import ProjectGallery from "../components/ProjectGallery";
import CallToAction from "../ui/call-to-action";

export const metadata: Metadata = {
  title: "Landscaping Projects in Salinas, CA",
  description:
    "Explore landscaping projects by Tropical Landscaping Co. View garden improvements and outdoor spaces throughout Monterey, Santa Clara, and Santa Cruz counties.",
};

const photos = [
  { src: "/images/image1-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co." },
  { src: "/images/image2-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image3-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image4-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image5-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image6-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image7-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
  { src: "/images/image8-min.jpg", width: 600, height: 400,  alt: "Residential landscaping project by Tropical Landscaping Co.", },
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
             Landscaping Projects Across Monterey &amp; Santa Clara Counties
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

       
       <ProjectGallery />

      </section>

    
     <CallToAction
        variant="sage"
        title="Transform Your Landscape Today"
        description="Ready to improve your outdoor space? Contact Tropical Landscaping to discuss your landscaping needs and request a free consultation."
      />

    </main>
  );
}