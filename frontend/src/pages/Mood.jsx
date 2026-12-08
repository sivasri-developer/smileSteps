import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./../styles/Mood.css";
import { saveMood } from "../services/moodService";
const moodScreenMessages = {
  happy: "😊 You are happy! Wonderful!",
  okay: "🙂 You are okay. That's alright!",
  sad: "💙 It's okay to feel sad. We are here with you.",
  angry: "🌈 It's okay to feel angry. Let's breathe slowly.",
  tired: "😴 It's okay to rest. Let's go slowly.",
};
function Mood() {
  const navigate = useNavigate();

  const [selectedMood, setSelectedMood] = useState("");

  const moods = [
    { emoji: "😊", name: "Happy" },
    { emoji: "🙂", name: "Okay" },
    { emoji: "😔", name: "Sad" },
    { emoji: "😡", name: "Angry" },
    { emoji: "😴", name: "Tired" },
  ];

  const handleMood = async (mood) => {

  setSelectedMood(mood.name);

  const child = JSON.parse(
    localStorage.getItem("selectedChild")
  );

  if (child) {
    try {
      await saveMood({
        child: child._id,
        mood: mood.name,
      });
    } catch (error) {
      console.log(error);
    }
  }

  const moodMessages = {
    happy: "You are feeling happy. That is wonderful! Let's continue.",
    okay: "You are feeling okay. That is alright. Let's continue.",
    sad: "You are feeling sad. It is okay to feel sad. Let's take a deep breath, and continue together.",
    angry: "You are feeling angry. It is okay. Let's take a slow deep breath, and continue together.",
    tired: "You are feeling tired. It is okay to rest. Let's go slowly, and continue together.",
  };

  const message =
    moodMessages[mood.name.toLowerCase()] ||
    `You are feeling ${mood.name}. We are here with you. Let's continue together.`;

  const speech = new SpeechSynthesisUtterance(message);

  // normal voice first
  speech.rate = 0.9;
  speech.pitch = 1.1;
  speech.volume = 1;

  // softer voice for difficult moods (this overrides the normal voice)
  const calmMoods = ["sad", "angry", "tired"];
  if (calmMoods.includes(mood.name.toLowerCase())) {
    speech.rate = 0.8;
    speech.pitch = 0.9;
  }

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
};

  return (
    <div className="mood-page">
      <h1>😊 How are you feeling today?</h1>

      <p>Choose the emoji that matches your feeling.</p>

      <div className="mood-container">
        {moods.map((mood) => (
          <button
            key={mood.name}
            className={
              selectedMood === mood.name
                ? "mood-btn selected"
                : "mood-btn"
            }
            onClick={() => handleMood(mood)}
          >
            <span className="emoji">{mood.emoji}</span>
            <br />
            {mood.name}
          </button>
        ))}
      </div>
      

     {selectedMood && (
  <>
    <h2>
      {moodScreenMessages[selectedMood.toLowerCase()] ||
        "We are here with you."}
    </h2>

    <button
      className="continue-btn"
      onClick={() => navigate("/activity")}
    >
      Continue ➜
    </button>
  </>
)}
    </div>
  );
}

export default Mood;