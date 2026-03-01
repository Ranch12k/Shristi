import React, { useState, useRef } from 'react';

const MusicPlayer = ({ songUrl, songTitle, artist }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div style={playerStyle}>
      <audio ref={audioRef} src={songUrl} />
      
      <div className="song-info">
        <h4>{songTitle}</h4>
        <p>{artist}</p>
      </div>

      <div className="controls">
        <button onClick={togglePlay} style={buttonStyle}>
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>
      </div>
    </div>
  );
};

// Simple Styles
const playerStyle = {
  background: '#1a1a1a',
  color: '#fff',
  padding: '20px',
  borderRadius: '15px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '300px',
  border: '1px solid #ff8c00' // Shristi orange
};

const buttonStyle = {
  background: '#ff8c00',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold'
};

export default MusicPlayer;