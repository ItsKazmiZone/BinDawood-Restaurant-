import { useEffect, useState } from "react";
import { Phone, ArrowUp, MessageCircle } from "lucide-react";
import { useSettings } from "@/lib/settings";

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const settings = useSettings();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card transition-transform hover:-translate-y-0.5"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={`https://wa.me/${settings.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-gold transition-transform hover:-translate-y-0.5 animate-float-slow"
        style={{ height: 52, width: 52 }}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${settings.phoneTel}`}
        aria-label="Call restaurant"
        className="flex items-center justify-center rounded-full bg-accent text-accent-foreground shadow-gold transition-transform hover:-translate-y-0.5"
        style={{ height: 52, width: 52 }}
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
