import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import "./f-ex.scss";
import axios from "axios";
const FaceExpressionDetector = ({ setSongs }) => {
  const videoRef = useRef();
  const [expression, setExpression] = useState("");

  // Load models
  const loadModels = async () => {
    const MODEL_URL = "/models";

    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
  };

  // Start webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => (videoRef.current.srcObject = stream))
      .catch((err) => console.error("Camera error:", err));
  };

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  // Detect Expression
  // useEffect(() => {

  // }, [expression]);

  const detectMood = async () => {
    const detections = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (detections && detections.expressions) {
      const highestExp = Object.keys(detections.expressions).reduce((a, b) =>
        detections.expressions[a] > detections.expressions[b] ? a : b
      );

      setExpression(highestExp);

      axios
        .get(`http://localhost:3200/songs?mood=${highestExp}`)
        .then((res) => {
          setSongs(res.data.resultSongs);
        });
    }
  };

  return (
    <div className="upper-container">
      <div className="video-container">
        <video ref={videoRef} autoPlay muted className="user-feed-video" />
        <button onClick={detectMood}>Detect Mood</button>
      </div>

      <h2>Detected Expression: {expression}</h2>
    </div>
  );
};

export default FaceExpressionDetector;
