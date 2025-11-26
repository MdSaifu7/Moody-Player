import { useState } from "react";
import "./MoodSongs.scss";
const MoodSongs = ({ Songs }) => {
  let [isPlaying, setIsPlaying] = useState(null);
  let handlePlayPause = (indx) => {
    if (indx == isPlaying) {
      setIsPlaying(null);
    } else {
      setIsPlaying(indx);
    }
  };
  return (
    <div className="songs-container">
      {Songs.map((song, index) => (
        <div key={index} className="song">
          <div className="song-body">
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            {isPlaying == index && (
              <audio
                src={song.url}
                style={{ display: "none" }}
                autoPlay
              ></audio>
            )}

            <button
              onClick={() => {
                handlePlayPause(index);
              }}
            >
              {isPlaying == index ? (
                <i className="ri-pause-line"></i>
              ) : (
                <i className="ri-play-fill text-white"></i>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodSongs;
