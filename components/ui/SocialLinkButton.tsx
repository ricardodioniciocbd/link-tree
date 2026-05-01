import type { SocialLink } from "@/types/social-link";

type SocialLinkButtonProps = {
  link: SocialLink;
};

const variantHoverClasses: Record<SocialLink["variant"], string> = {
  website: "hover:bg-[#0066CC] hover:text-white hover:border-[#0066CC]",
  github: "hover:bg-[#24292e] hover:text-white hover:border-[#24292e]",
  instagram: "hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]",
  facebook: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  youtube: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
};

export default function SocialLinkButton({ link }: SocialLinkButtonProps) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`block w-full translate-x-[-5px] translate-y-[-5px] rounded-[10px] border-3 border-black bg-white/80 px-4 py-3 text-center text-[13px] font-bold uppercase text-black shadow-[1px_1px_0_0_black,2px_2px_0_0_black,3px_3px_0_0_black,4px_4px_0_0_black,5px_5px_0_0_black] backdrop-blur-sm transition-all duration-200 ease-in-out hover:translate-x-0 hover:translate-y-0 hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:border-white/80 dark:bg-black/45 dark:text-white dark:shadow-[1px_1px_0_0_rgba(255,255,255,0.75),2px_2px_0_0_rgba(255,255,255,0.65),3px_3px_0_0_rgba(255,255,255,0.55),4px_4px_0_0_rgba(255,255,255,0.45),5px_5px_0_0_rgba(255,255,255,0.35)] dark:focus-visible:ring-white ${variantHoverClasses[link.variant]}`}
    >
      {link.label}
    </a>
  );
}
