import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import bathroom from "@/assets/bathroom-editorial.jpg";
import stone from "@/assets/prod-stone.jpg";
import tiles from "@/assets/prod-tiles.jpg";

const stories = [
  {
    title: "Form meets",
    end: "function.",
    image: bathroom,
    alt: "A sunlit travertine vanity with a vessel basin and brass fittings",
    label: "The Bath Collection",
    text: "Considered fixtures and sculptural ceramics for the spaces you live in.",
    href: "#products",
  },
  {
    title: "Natural",
    end: "character.",
    image: stone,
    alt: "Natural stone surfaces",
    label: "The Stone Collection",
    text: "Explore Kota stone and granite for floors, counters and architectural details.",
    href: "/products/stone",
  },
  {
    title: "Surface",
    end: "studies.",
    image: tiles,
    alt: "Architectural tile surfaces",
    label: "The Tile Collection",
    text: "Porcelain and vitrified surfaces for a seamless finish from wall to floor.",
    href: "/products/tiles",
  },
] as const;
export function Hero() {
  const [index, setIndex] = useState(0);
  const story = stories[index] ?? stories[0];
  return (
    <section id="top" className="atelier-hero" aria-label="Featured collections">
      <img key={story.image} src={story.image} alt={story.alt} fetchPriority="high" />
      <div className="hero-copy" aria-live="polite">
        <p className="eyebrow">
          <i />
          {story.label}
        </p>
        <h1>
          {story.title}
          <br />
          <em>{story.end}</em>
        </h1>
        <p>{story.text}</p>
        <a className="atelier-cta" href={story.href}>
          Explore Collection <ArrowRight size={17} />
        </a>
      </div>
      <div className="hero-controls">
        <span>0{index + 1}</span>
        <i />
        <span>03</span>
        <button aria-label="Previous collection" onClick={() => setIndex((index + 2) % 3)}>
          <ArrowLeft size={15} />
        </button>
        <button aria-label="Next collection" onClick={() => setIndex((index + 1) % 3)}>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}
