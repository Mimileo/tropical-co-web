import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

interface CallToActionProps {
  eyebrow?: string;
  title: string;
  description: string;
  buttonText?: string;
  href?: string;
  variant?: "sage" | "dark" | "soft";
}

export default function CallToAction({
  eyebrow = "Let's Get Started",
  title,
  description,
  buttonText = "Request a Free Quote",
  href = "/contact",
  variant = "sage",
}: CallToActionProps) {
  const styles = {
    sage: {
      background: "bg-tropical-sage",
      title: "text-tropical-dark",
      description: "text-tropical-text",
      button:
        "bg-tropical-dark text-white hover:bg-tropical-forest",
    },
    dark: {
      background: "bg-tropical-dark",
      title: "text-white",
      description: "text-green-100",
      button:
        "bg-white text-tropical-dark hover:bg-tropical-soft",
    },
    soft: {
      background: "bg-tropical-soft",
      title: "text-tropical-dark",
      description: "text-tropical-text",
      button:
        "bg-tropical-forest text-white hover:bg-tropical-dark",
    },
  };

  const theme = styles[variant];

  return (
    <section className={`${theme.background} px-6 py-16 text-center`}>
      <div className="mx-auto max-w-4xl">

        <p
          className={`mb-4 text-sm font-semibold uppercase tracking-widest ${theme.title}`}
        >
          {eyebrow}
        </p>

        <h2
          className={`mb-5 text-3xl font-bold md:text-4xl ${theme.title}`}
        >
          {title}
        </h2>

        <p
          className={`mx-auto mb-8 max-w-2xl leading-relaxed ${theme.description}`}
        >
          {description}
        </p>

        <Link
          href={href}
          className={`inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold shadow-lg transition ${theme.button}`}
        >
          {buttonText}
          <ArrowRightIcon className="h-5 w-5" />
        </Link>

      </div>
    </section>
  );
}