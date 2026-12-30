import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { open_sans } from "../ui/fonts";
import CSLBButton from "../components/cslbButton";


import {
  CheckBadgeIcon,
  HeartIcon,
  SparklesIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import CallToAction from "../ui/call-to-action";

export const metadata: Metadata = {
  title: "About Tropical Landscaping Co | Salinas, CA",
  description:
    "Learn about Tropical Landscaping Co, a landscaping company serving Salinas, Monterey County, Santa Cruz County, and Santa Clara County. CSLB License #859434.",
};

export default function Page() {
  const licensed =
    "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=859434";

  return (
    <main className="min-h-screen bg-tropical-cream">

    
      <header className="bg-gradient-to-br from-tropical-dark to-tropical-forest px-6 py-20 text-center text-white">

        <div className="mx-auto max-w-5xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-100">
            Get to Know Us
          </p>

          <h1 className="mb-6 text-4xl font-bold md:text-5xl text-tropical-cream">
            About Tropical Landscaping Co.
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-green-50">
            Providing professional landscaping,
            garden maintenance, and landscape
            installation services throughout
            Salinas and surrounding communities.
          </p>

        </div>
      </header>

     
      <section id="about" className="mx-auto max-w-6xl px-5 py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">

    
          <div className="flex justify-center">

            <div className="w-full max-w-md rounded-3xl border border-green-100 bg-white p-8 shadow-xl">

              <Image
                src="/avatarborder.png"
                width={500}
                height={500}
                alt="Tropical Landscaping Co. logo"
                className="h-auto w-full object-contain"
                priority
              />

            </div>
          </div>

         
          <div id="company-story">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-tropical-forest">
              Our Story
            </p>

            <h2
              className={`${open_sans.className} mb-6 text-3xl font-bold leading-tight text-tropical-dark md:text-4xl`}
            >
              Bringing Quality Landscaping to the Bay Area
            </h2>

            <p className="mb-5 leading-relaxed text-tropical-text">
              Tropical Landscaping is a small business
              located in Salinas, California,
              often called the Salad Bowl of the World.
            </p>

            <p className="mb-5 leading-relaxed text-tropical-text">
              Serving the Bay Area since 2004,
              Tropical Landscaping provides
              landscaping services ranging from
              regular maintenance to complete
              garden renovations.
            </p>

            <p className="leading-relaxed text-tropical-text">
              We believe in collaborating closely
              with our clients to turn their
              landscaping ideas into reality.
              Your vision, goals, and preferences
              guide our approach to creating
              beautiful outdoor spaces.
            </p>

          </div>

        </div>
      </section>

      
      <section className="bg-tropical-soft px-5 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-tropical-forest">
              Our Commitment
            </p>

            <h2 className="text-3xl font-bold text-tropical-dark">
              Why Choose Tropical Landscaping?
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

           
            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <CheckBadgeIcon className="mb-5 h-10 w-10 text-tropical-teal" />

              <h3 className="mb-3 text-xl font-bold text-tropical-dark">
                Years of Experience
              </h3>

              <p className="leading-relaxed text-tropical-text">
                Providing landscaping and garden
                maintenance services since 2004.
              </p>

            </div>

           
            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <HeartIcon className="mb-5 h-10 w-10 text-tropical-accent" />

              <h3 className="mb-3 text-xl font-bold text-tropical-dark">
                Customer-Focused Service
              </h3>

              <p className="leading-relaxed text-tropical-text">
                We work closely with homeowners
                to understand their landscaping
                goals and preferences.
              </p>

            </div>

            
            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <SparklesIcon className="mb-5 h-10 w-10 text-tropical-teal" />

              <h3 className="mb-3 text-xl font-bold text-tropical-dark">
                Quality Landscaping
              </h3>

              <p className="leading-relaxed text-tropical-text">
                We focus on creating and maintaining
                attractive, functional outdoor spaces.
              </p>

            </div>

          </div>

        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20">

        <div className="rounded-3xl border border-green-100 bg-white p-8 text-center shadow-lg md:p-12">

          <CheckBadgeIcon className="mx-auto mb-5 h-12 w-12 text-tropical-forest" />

          <h2 className="mb-5 text-3xl font-bold text-tropical-dark">
            Licensed California Contractor
          </h2>

          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-tropical-text">
            Tropical Landscaping Co. holds
            California Contractors State License
            Board license number 859434.
            View our license information through
            the official CSLB website.
          </p>

          <CSLBButton
            licenseNumber="859434"
            href={licensed}
          />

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
