import { useState } from "react";
import FaceExpressionDetector from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs/MoodSongs";
function App() {
  const [Songs, setSongs] = useState([]);
  return (
    <div className="main-container">
      <FaceExpressionDetector setSongs={setSongs} />
      <MoodSongs Songs={Songs} />
    </div>
  );
}

export default App;
