import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/artist/css/MusicPlayer.css";

function MusicPlayer({ song, setSelectedSong }) {

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();

  // ✅ when no song selected
  if (!song) {
    return (
      <div className="player-container">
        <div className="player-card">
          <p style={{ color: "#aaa" }}>Select a song to play</p>
        </div>
      </div>
    );
  }

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // ✅ BACK + DESELECT SONG
  const goHome = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    setIsPlaying(false);
    setSelectedSong(null); // deselect song
    navigate("/"); // go home
  };

  return (
    <div className="player-container">
       {/* ✅ Back Button */}
        <button
          onClick={goHome}
          className="goBack"
        >
          ⬅ Back
        </button>
      <div className="player-card">
        <div className="card-top">
            <img src={song.image} alt="song" className="player-image" />

            <div className="song-info">
              <h2>{song.title}</h2>
              <p>{song.artist}</p>
              <button className="play-btn" onClick={togglePlay}>
                {isPlaying ? "⏸ Pause" : "▶ Play"}
              </button>
              <audio ref={audioRef} src={song.audio} />
            </div>
        </div>
          <div className="card-bottom">
            <p style={{ fontSize: "12px", color: "#aaa" }}>
              Now Playing: {song.title} by {song.artist}
            </p>
          </div>
      </div>

    </div>
  );
}

export default MusicPlayer;