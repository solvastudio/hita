import { cn } from "@/lib/utils"

interface ExploreButtonProps extends React.ComponentPropsWithoutRef<"a"> {
  text?: string
}

export function ExploreButton({
  href,
  text = "Explore Villas",
  className,
  ...props
}: ExploreButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-between gap-[8px] border-b border-[#0a0908] pb-[10px] hover:opacity-75 transition-all duration-300 no-underline text-[#0a0908] font-['Plus_Jakarta_Sans',sans-serif] text-[20px] font-normal tracking-[-0.4px] uppercase leading-normal text-center",
        className
      )}
      {...props}
    >
      <span>{text}</span>
      <svg
        viewBox="0 0 21.2033 21.2127"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[16px] h-[16px] shrink-0 select-none pointer-events-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      >
        <g>
          <path
            d="M19.5095 0.854672L20.064 1.4158L1.25695 20.5008L0.702457 19.9397L19.5095 0.854672Z"
            fill="currentColor"
            stroke="currentColor"
          />
          <path
            d="M9.6003 1.29504L9.60161 0.500938L20.7024 0.51972L20.7011 1.31382L9.6003 1.29504Z"
            fill="currentColor"
            stroke="currentColor"
          />
          <path
            d="M19.9188 11.7514L20.7025 11.7501L20.6839 0.500845L19.9003 0.50217L19.9188 11.7514Z"
            fill="currentColor"
            stroke="currentColor"
          />
        </g>
      </svg>
    </a>
  )
}
