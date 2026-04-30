import type { SocialLink } from "@/types/social-link";

type SocialLinkButtonProps = {
  link: SocialLink;
};

const variantHoverClasses: Record<SocialLink["variant"], string> = {
  website: "hover:bg-[#0066CC] hover:text-white",
  github: "hover:bg-[#24292e] hover:text-white",
  instagram: "hover:bg-[#E4405F] hover:text-white",
  facebook: "hover:bg-[#1877F2] hover:text-white",
  youtube: "hover:bg-[#FF0000] hover:text-white",
};

export default function SocialLinkButton({ link }: SocialLinkButtonProps) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`block w-full border-3 border-black px-4 py-3 text-center text-[13px] font-bold uppercase text-black shadow-[1px_1px_0_0_black,2px_2px_0_0_black,3px_3px_0_0_black,4px_4px_0_0_black,5px_5px_0_0_black] transition-all duration-200 ease-in-out -translate-x-[5px] -translate-y-[5px] rounded-[10px] hover:translate-x-0 hover:translate-y-0 hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${variantHoverClasses[link.variant]}`}
    >
      {link.label}
    </a>
  );
}
