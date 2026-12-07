import fashion01 from "../assets/fashion01.png";
import fashion02 from "../assets/fashion02.png";
import fashion03 from "../assets/fashion03.png";
import fashion04 from "../assets/fashion04.png";
import fashion05 from "../assets/fashion05.png";
import lookbook from "../assets/lookbook.jpg";
import coperate01 from "../assets/coperate01.jpg";
import corperate02 from "../assets/corperate02.jpg";
import corperate03 from "../assets/corperate03.jpg";
import corperate04 from "../assets/corperate04.jpg";

// ─────────────────────────────────────────────────────────────────────────────
// Clients content for the <Clients /> section. (Headline stats: see stats.ts.)
//
// ⚠️  PLACEHOLDER CONTENT — replace before launch.
//   • Client names are made-up stand-ins shown as text wordmarks
//     (Studio K and Kadi.Clo are taken from the Reviews section).
//   • Photos are existing portfolio images used as stand-ins; swap each for a
//     frame you actually shot for that client.
//
// To use a real logo: add any single-colour SVG or PNG to src/assets/clients/,
// import it and set `logo`. It is rendered white over the photograph
// automatically, so the original colour doesn't matter.
// ─────────────────────────────────────────────────────────────────────────────

export interface ClientItem {
  id: string;
  name: string;
  /** What we made for them — shown on the frame. */
  category: string;
  /** One line shown in the lightbox. */
  description: string;
  /** Portfolio frame shown on the film strip. */
  image: string;
  /** Optional logo image. Falls back to a styled text wordmark. */
  logo?: string;
  /** Wordmark styling used only when no `logo` is provided. */
  wordmark?: "bold" | "light" | "italic" | "spaced" | "caps";
}

export const CLIENTS: ClientItem[] = [
  { id: "studio-k", name: "Studio K", category: "Brand film", description: "Brand film direction and cinematography.", image: coperate01, wordmark: "bold" },
  { id: "kadi-clo", name: "Kadi.Clo", category: "Fashion campaign", description: "Bold editorial and fashion-forward campaign imagery.", image: fashion01, wordmark: "italic" },
  { id: "maison-nord", name: "Maison Nord", category: "Luxury lookbook", description: "Elevated lookbook visuals for a luxury house.", image: lookbook, wordmark: "spaced" },
  { id: "halcyon", name: "Halcyon", category: "Documentary", description: "Authentic behind-the-scenes and real-life narratives.", image: corperate02, wordmark: "light" },
  { id: "ode-atelier", name: "ODE Atelier", category: "Runway coverage", description: "Runway and show coverage, photo and film.", image: fashion04, wordmark: "caps" },
  { id: "veridian", name: "Veridian", category: "Institutional film", description: "Institutional film with a cinematic eye.", image: corperate03, wordmark: "light" },
  { id: "luma-house", name: "Luma House", category: "Brand content", description: "Brand content shaped for campaigns and social.", image: fashion05, wordmark: "bold" },
  { id: "ardent", name: "ARDENT", category: "Commercial", description: "Commercial photography and product storytelling.", image: corperate04, wordmark: "spaced" },
  { id: "noor", name: "Noor", category: "Personal branding", description: "Personal branding for fashion personalities.", image: fashion03, wordmark: "italic" },
  { id: "kinfolk-co", name: "Kinfolk & Co", category: "Corporate photography", description: "Corporate portraits and team photography.", image: fashion02, wordmark: "caps" },
];
