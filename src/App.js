import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MusicPlayer from "./components/MusicPlayer";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const [selectedSong, setSelectedSong] = useState(null);
  const navigate = useNavigate();

  // ✅ navigate automatically when song selected
  useEffect(() => {
    if (selectedSong) {
      navigate("/music");
    }
  }, [selectedSong, navigate]);

  return (
    <div className="container-fluid">
      <Header />
      <Sidebar />

      <main className="content-wrapper" style={{ textAlign: "center" }}>
        <div className="hero">

          <Routes>
            <Route path="/" element={<Home setSelectedSong={setSelectedSong} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/music"
              element={
                <MusicPlayer
                  song={selectedSong}
                  setSelectedSong={setSelectedSong}
                />
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>

        </div>

        <Footer />
      </main>
    </div>
  );
}

export default App;