import ContactHero from "../components/contact/ContactHero";
import ContactCards from "../components/contact/ContactCards";
import "../styles/contact.css";

export default function Contact() {
  return (
    <div className="page-enter ct">
      <ContactHero />
      <ContactCards />
    </div>
  );
}