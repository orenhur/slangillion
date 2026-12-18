"use client";
import Image from "next/image";
import { getCharacter, type CharacterId } from "@/lib/characters";
import CharacterArt from "./CharacterArt";
import CharacterPicker from "./CharacterPicker";
import Arrow from "./Arrow";
export default function Welcome({
  selected,
  onSelect,
  onPlay,
  status,
  number,
  archived = false,
}: {
  selected: CharacterId;
  onSelect: (id: CharacterId) => void;
  onPlay: () => void;
  status: "new" | "resume" | "complete";
  number: string;
  archived?: boolean;
}) {
  const c = getCharacter(selected);
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome-brand">
        <svg className="brand-crown" viewBox="0 0 64 40" aria-hidden="true">
          <path
            d="M6 8l12 10L31 3l12 15L58 7l-6 27H12Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
        <h1 id="welcome-title">SLANGILLION</h1>
        <p>How deep is your slang?</p>
        <div className="welcome-start">
          <button className="primary welcome-play" onClick={onPlay}>
            {status === "complete"
              ? "VIEW RESULTS"
              : status === "resume"
                ? "RESUME DAILY"
                : archived
                  ? "PLAY ARCHIVED PUZZLE"
                  : "PLAY DAILY"}
            <Arrow down />
          </button>
          <p className="welcome-rules">
            Give one slang answer per prompt. Rarer answers earn more points.
          </p>
          <p className="welcome-rules">
            7 rounds · 25 seconds per round · 700 possible points
          </p>
        </div>
      </div>
      <div className="welcome-content">
        <div className="welcome-scene">
          <Image
            className="lift-background"
            src="/art/lift.webp"
            alt=""
            fill
            unoptimized
            preload
            sizes="(max-width: 700px) 100vw, 55vw"
          />
          <div className="lift-light" aria-hidden="true" />
          <div className="preview-sprite" key={selected}>
            <CharacterArt id={selected} preload />
          </div>
          <div className="scene-caption">
            <span>STREET LEVEL</span>
            <span>YOUR DESCENT STARTS HERE ↓</span>
          </div>
        </div>
        <div className="welcome-selection">
          <div className="welcome-eyebrow">
            {archived ? "ARCHIVE PUZZLE" : "DAILY DROP"} #{number}
          </div>
          <h2>
            CHOOSE YOUR
            <br className="desktop-break" /> CHARACTER
          </h2>
          <div
            className="selected-character"
            aria-live="polite"
            aria-atomic="true"
          >
            <strong data-testid="selected-character-name">{c.name}</strong>
            <span>✓ SELECTED</span>
          </div>
          <p className="character-description">{c.description}</p>
          <CharacterPicker selected={selected} onSelect={onSelect} />
        </div>
      </div>
    </section>
  );
}
