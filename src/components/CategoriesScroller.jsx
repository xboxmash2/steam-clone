import React, { useRef } from "react";
import "../styles/CategoriesScroller.css";

const categories = [
  { id: 1, name: "Action", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg" },
  { id: 2, name: "Adventure", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/header.jpg" },
  { id: 3, name: "RPG", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
  { id: 4, name: "Shooter", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg" },
  { id: 5, name: "Strategy", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/813780/header.jpg" },
  { id: 6, name: "Indie", image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg" },
];

function CategoriesScroller() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="categories-section">
      <h2>Browse by Categories</h2>
      <div className="scroll-container">
        <button className="scroll-btn left" onClick={() => scroll("left")}>◀</button>
        <div className="categories-list" ref={scrollRef}>
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <img src={cat.image} alt={cat.name} />
              <p>{cat.name}</p>
            </div>
          ))}
        </div>
        <button className="scroll-btn right" onClick={() => scroll("right")}>▶</button>
      </div>
    </div>
  );
}

export default CategoriesScroller;
