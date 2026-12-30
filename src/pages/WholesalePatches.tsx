import ServiceDetailPage from "@/components/ServiceDetailPage";
import patches from "@/assets/gallery-patches-clarkston-selway.jpg";
import heroPatches from "@/assets/hero-leather-patches.jpg";
import uvPatch from "@/assets/gallery-uv-patch-lcstate.jpg";
import uvHats from "@/assets/gallery-hats-grace-hardrock.jpg";

const WholesalePatches = () => (
  <ServiceDetailPage
    name="Wholesale Custom Patches"
    path="/wholesale-patches"
    title="Wholesale Leather & UV Printed Patches | Hells Canyon Designs"
    description="Custom leather, leatherette, and full-color UV printed patches, made in Idaho. 12-piece minimum, price breaks to 10,000+, heat seal or sew-on."
    eyebrow="FOR SHOPS, BRANDS & HAT MAKERS"
    heading="WHOLESALE PATCHES"
    intro="Custom patches made in our Idaho shop and shipped ready for you to press or sew. Start with 12, and the price per patch drops as your quantity goes up."
    tags={["12 Piece Minimum", "Genuine Leather", "Leatherette", "Full-Color UV", "Custom Shapes"]}
    heroImage={{ src: heroPatches, alt: "Assortment of custom leather patches in different shapes and colors" }}
    optionsHeading="PATCH OPTIONS"
    optionsIntro="Pick a material, a shape, and a backing. We'll handle the rest."
    options={[
      { title: "Genuine Leather", desc: "Laser engraved on real leather for a classic, premium feel." },
      { title: "Leatherette", desc: "Synthetic leather with a similar look, more color options, and a budget-friendly price." },
      { title: "UV Printed", desc: "Full-color prints on leather or leatherette. Photos, gradients, and unlimited colors." },
    ]}
    gallery={[
      { src: patches, alt: "Clarkston Wrestling and Selway Construction leather patches with a Grace Builders hat" },
      { src: uvPatch, alt: "LC State Warriors UV printed patch closeup on a hat" },
      { src: uvHats, alt: "Grace Builders and Hardrock Hammers UV printed patch hats on the Mimaki printer" },
    ]}
    faqs={[
      { question: "What is the minimum order for custom patches?", answer: "12 patches. Price breaks start at 25 and continue up to 10,000 or more." },
      { question: "Is there a setup fee?", answer: "Yes, a $30 art setup fee. It includes a digital pre-production sample so you can see the patch before we make it." },
      { question: "How do the patches attach?", answer: "Choose heat seal backing for use with a heat press, or no backing if you plan to sew them on." },
      { question: "What shapes can you make?", answer: "Rectangle, rounded rectangle, circle, oval, diamond, or a custom shape cut to match your design." },
      { question: "How long do patch orders take?", answer: "Our standard turnaround is 2–3 weeks from artwork approval. Rush orders are available for most services, so tell us your deadline when you ask for a quote." },
    ]}
    ctaHeading="PRICE YOUR PATCHES"
    ctaText="Enter your size and quantity to see an estimate. We'll confirm the final price within one business day."
    quotePath="/quote?product=patches"
  />
);

export default WholesalePatches;
