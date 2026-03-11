import React from "react";
import { useState } from "react";
import ArtistSection from "../components/ArtistSection";
import TrendingSongs from "../components/TrendingSongs";

function Home({ setSelectedSong }) {

  const user = JSON.parse(localStorage.getItem("user"));
  const [currentSong, setCurrentSong] = useState(null);

  // when song clicked
  const handleSelectSong = (song) => {
    setCurrentSong(song);     // local preview (optional)
    setSelectedSong(song);    // send to App.js ✅
  };

  return (
    <div
      style={{
        height: "100%",
        overflowY: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
        overflowX: "hidden",
      }}
    >
      {/* ✅ pass handler */}
      <TrendingSongs onSelectSong={handleSelectSong} />

      <ArtistSection />

      {user && (
        <h2 style={{ margin: 0, color: "#e6eef8" }}>
          Welcome {user?.name}
        </h2>
      )}
    </div>
  );
}

export default Home;