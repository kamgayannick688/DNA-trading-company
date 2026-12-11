// Single source of truth for site pages.
// To add a page later: create the page component, add one entry here,
// and add its label under "nav" in fr.json and en.json.
import Home from "../pages/Home";
import About from "../pages/About";
import Activities from "../pages/Activities";
import Contact from "../pages/Contact";

export const pages = [
  { key: "home", path: "/", labelKey: "nav.home", component: Home },
  { key: "about", path: "/about", labelKey: "nav.about", component: About },
  { key: "activities", path: "/activities", labelKey: "nav.activities", component: Activities },
  { key: "contact", path: "/contact", labelKey: "nav.contact", component: Contact },
];