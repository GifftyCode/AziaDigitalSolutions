import { siteConfig } from "@/config/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./social-icons";

const all = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "WhatsApp", href: `https://wa.me/${siteConfig.contact.whatsapp}`, Icon: WhatsAppIcon },
] as const;

/** Only accounts with a real link are shown, so no icon ever points at "#". */
export const socials = all.filter((s) => s.href !== "#");
