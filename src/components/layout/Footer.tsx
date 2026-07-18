import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Star, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { NAV_LINKS, RESTAURANT, SERVICES } from "@/lib/constants";
import { useSettings, useOpeningHours } from "@/lib/settings";

export function Footer() {
  const settings = useSettings();
  const hours = useOpeningHours();
  const shortName = settings.name.split(" ")[0] || settings.name;

  const socials = [
    { url: settings.facebook, Icon: Facebook, label: "Facebook" },
    { url: settings.instagram, Icon: Instagram, label: "Instagram" },
    { url: settings.youtube, Icon: Youtube, label: "YouTube" },
  ].filter((s) => s.url);

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.name}
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-primary">
                <span className="font-heading text-xl font-bold">{shortName.charAt(0)}</span>
              </div>
            )}
            <div>
              <p className="font-heading text-lg font-bold">{shortName}</p>
              <p className="text-sm opacity-80">{settings.nameUr}</p>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-80">{settings.description}</p>
          <div className="mt-4 flex items-center gap-2 text-gold">
            <Star className="h-4 w-4 fill-gold" />
            <span className="text-sm font-semibold">
              {RESTAURANT.rating} · {RESTAURANT.reviewCount} reviews
            </span>
          </div>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-3">
              {socials.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="mb-4 font-heading text-lg">Explore</h4>
          <ul className="space-y-2 text-sm opacity-90">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/reservation" className="hover:text-gold">
                Reservation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-lg">Services</h4>
          <ul className="space-y-2 text-sm opacity-90">
            {SERVICES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-lg">Visit Us</h4>
          <ul className="space-y-3 text-sm opacity-90">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold" />
              {settings.address}
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${settings.phoneTel}`} className="hover:text-gold">
                {settings.phone}
              </a>
            </li>
            {settings.email && (
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${settings.email}`} className="hover:text-gold">
                  {settings.email}
                </a>
              </li>
            )}
            <li className="flex gap-2">
              <Clock className="h-4 w-4 shrink-0 text-gold" />
              <div className="space-y-0.5">
                {hours.slice(0, 2).map((h) => (
                  <div key={h.day}>
                    {h.day}: {h.hours}
                  </div>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs opacity-70 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
          <Link to="/auth" className="hover:text-gold">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
