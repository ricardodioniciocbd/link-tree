import SocialLinkButton from "@/components/ui/SocialLinkButton";
import { socialLinks } from "@/lib/social-links";

export default function SocialLinks() {
  return (
    <nav className="space-y-3" aria-label="Redes sociales y enlaces">
      {socialLinks.map((link) => (
        <SocialLinkButton key={link.label} link={link} />
      ))}
    </nav>
  );
}
