import React from "react";
import Sidebar from "../components/Sidebar";
import HeroCarousel from "../components/HeroCarousel";
import GameGrid from "../components/GameGrid";
import CategoriesScroller from "../components/CategoriesScroller";
import games from "../data/games";

function Home() {
  return (
    <div className="home">
      <Sidebar />
      <div className="main-content">
        <HeroCarousel />
        <h2>Featured & Recommended</h2>
        <GameGrid games={games} />
        <CategoriesScroller />  
      </div>
    </div>
  );
}

export default Home;
