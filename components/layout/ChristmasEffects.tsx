"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Pause, Play, Snowflake } from "lucide-react";

const preferenceKey = "detalabs-christmas-paused";
const flakes = Array.from({ length: 24 }, (_, index) => ({
  left: `${(index * 37 + 5) % 100}%`,
  size: `${2 + (index % 4)}px`,
  duration: `${14 + (index % 9)}s`,
  delay: `${-(index * 3.7)}s`,
  drift: `${index % 2 ? 36 : -36}px`,
}));

export default function ChristmasEffects() {
  const [december, setDecember] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    function checkSeason() {
      setDecember(
        new Intl.DateTimeFormat("en-US", {
          month: "numeric",
          timeZone: "Asia/Colombo",
        }).format(new Date()) === "12",
      );
    }
    checkSeason();
    const timer = window.setInterval(checkSeason, 60 * 60 * 1000);
    document.addEventListener("visibilitychange", checkSeason);
    try {
      setPaused(localStorage.getItem(preferenceKey) === "true");
    } catch {
      // Decorations still work when browser storage is unavailable.
    }
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", checkSeason);
    };
  }, []);

  if (!december) return null;

  function toggleEffects() {
    const nextPaused = !paused;
    setPaused(nextPaused);
    try {
      localStorage.setItem(preferenceKey, String(nextPaused));
    } catch {
      // Keep the preference for this visit even if it cannot be saved.
    }
  }

  return (
    <div className="christmas-effects" data-paused={paused}>
      <div className="christmas-lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ "--light-delay": `${-(index % 5)}s` } as CSSProperties} />
        ))}
      </div>
      <div className="christmas-snow" aria-hidden="true">
        {flakes.map((flake, index) => (
          <span
            key={index}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as CSSProperties}
          />
        ))}
      </div>
      <div className="christmas-greeting">
        <Snowflake size={15} aria-hidden="true" />
        <span>Season’s greetings</span>
        <button
          type="button"
          className="christmas-toggle"
          onClick={toggleEffects}
          aria-label={paused ? "Resume Christmas effects" : "Pause Christmas effects"}
          title={paused ? "Resume Christmas effects" : "Pause Christmas effects"}
        >
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
