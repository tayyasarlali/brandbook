










import TableOfContents from "./components/TableOfContents";
import Mockups from "./components/mockups";
import SocialMedia from "./components/socialmedia";
import Photography from "./components/photography";
import Patterns from "./components/patterns";
import Illustrations from "./components/illustrations";
import Typography from "./components/typography";
import Logo from "./components/logo";
import AboutBrand from "./components/aboutbrand";
import BrandStory from "./components/brandstory";
import BrandVoice from "./components/brandvoice";
import ColorPalette from "./components/colorpalette";
import Purpose from "./components/purpose";
import Strengths from "./components/strengths";
import Values from "./components/values";
import VisionMission from "./components/visionmission";

export default function Home() {
  return (
    <main className="font-serif">
      <TableOfContents />
      <AboutBrand />
      <BrandStory />
      <Purpose />
      <VisionMission />
      <Values />
      <Strengths />
      <BrandVoice />
      <ColorPalette />
      <Logo />
      <Typography />
      <Illustrations />
      <Patterns />
      <Photography />
      <SocialMedia />
      <Mockups />
    </main>
  );
}