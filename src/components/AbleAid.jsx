import React, { useState, useEffect, useRef } from "react";
import { Button, Slider, IconButton, Tooltip } from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import UploadIcon from "@mui/icons-material/Upload";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import "./AbleAid.css";

export default function AbleAid() {
  const [isDark, setIsDark] = useState(false);
  const [volume, setVolume] = useState(1);
  const [fontSize, setFontSize] = useState(16);
  const [message, setMessage] = useState("");
  const [assistantVisible, setAssistantVisible] = useState(false);

  const fileRef = useRef();
  const textRef = useRef();

  // 🗣 Speech
  const speak = (text) => {
    if ("speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.volume = volume;
      utter.rate = 1;
      utter.pitch = 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    }
  };

  // 🎙 Speech to Text
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      textRef.current.value += transcript + " ";
      setMessage("Speech added successfully!");
    };
  };

  // 💬 Assistant greeting
  useEffect(() => {
    const intro =
      "Hello! I’m your accessibility assistant. I can help you read, listen, or adjust your view.";
    setTimeout(() => setMessage(intro), 1000);
  }, []);

  // 🌙 Theme toggle
  useEffect(() => {
    document.body.className = isDark ? "dark-mode" : "light-mode";
  }, [isDark]);

  // 📤 File Upload
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMessage(`File uploaded: ${file.name}`);
      speak("File uploaded successfully");
    }
  };

  return (
    <div className="ableaid-container">
      {/* Header */}
      <header className="header">
        <h1>AbleAid+ — Empowering Accessibility</h1>
        <div className="top-controls">
          <Tooltip title="Toggle Theme">
            <IconButton onClick={() => setIsDark(!isDark)} color="inherit">
              {isDark ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </div>
      </header>

      {/* Main Glass UI */}
      <main className="glass-card">
        <textarea
          ref={textRef}
          className="text-input"
          style={{ fontSize: `${fontSize}px` }}
          placeholder="Type, paste, or dictate text here..."
        ></textarea>

        <div className="button-row">
          <Button
            variant="contained"
            color="primary"
            startIcon={<VolumeUpIcon />}
            onClick={() => speak(textRef.current.value)}
          >
            Read Text
          </Button>

          <Button
            variant="outlined"
            color="secondary"
            startIcon={<MicIcon />}
            onClick={startListening}
          >
            Speak to Type
          </Button>

          <Button
            variant="outlined"
            color="success"
            startIcon={<UploadIcon />}
            onClick={() => fileRef.current.click()}
          >
            Upload File
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.pdf,.docx"
            style={{ display: "none" }}
            onChange={handleUpload}
          />
        </div>

        {/* Controls */}
        <div className="sliders">
          <div className="slider-item">
            <p>🔊 Volume</p>
            <Slider
              min={0}
              max={1}
              step={0.1}
              value={volume}
              onChange={(e, val) => setVolume(val)}
              valueLabelDisplay="auto"
            />
          </div>

          <div className="slider-item">
            <p>🔠 Font Size</p>
            <Slider
              min={12}
              max={28}
              value={fontSize}
              onChange={(e, val) => setFontSize(val)}
              valueLabelDisplay="auto"
            />
          </div>
        </div>

        {message && <p className="message-box">{message}</p>}
      </main>

      {/* Floating Assistant Button */}
      <div className="floating-btn">
        {assistantVisible && (
          <div className="assistant-panel">
            <h3>Accessibility Assistant</h3>
            <p>{message}</p>
            <Button
              startIcon={<HelpOutlineIcon />}
              onClick={() =>
                speak(
                  "Click Read Text to listen, Speak to Type to dictate, or use sliders to adjust settings."
                )
              }
              variant="contained"
              color="info"
            >
              Guide Me
            </Button>
          </div>
        )}

        <Tooltip title="Need Help?">
          <IconButton
            onClick={() => setAssistantVisible(!assistantVisible)}
            color="primary"
            size="large"
            className="fab"
          >
            {assistantVisible ? "❌" : "💬"}
          </IconButton>
        </Tooltip>
      </div>

      <footer>
        <p>
          Built with ❤️ by <b>Garima Verma</b> | Promoting Digital Inclusion 🌍
        </p>
      </footer>
    </div>
  );
}
