import ServiceDetailPage from "@/components/ServiceDetailPage";
import heroPatches from "@/assets/hero-leather-patches.jpg";
import seekinsHat from "@/assets/gallery-seekins-hat.jpg";
import flagHat from "@/assets/gallery-flag-hat.jpg";
import sewingPatch from "@/assets/hero-sewing-patch.jpg";

const LaserEngraving = () => (
  <ServiceDetailPage
    name="Laser Engraving"
    path="/laser-engraving"
    title="Laser Engraving & Custom Tumblers in Lewiston, ID | HCD"
    description="Laser engraved tumblers, drinkware, and leather patches made in Lewiston, Idaho. Local to the LC Valley, shipped nationwide."
    eyebrow="ENGRAVED IN-HOUSE"
    heading="LASER ENGRAVING"
    intro="Before the presses and the embroidery machines, there was a laser. We engrave tumblers, water bottles, and leather in our Lewiston shop, with your logo cut clean and built to last."
    tags={["Tumblers", "Water Bottles", "Leather Patches", "Leatherette"]}
    heroImage={{ src: heroPatches, alt: "Assortment of custom laser engraved leather patches" }}
    optionsHeading="WHAT WE ENGRAVE"
    optionsIntro="Your logo, on the things people use every day."
    options={[
      { title: "Tumblers & Drinkware", desc: "Tumblers and water bottles engraved with your logo for crews, customer gifts, and events." },
      { title: "Genuine Leather", desc: "Real leather patches engraved with your artwork. Our signature look, and the most popular patch on our hats." },
      { title: "Leatherette", desc: "A synthetic leather with a similar look, more color choices, and a friendlier price." },
    ]}
    gallery={[
      { src: seekinsHat, alt: "Seekins Precision laser engraved leather patch on a camo hat" },
      { src: flagHat, alt: "Laser engraved leather American flag patch on a camo trucker hat" },
      { src: sewingPatch, alt: "Sewing a laser engraved leather patch onto a camo trucker hat" },
    ]}
    faqs={[
      { question: "Where can I get laser engraving done in Lewiston, ID?", answer: "Hells Canyon Designs engraves in-house at 904 D Street in Lewiston, Idaho. We serve the whole LC Valley, including Clarkston, WA, and ship nationwide." },
      { question: "How long does engraving take?", answer: "Our standard turnaround is 2–3 weeks from artwork approval. Rush orders are available for most services, so tell us your deadline when you ask for a quote." },
      { question: "What artwork do you need?", answer: "Vector files work best (AI, EPS, SVG, or PDF). A high-resolution PNG or JPEG also works. If you don't have a clean version of your logo, we offer artwork cleanup." },
      { question: "Can you engrave patches for hats?", answer: "Yes. We engrave leather and leatherette patches and put them on hats, with a 12-hat minimum. We also sell patches on their own, starting at 12." },
    ]}
    ctaHeading="HAVE SOMETHING TO ENGRAVE?"
    ctaText="Tell us what it is, how many you need, and when you need them. We'll get back to you within one business day."
    quotePath="/start/something-else"
  />
);

export default LaserEngraving;
