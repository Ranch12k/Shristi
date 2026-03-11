import React from "react";
import shristi from "../assets/artist/shristi/shristi.jpg";

function TrendingSongs({ onSelectSong }) {

  const songs = [
    {
      id: 1,
      title: "With You",
      artist: "The Shristi",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      id: 2,
      title: "Shape of You",
      artist: "Ed Sheeran",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
    {
      id: 3,
      title: "Levitating",
      artist: "Dua Lipa",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    },
    {
      id: 4,
      title: "Peaches",
      artist: "Justin Bieber",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    },
    {
      id: 5,
      title: "As It Was",
      artist: "Harry Styles",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    },
    {
      id: 6,
      title: "As It Was",
      artist: "Harry Styles",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    },
    {
      id: 7,
      title: "As It Was",
      artist: "Harry Styles",
      image: shristi,
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    },
    {
      id: 8,
      title: "As It Was",
      artist: "Harry Styles",
      image:
        "https://i.scdn.co/image/ab67616d0000b273f1c8d6c8c2e5c210f8e6e9d7f",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "280px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Heading */}
      <h2 style={{ color: "white", marginBottom: "10px", fontSize: "18px" }}>
        🔥 Trending Songs
      </h2>

      {/* Scroll Area */}
      <div
        className="songs-scroll"
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "20px",
          paddingBottom: "10px",
          scrollBehavior: "smooth",
          flex: 1,
        }}
      >
        {songs.map((song) => (
          <div
            key={song.id}
            className="song-card"
            style={{
              minWidth: "160px",
              background: "#1e1e1e",
              padding: "15px",
              borderRadius: "12px",
              color: "white",
              flexShrink: 0,
              textAlign: "center",
              transition: "0.3s",
            }}
          >
            <img
              src={song.image}
              alt={song.title}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "12px",
                objectFit: "cover",
                marginBottom: "10px",
              }}
            />

            <h4 style={{ margin: "5px 0" }}>{song.title}</h4>

            <p style={{ fontSize: "14px", color: "#aaa" }}>
              {song.artist}
            </p>

            {/* ✅ Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevents unwanted parent click
                onSelectSong && onSelectSong(song);
              }}
              style={{
                marginTop: "8px",
                padding: "6px 12px",
                border: "none",
                background: "#22c55e",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              ▶ Play
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrendingSongs;