import React from "react";
import shristi from "../assets/artist/shristi/shristi.jpg";
function ArtistSection() {
  const artists = [
    {
      id: 1,
      name: "Arijit Singh",
      image:
        shristi,
    },
    {
      id: 2,
      name: "Shreya Ghoshal",
      image:
        shristi,
    },
    {
      id: 3,
      name: "Diljit Dosanjh",
      image:
        shristi,
    },
    {
      id: 4,
      name: "Neha Kakkar",
      image:
        shristi,
    },
    {
      id: 5,
      name: "Badshah",
      image:
        shristi,
    },
    {
      id: 6,
      name: "Badshah",
      image:
        shristi,
    },
    {
      id: 7,
      name: "Badshah",
      image:
        shristi,
    },
  ];

  return (
    <div style={{ padding: "0", height: "280px", display:"flex", flexDirection:"column", overflowY:"hidden" }}>
      <h2 style={{ marginBottom: "10px", margin:"0 0 10px 0", fontSize:"18px", color:"white" }}>🎤 Popular Artists</h2>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          overflowY: "hidden",
          gap: "25px",
          paddingBottom: "10px",
          width: "100%",
          flex:1
        }}
        className="artist-scroll"
      >
        {artists.map((artist) => (
          <div
            key={artist.id}
            style={{
              minWidth: "150px",
              textAlign: "center",
              color: "white",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <img
              src={artist.image}
              alt={artist.name}
              style={{
                width: "140px",
                height: "140px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "10px",
                transition: "0.3s",
              }}
            />
            <h4 style={{ margin: 0 }}>{artist.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtistSection;