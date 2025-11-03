import React, { useEffect, useState } from "react";
import AbleAid from "./components/AbleAid.jsx";
import "./components/AbleAid.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500); // 2.5s splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {showSplash ? (
        <div className="splash-screen">
          <div className="splash-content">
            <img
              src="https://cdn-icons-png.flaticon.com/512/427/427735.png"
              alt="Accessibility Logo"
              className="splash-icon"
            />
            <h1 className="splash-title">AbleAid+</h1>
            <p className="splash-tagline">Empowering Everyone to Access the Web</p>
          </div>
        </div>
      ) : (
        <AbleAid />
      )}
    </div>
  );
}

export default App;
