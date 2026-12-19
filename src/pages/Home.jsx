import HomeHero from "../components/home/HomeHero";
import HomeAbout from "../components/home/HomeAbout";
import HomeToday from "../components/home/HomeToday";
import HomeValues from "../components/home/HomeValues";
import HomeFuture from "../components/home/HomeFuture";
import HomeClosing from "../components/home/HomeClosing";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="page-enter home">
      <HomeHero />
      <HomeAbout />
      <HomeToday />
      <HomeValues />
      <HomeFuture />
      <HomeClosing />
    </div>
  );
}