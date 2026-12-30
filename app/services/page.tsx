import type { Metadata } from "next";
import ServiceList from "../ui/list/service-list";
import CallToAction from "../ui/call-to-action";


export const metadata: Metadata = {
  title: "Landscaping & Maintenance Services",
  description:
    "Explore professional landscaping and garden maintenance services from Tropical Landscaping Co. Serving Monterey, Santa Clara, and Santa Cruz counties.",
};

const serviceAreas = [
  "Salinas",
  "Prunedale",
  "Monterey",
  "Gilroy",
  "Morgan Hill",
  "San Jose",
  "Los Gatos",
  "Santa Clara",
  "Sunnyvale",
  "Monterey County",
  "Santa Cruz County",
  "Santa Clara County",
  "Alameda County",
];

const benefits = [
  {
    title: "Professional Landscape Care",
    description:
      "Keep your lawn, garden, and outdoor spaces healthy and beautiful.",
  },
  {
    title: "Personalized Solutions",
    description:
      "Landscaping services tailored to your property's needs.",
  },
  {
    title: "Beautiful Outdoor Spaces",
    description:
      "Enhance your property's appearance and create welcoming outdoor environments.",
  },
  {
    title: "Free Landscaping Quotes",
    description:
      "Contact us to discuss your landscaping project and request a free estimate.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#fafaf5]">

      {/* Hero section */}
      <header className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-200">
            Tropical Landscaping Co.
          </p>

          <h1 className="mb-6 text-3xl font-bold leading-tight md:text-5xl text-tropical-cream">
            Professional Landscaping Services in Monterey,
            Santa Clara &amp; Santa Cruz Counties
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-green-50">
            Tropical Landscaping Co. provides professional landscaping
            and lawn care services throughout Monterey and Santa Clara
            counties, including Salinas, Prunedale, Gilroy, Morgan Hill, San Jose
            and surrounding communities. We also serve Santa Cruz County and Alameda County.
          </p>

          <a
            href="tel:+18316634616"
            className="inline-block rounded-full bg-white px-8 py-4 font-semibold text-green-900 shadow-lg transition hover:bg-green-100"
          >
            Call for a Free Quote
          </a>

        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16">

        {/* Srvices */}
        <section className="mb-20">

          <div className="mb-10 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              What We Do
            </p>

            <h2 className="mb-5 text-3xl font-bold text-gray-900">
              Our Landscaping Services
            </h2>

            <p className="mx-auto max-w-2xl leading-relaxed text-gray-600">
              Whether you need regular lawn maintenance,
              professional pruning, or help improving your
              garden, Tropical Landscaping offers solutions
              to keep your property looking its best.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md md:p-10">
            <ServiceList />
          </div>

        </section>

        {/* Details */}
        <section className="mb-20 rounded-3xl bg-green-50 p-8 md:p-12">

          <h2 className="mb-6 text-3xl font-bold text-green-900">
            Enhance Your Outdoor Living Space
          </h2>

          <p className="mb-5 leading-relaxed text-gray-700">
            Your outdoor space is an extension of your home.
            From front yards and gardens to backyard
            landscapes, our landscaping services help
            create attractive and welcoming environments.
          </p>

          <p className="leading-relaxed text-gray-700">
            Regular landscape maintenance can improve
            curb appeal, support healthy plant growth,
            and help keep your property looking beautiful
            throughout the year.
          </p>

        </section>

        {/* benefits */}
        <section className="mb-20">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Why Choose Tropical Landscaping?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Maintaining a beautiful landscape takes time,
              effort, and attention to detail.
              Let us help you care for your outdoor spaces.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm transition hover:shadow-lg"
              >
                <h3 className="mb-3 text-xl font-bold text-green-800">
                  {benefit.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* home value */}
        <section className="mb-20 rounded-3xl bg-white p-8 shadow-md md:p-12">

          <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
            The Value of Landscaping
          </p>

          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            Enhance Your Home's Value with Professional Landscaping
          </h2>

          <p className="mb-5 leading-relaxed text-gray-700">
            A beautiful, well-maintained landscape does more than
            improve your home's appearance. It can also contribute
            to your property's overall value.
          </p>

          <div className="my-8 rounded-xl border-l-4 border-green-700 bg-green-50 p-6">

            <p className="text-lg leading-relaxed text-gray-800">
              According to{" "}
              <a
                href="https://www.bankrate.com/homeownership/landscaping-increase-home-value/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-green-800 underline"
              >
                Bankrate
              </a>
              , landscaping can potentially increase a home's
              resale value by 15–20%, depending on the property
              and improvements made.
            </p>

          </div>

          <p className="leading-relaxed text-gray-700">
            At Tropical Landscaping, we help homeowners in
            Salinas, Prunedale, Monterey County, and surrounding
            communities maintain attractive outdoor spaces
            that enhance curb appeal.
          </p>

        </section>

        {/* SERVICE AREAS */}
        <section className="mb-20">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Landscaping Service Areas
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Tropical Landscaping serves residential
              properties throughout Monterey County,
              Santa Cruz County, Santa Clara County,
              and surrounding communities.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">

            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-green-200 bg-white px-5 py-3 text-sm font-medium text-green-900 shadow-sm"
              >
                {area}
              </span>
            ))}

          </div>

        </section>

        <CallToAction
                     variant="sage"
                     title="Transform Your Landscape Today"
                     description="Ready to improve your outdoor space? Contact Tropical Landscaping to discuss your landscaping needs and request a free consultation."
              />

      </main>
    </div>
  );
}