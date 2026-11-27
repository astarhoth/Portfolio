import { useEffect, useRef, useState } from "react";
import pianoRun from "../../assets/piano-run.gif";
import pianoStill from "../../assets/piano-still.png";
import "./piano-garden.css";

const notes = [
  { label: "Dó", key: "A", frequency: 261.63, position: "15%" },
  { label: "Ré", key: "S", frequency: 293.66, position: "32%" },
  { label: "Mi", key: "D", frequency: 329.63, position: "50%" },
  { label: "Sol", key: "F", frequency: 392, position: "68%" },
  { label: "Lá", key: "G", frequency: 440, position: "85%" },
];

export default function PianoGarden() {
  const [position, setPosition] = useState(2);
  const [activeNote, setActiveNote] = useState(null);
  const [sound, setSound] = useState(true);
  const timer = useRef(null);
  const audio = useRef(null);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    audio.current?.close();
  }, []);

  function playNote(index) {
    setPosition(index);
    setActiveNote(index);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActiveNote(null), 520);

    if (!sound || !window.AudioContext) return;

    const context = audio.current ??= new window.AudioContext();
    if (context.state === "suspended") context.resume().catch(() => {});
    const now = context.currentTime;
    const tone = context.createOscillator();
    const volume = context.createGain();

    tone.type = "triangle";
    tone.frequency.value = notes[index].frequency;
    volume.gain.setValueAtTime(0.001, now);
    volume.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    tone.connect(volume).connect(context.destination);
    tone.start(now);
    tone.stop(now + 0.43);
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const index = notes.findIndex(({ key }) => key.toLowerCase() === event.key.toLowerCase());
    if (index === -1) return;
    event.preventDefault();
    playNote(index);
  }

  return (
    <section className="piano-garden" aria-labelledby="garden-title" onKeyDown={handleKeyDown}>
      <div className="garden-heading">
        <h2 id="garden-title"><span aria-hidden="true">♫</span> Jardim musical</h2>
        <button
          className="sound-toggle"
          type="button"
          aria-label="Som do jardim"
          aria-pressed={sound}
          onClick={() => setSound(!sound)}
        >
          Som {sound ? "ligado" : "desligado"}
        </button>
      </div>
      <div className="garden-scene" aria-hidden="true">
        <span className="garden-cloud garden-cloud--left" />
        <span className="garden-cloud garden-cloud--right" />
        <span className="garden-star garden-star--gold">✦</span>
        <span className="garden-star garden-star--pink">✧</span>
        <span className="garden-star garden-star--little">✦</span>
        <div className="garden-hills" />
        <div className="garden-grass" />
        {notes.map(({ position: flowerPosition, key }, index) => (
          <span
            key={key}
            className="garden-flower"
            data-bloom={index === activeNote}
            style={{ "--flower-position": flowerPosition }}
          >
            ✿
          </span>
        ))}
        <div className="garden-runner" style={{ "--runner-position": notes[position].position }}>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={pianoStill} />
            <img src={activeNote === null ? pianoStill : pianoRun} alt="" width="400" height="400" />
          </picture>
          {activeNote !== null && <span key={activeNote} className="garden-note">♪</span>}
        </div>
      </div>
      <div className="garden-controls">
        <div className="piano-keys" role="group" aria-label="Teclas do piano" aria-describedby="piano-help">
          {notes.map(({ label, key }, index) => (
            <button
              key={key}
              type="button"
              className="piano-key"
              aria-label={label}
              aria-keyshortcuts={key}
              data-active={index === activeNote}
              onClick={() => playNote(index)}
            >
              <span>{label}</span>
              <kbd aria-hidden="true">{key}</kbd>
            </button>
          ))}
        </div>
        <p id="piano-help">Toque nas teclas ou use A, S, D, F e G com o piano em foco.</p>
      </div>
    </section>
  );
}
