import { InstagramIcon, LinkedInIcon, XIcon } from "@/components/layout/social-icons";
import type { PersonSocial } from "@/data/team";
import { cn } from "@/lib/utils";

const icons = { LinkedIn: LinkedInIcon, X: XIcon, Instagram: InstagramIcon } as const;

/** A person's own social profiles. Opens in a new tab; the label names the person and the network. */
export function PersonSocials({
  name,
  socials,
  className,
  linkClassName,
}: {
  name: string;
  socials: PersonSocial[];
  className?: string;
  linkClassName?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socials.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on ${label}`}
              className={cn("grid size-9 place-items-center rounded-full transition-colors", linkClassName)}
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
