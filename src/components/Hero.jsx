import "../styles/hero.css";

export default function Hero({ image, label, title, text, size = "md", children }) {
  return (
    <section className={`hero hero--${size}`}>
      {image && <div className="hero__image" style={{ backgroundImage: `url(${image})` }} />}
      <div className="hero__gradient" />
      <div className="hero__shapes">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div className="container hero__content">
        {label && <p className="hero__label">{label}</p>}
        <h1>{title}</h1>
        {text && <p className="hero__text">{text}</p>}
        {children && <div className="hero__actions">{children}</div>}
      </div>
    </section>
  );
}