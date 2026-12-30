"use client";

import clsx from "clsx";

interface ScrollButtonProps {
  children: React.ReactNode;
  targetId: string;
  className?: string;
}

export function ScrollButton({
  children,
  targetId,
  className,
}: ScrollButtonProps) {

  const handleClick = (): void => {
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      console.warn(`Element with id "${targetId}" not found.`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={clsx(
        `
        inline-flex items-center justify-center gap-2
        rounded-full
        border border-white/40
        bg-white/15
        px-8 py-3
        text-sm font-semibold text-white
        shadow-md
        backdrop-blur-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-tropical-teal
        hover:bg-tropical-forest
        hover:shadow-lg
        active:translate-y-0
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-tropical-teal
        `,
        className
      )}
    >
      {children}
    </button>
  );
}