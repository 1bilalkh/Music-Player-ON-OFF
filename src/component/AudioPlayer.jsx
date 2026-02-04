import React, { useRef, useState, useEffect } from "react";
import { songs } from "./data/Songs";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import IconButtonWithTooltip from "./Tooltip"
import * as Tooltip from "@radix-ui/react-tooltip";


const styles = {
  player: {
    width: "550px",
    margin: "0px auto",
    padding: "40px",
    border: "2px solid #000000",
    borderRadius: "80px",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    marginTop: "10px",
    gap: '10px'
  },
};



function AudioPlayer() {
    const audioRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  

  // ▶️ Play / Pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // ⏭️ Next
  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % songs.length);
  };

  // ⏮️ Previous
  const prevSong = () => {
    setCurrentSong((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  // ⏱️ Update progress
  const handleTimeUpdate = () => {
    setProgress(audioRef.current.currentTime);
  };

  // 🎯 Seek song
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setProgress(e.target.value);
  };

  // 🔁 Auto play next song
  const handleEnded = () => {
    nextSong();
  };

  // ▶️ Play when song changes
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    }
  }, [currentSong]);

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  return (
    <>
    {/* <AppTooltip /> */}
     <div style={styles.player} className="musicplayermain">
      <h2 className="font-semibold text-3xl text-start">Music Player</h2>

      <h3 className="mb-4 font-semibold text-1xl text-start">{songs[currentSong].title}</h3>
      <p className="capitalize text-1xl leading-relaxed text-start flex justify-between">
      <span>{songs[currentSong].artist}</span><span>Duration: {Math.floor(duration)} seconds</span></p>

      <audio
        ref={audioRef}
        src={songs[currentSong].src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() =>
          setDuration(audioRef.current.duration)
        }
        onEnded={handleEnded}
        
      />

      {/* Progress Bar */}
      <input
        type="range"
        min="0"
        max={duration}
        value={progress}
        onChange={handleSeek}
        className="w-full h-2 bg-black rounded-3xl appearance-none cursor-pointer"
        style={{ width: "100%" }}
      />
  
      {/* Controls */}
      <div style={styles.controls}>
        <IconButtonWithTooltip
          label="Previous song"
          onClick={prevSong}
        >
          <SkipBack size={20} />
        </IconButtonWithTooltip>
        <button onClick={togglePlay}>
          {isPlaying ?       <IconButtonWithTooltip
        label={isPlaying ? "Pause" : "Play"}
        onClick={togglePlay}
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </IconButtonWithTooltip> : <IconButtonWithTooltip
  label="Play"
>
  <Play size={20} />
</IconButtonWithTooltip>}
        </button>
          <IconButtonWithTooltip
  label="Next song"
  onClick={nextSong}
>
  <SkipForward size={20} />
</IconButtonWithTooltip>
      </div>

      {/* Playlist */}
      <ol className="text-start pt-1 list-decimal px-4">
        {songs.map((song, index) => (
          <li
            key={index}
            style={{
              cursor: "pointer",
              color: index === currentSong ? "blue" : "black",
            }}
            onClick={() => {
              setCurrentSong(index);
              setIsPlaying(true);
            }}
          >
            {song.title}
          </li>
        ))}
      </ol>
    </div>
    </>
  )
}

export default AudioPlayer