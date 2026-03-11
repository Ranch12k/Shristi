import TrendingSongs from "../components/TrendingSongs";
import ArtistSection from "../components/ArtistSection";

function Dashboard() {
 
  const handleSelectSong = (song) => {
    console.log("Song selected:", song);
  };

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    minWidth: "220px",
    flex: "1",
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>
      

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          background: "#f1f5f9",
          // padding: "30px",
          transition: "0.3s",
        }}
      >

        <div
          style={{
            // display: "flex",
            // gap: "20px",
            // marginTop: "30px",
            // flexWrap: "wrap",
            background: "black",
          }}
        >
          <TrendingSongs onSelectSong={handleSelectSong} />
          <ArtistSection />
          <div style={cardStyle}>
            <h3>Total Users</h3>
            <p style={{ fontSize: "22px", fontWeight: "bold" }}>120</p>
          </div>

          <div style={cardStyle}>
            <h3>Total Orders</h3>
            <p style={{ fontSize: "22px", fontWeight: "bold" }}>45</p>
          </div>

          <div style={cardStyle}>
            <h3>Total Revenue</h3>
            <p style={{ fontSize: "22px", fontWeight: "bold" }}>₹25,000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;