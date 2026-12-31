//app/contact/page.tsx
import { FaEnvelope, FaEnvelopeSquare, FaMapMarker, FaPhone, FaSearchLocation } from "react-icons/fa";
import { ContactForm } from "../ui/contact-form";
import { GrLocationPin, GrMapLocation } from "react-icons/gr";
import CallToAction from "../ui/call-to-action";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Free Landscaping Quotes",
  description:
    "Contact Tropical Landscaping Co. for a free landscaping quote. Serving Salinas, Monterey County, Santa Clara County, Santa Cruz County, and surrounding communities. Call (831) 663-4616.",
};

export default function Page() {
  return (
    
     
      <div className="bg-white-100 min-h-screen bg-tropical-cream">
        
        <header className="bg-gradient-to-br from-tropical-dark to-tropical-forest px-6 py-20 text-white">
    

          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-100">
              Tropical Landscaping Co.
            </p>

            <h1 className="mb-6 text-4xl font-bold md:text-5xl text-tropical-cream">
              Contact Us
            </h1>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-green-50">
              Have questions about your landscaping project?
              We're here to help. Contact Tropical Landscaping
              to discuss your outdoor space and request a free quote.
            </p>

          </div>

        </header>

      
        <main className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-3">
            <section  className="rounded-3xl bg-white p-6 shadow-lg md:p-10 lg:col-span-2">
              <div className="mb-8">
                <p className="mb-3 font-semibold uppercase tracking-wider text-tropical-forest">
                  Get in Touch
                </p>

                <h2 className="mb-4 text-3xl font-bold text-tropical-dark">
                   Request a Free Landscaping Quote
                </h2>

                <p className="leading-relaxed text-tropical-text">
                    Tell us about your landscaping needs,
                    and we'll get back to you to discuss
                    your project.
                </p>

              </div>


               <ContactForm />

            </section>

            <aside className="space-y-6">
              <div className="rounded-2xl bg-tropical-soft p-8 shadow-sm">
                <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-tropical-dark">
                  <FaPhone className="text-xl text-tropical-accent" />
                  Call Us
                </h2>

                <p className="mb-4 text-tropical-text">
                   Prefer to speak with us directly?
                   Give us a call to discuss your project.
                </p>

                 <a
                    href="tel:+18316634616"
                    className="font-semibold text-tropical-forest underline hover:text-tropical-dark"
                  >
                    (831) 663-4616
                  </a>

              </div>

              <div className="rounded-2xl bg-white p-8 shadow-sm">
                    <h2  className="mb-3 flex items-center gap-2 text-xl font-bold text-tropical-dark">
                      <FaEnvelope className="text-xl text-tropical-accent" />
                        Email Us
                    </h2>

                     <p className="mb-4 text-tropical-text">
                        Have questions about our landscaping services?
                        Send us an email.
                     </p>

                    <a
                      href="mailto:tropicallandscaping68@gmail.com"
                      className="break-all font-semibold text-tropical-forest underline hover:text-tropical-dark"
                    >
                      tropicallandscaping68@gmail.com
                    </a>

              </div>

              <div className="rounded-2xl bg-tropical-soft p-8 shadow-sm">

                  <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-tropical-dark">
                     <FaMapMarker className="text-xl text-tropical-accent" />
                     Areas We Serve
                  </h2>

                  <p className="leading-relaxed text-tropical-text">
                    Tropical Landscaping serves homeowners throughout
                      Monterey County and Santa Clara County, including
                      Salinas, Prunedale, Gilroy, Morgan Hill, San Jose, and
                      surrounding communities. We also serve Santa Cruz and Alameda County.
                  </p>

              </div>

            </aside>
          </div>

        <CallToAction
                     variant="sage"
                     title="Transform Your Landscape Today"
                     description="Ready to improve your outdoor space? Contact Tropical Landscaping to discuss your landscaping needs and request a free consultation."
        />

        </main>
         
       
    </div>       
  );
}
