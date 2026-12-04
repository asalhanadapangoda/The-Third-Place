import Image from "next/image";

export default function BrandLogo({ light = false, compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0 group">
      <Image
        src="/logo/the-third-place-logo.png"
        alt="The Third Place logo — coffee bean and botanical sprout"
        width={compact ? 42 : 52}
        height={compact ? 42 : 52}
        priority
        className={`${
          compact ? "h-9 w-9 sm:h-[42px] sm:w-[42px]" : "h-10 w-10 sm:h-[52px] sm:w-[52px]"
        } rounded-full transition-transform duration-300 group-hover:scale-105 shrink-0`}
      />
      <div className="flex flex-col min-w-0">
        <span
          className={`font-display text-xl sm:text-2xl font-semibold leading-none tracking-tight truncate ${
            light ? "text-cream" : "text-brown"
          }`}
        >
          The Third Place
        </span>
        {!compact && (
          <span
            className={`font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.13em] sm:tracking-[0.2em] mt-1 truncate ${
              light ? "text-cream/75" : "text-terracotta"
            }`}
          >
            Not Home. Not Work. Just Right.
          </span>
        )}
      </div>
    </div>
  );
}
