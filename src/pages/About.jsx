import AboutHero from "../components/about/AboutHero";
import AboutIntro from "../components/about/AboutIntro";
import AboutTeam from "../components/about/AboutTeam";
import AboutValues from "../components/about/AboutValues";
import "../styles/about.css";

// About Us page. To add a section later (Mission, Vision, History):
// create its component in components/about/ and add one line below.
export default function About() {
  return (
    <div className="page-enter">
      <AboutHero />
      <AboutIntro />
      <AboutTeam />
      <AboutValues />
    </div>
  );
}