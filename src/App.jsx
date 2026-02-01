import React, { useState, useRef, useEffect } from "react";
import radha from "./assets/Radha02.png";
import music from "./assets/jap.mp3";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function App() {
  const [count, setCount] = useState(0);
  const [isMuted, setIsMuted] = useState(false); // unmuted by default
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [showCard, setShowCard] = useState(true);
  const audioRef = useRef(null);

  const click = () => setCount(count + 1);
  const reset = () => setCount(0);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  const submitName = () => {
    if (name.trim() !== "") {
      setSubmittedName(name.trim());
      setName("");
      setShowCard(false);
      if (audioRef.current) audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked. Tap anywhere to start music.");
      });
    }
  }, []);

  return (
    <div
      className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden px-4"
      style={{
        backgroundImage: `url(${radha})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        filter: "brightness(1.1)",
      }}
    >
      {/* Overlay with reduced opacity for 30-40% image visibility */}
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm"></div>

      {/* Audio */}
      <audio ref={audioRef} src={music} loop />

      {/* Mute/Unmute Button */}
      <button
        onClick={toggleMute}
        className="absolute top-4 left-4 z-20 p-3 bg-black/70 hover:bg-black/90 text-white text-lg md:text-xl rounded-full shadow-lg transition"
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      {/* Name Pop-up Card */}
      {showCard && (
        <div className="absolute inset-0 flex items-center justify-center z-50 px-4">
          <div className="bg-gradient-to-br from-yellow-400/90 to-amber-500/90 p-6 md:p-8 rounded-3xl shadow-2xl text-center w-full max-w-xs md:max-w-sm animate-slideFade">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
              Enter Your Name
            </h2>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg text-black font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-amber-300 text-center"
            />
            <button
              onClick={submitName}
              className="mt-4 px-6 py-2 bg-green-400/80 hover:bg-green-500 text-black font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 w-full"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      {!showCard && (
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-3xl space-y-6 md:space-y-8">
          {submittedName && (
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-amber-200 font-semibold drop-shadow-lg animate-fadeScale">
              Welcome, {submittedName}!
            </h2>
          )}

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-amber-300 drop-shadow-[0_0_25px_rgba(255,200,50,0.9)] animate-fadeScale">
            Radha Rani
          </h1>

          {/* Marquee */}
          <div className="overflow-hidden w-full border-t-2 border-b-2 border-amber-300 py-2 md:py-3 rounded-lg shadow-lg bg-black/30">
            <p className="text-lg sm:text-xl md:text-2xl whitespace-nowrap font-semibold tracking-wider text-amber-100 opacity-90 animate-marquee">
              Radha Radha Radha Radha Radha Radha Radha Radha Radha Radha Radha
              Radha Radha Radha Radha Radha Radha Radha Radha Radha Radha Radha
              Radha Radha Radha Radha Radha Radha Radha
            </p>
          </div>

          {/* Counter */}
          <div className="flex flex-col items-center space-y-4">
            <span className="text-lg sm:text-xl md:text-2xl text-gray-200 font-medium drop-shadow-md">
              {submittedName && `Hello, ${submittedName}! `} Count Radha Name: {count}
            </span>
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
              <button
                onClick={click}
                className="px-6 py-2 bg-amber-400/80 hover:bg-amber-500 text-black font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Count
              </button>
              <button
                onClick={reset}
                className="px-6 py-2 bg-purple-400/80 hover:bg-purple-500 text-black font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Reset
              </button>
            </div>

            {count === 108 && (
              <div className="mt-2 md:mt-4 text-xl sm:text-2xl md:text-3xl text-amber-300 font-bold drop-shadow-lg animate-fadeScale">
                🎉 Congratulations! Radha Radha! 🎉
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="absolute bottom-8 flex flex-col items-center space-y-4 opacity-60 hover:opacity-100 transition-opacity duration-500">
        <div className="flex space-x-6">
          <a href="https://www.linkedin.com/in/nilesh-swain/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-400 transition-transform hover:scale-125">
            <FaLinkedin size={22} />
          </a>
          <a href="https://github.com/Nilesh-swain" target="_blank" rel="noopener noreferrer" className="text-white hover:text-amber-400 transition-transform hover:scale-125">
            <FaGithub size={22} />
          </a>
        </div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
          Created with devotion by <span className="text-white">Nilesh Swain</span>
        </p>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes fadeScale {
          0% { opacity: 0; transform: scale(0.85); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes slideFade {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-marquee { animation: marquee 60s linear infinite; }
        .animate-fadeScale { animation: fadeScale 1.5s ease forwards; }
        .animate-slideFade { animation: slideFade 0.8s ease forwards; }
      `}</style>
    </div>
  );
}

export default App;
