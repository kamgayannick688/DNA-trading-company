import { useState } from "react";
import "../styles/framed-image.css";

export default function FramedImage({ src, alt = "", focus = "50% 50%", className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`fimg ${className}`}>
      {!failed && (
        <img
          className="fimg__img"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: focus }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}