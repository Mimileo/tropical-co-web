"use client";

import { ArrowRightIcon, ArrowDownIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { open_sans } from "@/app/ui/fonts";
import { ScrollButton } from "./ui/scrollbutton";
import { useSession } from "next-auth/react";
import Link from "next/link";
import CSLBButton from "./components/cslbButton";
import { PhoneIcon } from "@heroicons/react/20/solid";
import CallToAction from "./ui/call-to-action";

export default function Page() {
  const { status } = useSession();

  const licensed =
    "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=859434";

  return (
    <main className="min-h-screen bg-tropical-cream">

      {/* HERO SECTION */}
      <section
        id="hero-image"
        className="relative flex min-h-[650px] items-center justify-center overflow-hidden md:min-h-[90vh]"
      >
        {/* HERO IMAGE */}
        <Image
          src="/heroscape.png"
          alt="Residential garden and landscape installation completed by Tropical Landscaping Co"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-tropical-dark/60 to-black/70" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center text-white">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-green-100">
            Tropical Landscaping Co.
          </p>

          <h1 className="mb-6 text-3xl font-bold leading-tight text-tropical-cream sm:text-4xl md:text-5xl lg:text-6xl">
              Professional Landscaping Services in Salinas, CA,
              and Monterey, Santa Clara &amp; Santa Cruz Counties
          </h1>

          <p className="text-base md:text-lg lg:text-xl mb-6 sm:mb-8 lg:mb-10">
            Serving Salinas, Monterey, Santa Cruz, Santa Clara County,
            and surrounding communities since 2004.
          </p>

          <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-gray-100 md:text-xl">
              Tropical Landscaping Co. provides professional landscape
              installation, irrigation, and garden maintenance services
              in Salinas, Monterey County, and surrounding Central Coast
              communities. We create and maintain beautiful outdoor
              spaces tailored to your property.
          </p>

         

        

          {/* HERO BUTTONS */}
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5">

          {/* buttons */}
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">

            {/* QUOTE */}
            <Link
              href="/contact"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-tropical-forest px-7 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-tropical-dark hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Get a Free Quote

              <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* call*/}
            <a
              href="tel:+18316634616"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-white px-7 py-4 text-base font-semibold text-tropical-dark shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-tropical-soft hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              aria-label="Call Tropical Landscaping at 831-663-4616"
            >
              <PhoneIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />

              <span>Call (831) 663-4616</span>
            </a>

          </div>

          {/* Scroll */}
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 transition-colors hover:text-green-100 hover:decoration-green-100"
            >
              Explore Our Services

              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="section2"
        className="scroll-mt-20 px-5 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

          {/* COMPANY INFORMATION */}
          <div className="order-2 lg:order-1">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-tropical-forest">
              About Tropical Landscaping
            </p>

            <h2
              className={`${open_sans.className} mb-6 text-3xl font-bold leading-tight text-tropical-dark md:text-4xl`}
            >
              Beautiful Landscapes.
              <span className="block">
                Professional Care.
              </span>
            </h2>

            <p className="mb-5 text-lg font-medium text-tropical-text">
              Residential Landscaping and Garden Maintenance
              Across the Central Coast and Bay Area
            </p>

            <p className="mb-6 leading-relaxed text-tropical-text">
                Tropical Landscaping Co. has provided professional
                landscaping services since 2004, serving homeowners
                and properties throughout Salinas, Monterey County,
                Santa Cruz, and the surrounding Bay Area.
            </p>

            <p className="mb-6 leading-relaxed text-tropical-text">
              Whether you're planning a new outdoor space or improving
              an existing landscape, explore our{" "}
              <Link
                href="/install"
                className="font-semibold text-tropical-forest underline hover:text-tropical-dark"
              >
                landscape installation services
              </Link>
              {" "}or learn more about our{" "}
              <Link
                href="/services"
                className="font-semibold text-tropical-forest underline hover:text-tropical-dark"
              >
                landscaping and maintenance services
              </Link>.
            </p>

            <p className="mb-8 leading-relaxed text-tropical-text">
              Transform your outdoor space with our
              landscaping services in Salinas Valley
              and surrounding communities, including
              Santa Cruz, Monterey, and Santa Clara counties.
              We provide professional services tailored
              to your landscape design and maintenance needs.
            </p>

            {/* LICENSE INFORMATION */}
            <div className="mb-8 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

              <p className="mb-4 font-semibold text-tropical-dark">
                California Contractor License
              </p>

              <p className="mb-4 text-sm text-tropical-text">
                Licensed under the Contractors State
                License Board.
              </p>

              <CSLBButton
                licenseNumber="859434"
                href={licensed}
              />

            </div>


            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-tropical-forest px-7 py-3 font-semibold text-white shadow-md transition hover:bg-tropical-dark"
            >
              Request a Landscaping Estimate
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            {/* ACCOUNT BUTTON 
            <Link
              href={status === "authenticated" ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-3 rounded-full bg-tropical-forest px-7 py-3 font-semibold text-white shadow-md transition hover:bg-tropical-dark"
            >
              <span>
                {status === "authenticated"
                  ? "Dashboard"
                  : "Log In"}
              </span>

              <ArrowRightIcon className="h-5 w-5" />
            </Link>
           
           */}

          </div>

          {/* GARDEN IMAGE */}
          <div className="order-1 lg:order-2">

            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-xl sm:h-[520px] lg:h-[650px]">

              <Image
                src="/garden.png"
                fill
                alt="Beautiful garden landscaping by Tropical Landscaping Co."
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />

              {/* gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

              {/* img cap */}
              <div className="absolute bottom-0 left-0 p-8 text-white">

                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-100">
                  Outdoor Living
                </p>

                <h3 className="text-2xl font-bold md:text-3xl text-tropical-sage">
                  Breathtaking Scenic Landscapes
                </h3>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
     <CallToAction
        variant="sage"
        title="Transform Your Landscape Today"
        description="Ready to improve your outdoor space? Contact Tropical Landscaping to discuss your landscaping needs and request a free consultation."
      />
     

    </main>
  );
}