import React from "react";
import {
  ShieldCheckIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

interface CSLBButtonProps {
  licenseNumber: string;
  href: string;
}

const CSLBButton: React.FC<CSLBButtonProps> = ({
  licenseNumber,
  href,
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View CSLB License ${licenseNumber}`}
      className="
        inline-flex w-fit items-center gap-3
        rounded-xl
        border border-tropical-teal/40
        bg-tropical-soft
        px-5 py-3
        text-sm font-semibold text-tropical-dark
        shadow-sm
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-tropical-teal
        hover:bg-white
        hover:shadow-md
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-tropical-forest
      "
    >
      {/* icon */}
      <ShieldCheckIcon
        className="h-6 w-6 shrink-0 text-tropical-forest"
        aria-hidden="true"
      />

      {/* liscense number */}
      <span>
        CSLB License #{licenseNumber}
      </span>

      {/* link */}
      <ArrowTopRightOnSquareIcon
        className="h-4 w-4 shrink-0 text-tropical-forest"
        aria-hidden="true"
      />
    </a>
  );
};

export default CSLBButton;