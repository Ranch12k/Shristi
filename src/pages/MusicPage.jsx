import React, { useState } from "react";
import TrendingSongs from "../components/TrendingSongs";
import MusicPlayer from "../components/MusicPlayer";

function MusicPage() {

  const [currentSong, setCurrentSong] = useState(null);

  return (
    <>
      <TrendingSongs onSelectSong={setCurrentSong} />
      <MusicPlayer song={currentSong} />
    </>
  );
}

export default MusicPage;