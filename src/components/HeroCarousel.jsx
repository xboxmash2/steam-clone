import React from "react";
import "../styles/HeroCarousel.css";

function HeroCarousel() {
  return (
    <div className="hero-carousel">
      <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg" alt="Elden Ring" />
      <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg" alt="Cyberpunk 2077" />
      <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg" alt="GTA V" />
    </div>
  );
}

export default HeroCarousel;
