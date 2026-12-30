import Link from "next/link";
import { FaYelp, FaLinkedin } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";
import IconButton from "../icon-button";

export default function Footer() {
  return (
    <footer className="bg-tropical-dark text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* main area */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* comp info */}
          <div>
            <h2 className="mb-4 text-2xl font-bold">
              Tropical Landscaping Co.
            </h2>

            <p className="mb-6 max-w-sm leading-relaxed text-green-100">
              Professional landscaping, lawn care,
              and landscape installation services
              throughout Salinas, Prunedale,
              Monterey County, and surrounding areas.
            </p>

            {/* socials */}
            <div className="flex items-center gap-4">
              <IconButton
                href="https://www.yelp.com/biz/tropical-landscaping-salinas"
                icon={FaYelp}
                colorClass="text-tropical-accent"
                ariaLabel="Visit Tropical Landscaping Yelp page"
              />

              <IconButton
                href="#"
                icon={FaLinkedin}
                colorClass="text-tropical-teal"
                ariaLabel="Visit Tropical Landscaping LinkedIn page"
              />

              <IconButton
                href="#"
                icon={GrInstagram}
                colorClass="text-tropical-teal"
                ariaLabel="Visit Tropical Landscaping Instagram page"
              />
            </div>
          </div>

          {/* Quick links*/}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3 text-green-100">
                <li>
                  <Link href="/" className="transition hover:text-tropical-teal">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/services" className="transition hover:text-tropical-teal">
                    Landscaping Services
                  </Link>
                </li>

                <li>
                  <Link href="/installation" className="transition hover:text-tropical-teal">
                    Installation
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="transition hover:text-tropical-teal">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Get in Touch
            </h3>

            <div className="space-y-5">

              {/* Phone */}
              <a
                href="tel:+18316634616"
                className="flex items-center gap-3 text-green-100 transition hover:text-white"
              >
                <PhoneIcon className="h-5 w-5 shrink-0 text-tropical-teal" />
                <span>(831) 663-4616</span>
              </a>

              {/* Email */}
              <a
                href="mailto:tropicallandscaping68@gmail.com"
                className="flex items-start gap-3 text-green-100 transition hover:text-white"
              >
                <EnvelopeIcon className="mt-1 h-5 w-5 shrink-0 text-tropical-teal" />

                <span className="break-all">
                  tropicallandscaping68@gmail.com
                </span>
              </a>

              <p className="text-sm leading-relaxed text-green-100">
                Serving Monterey, Santa Cruz,
                and Santa Clara Counties.
              </p>

            </div>
          </div>

        </div>

       
        <div className="my-10 border-t border-white/20" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-green-100 md:flex-row">

          <p>
            © {new Date().getFullYear()} Tropical Landscaping Co.
            All rights reserved.
          </p>

          <p>
            Landscaping Services in Salinas, California
          </p>

        </div>

      </div>
    </footer>
  );
}