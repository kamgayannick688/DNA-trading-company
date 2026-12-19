import { useState } from "react";
import "../../styles/hero-backdrop.css";

// ===== EASY SETTING: the photo used behind every page banner =====
const HERO_IMAGE = "/images/about/hero.jpg";

// Shows the photo with a navy overlay when it exists.
// While there is no photo, the flat shapes (children) stay visible.
export default function HeroBackdrop({ children }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`hbd${loaded ? " hbd--photo" : ""}`}>
      {!loaded && children}
      <img
        className="hbd__img"
        src={HERO_IMAGE}
        alt=""
        onLoad={() => setLoaded(true)}
        onError={(e) => { e.currentTarget.style.display = "none"; }}
      />
      <div className="hbd__overlay"></div>
    </div>
  );
}