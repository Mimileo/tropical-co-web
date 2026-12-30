import type { Metadata } from "next";
import ListLayout from "../ui/list/list-layout";
import CallToAction from "../ui/call-to-action";


export const metadata: Metadata = {
  title: "Landscape Installation in Monterey & Santa Clara Counties",
  description:
    "Professional landscape installation services in Monterey and Santa Clara counties, including Salinas, Prunedale, Gilroy, and surrounding communities. Call (831) 663-4616 for a free quote.",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-tropical-cream">

      <header className="bg-gradient-to-br from-tropical-dark to-tropical-forest px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-100">
            Tropical Landscaping Co.
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl text-tropical-cream">
             Professional Landscape Installation in Monterey
              &amp; Santa Clara Counties
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-green-50">
            Transform your outdoor space with professional landscape
            installation services throughout Monterey and Santa Clara
            counties, including Salinas, Prunedale, Gilroy, Morgan Hill,
            and surrounding communities.
          </p>

          <a
            href="tel:+18316634616"
            className="inline-block rounded-full bg-white px-8 py-4 font-semibold text-tropical-dark shadow-lg transition hover:bg-tropical-soft"
          >
            Call for a Free Quote
          </a>

        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16">

        {/* INSTALLATION SERVICES */}
        <section className="mb-20">

          <div className="mb-10 text-center">
            <p className="mb-3 font-semibold uppercase tracking-wider text-tropical-forest">
              What We Install
            </p>

            <h2 className="mb-5 text-3xl font-bold text-tropical-dark">
              Our Landscape Installation Services
            </h2>

            <p className="mx-auto max-w-2xl leading-relaxed text-tropical-text">
              Tropical Landscaping offers installation
              solutions designed to improve the beauty,
              functionality, and enjoyment of your
              outdoor spaces.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md md:p-10">
            <ListLayout />
          </div>

        </section>

      
        <section className="mb-20 rounded-3xl bg-tropical-soft p-8 md:p-12">

          <h2 className="mb-6 text-3xl font-bold text-tropical-dark">
            Transform Your Landscape Today
          </h2>

          <p className="mb-5 leading-relaxed text-tropical-text">
            Whether you're improving your backyard,
            upgrading your front yard, or planning a
            new outdoor space, professional landscape
            installation can help bring your vision
            to life.
          </p>

          <p className="leading-relaxed text-tropical-text">
            Contact Tropical Landscaping to discuss
            your project and explore installation
            options suited to your property.
          </p>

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