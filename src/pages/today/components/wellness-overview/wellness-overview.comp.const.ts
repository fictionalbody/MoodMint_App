export const feelingTips: Record<string, string> = {
  "Tense shoulders":
    "Try progressive muscle relaxation: tense your shoulders for 5s, then release. Repeat 3 times while breathing deeply.",
  "Racing heartbeat":
    "Do 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s. Repeat 4 rounds to calm your pulse.",
  "Clenched jaw":
    "Open your mouth wide, hold for 5s, relax slowly. Repeat 5 times. Gently massage your jaw after.",
  "Lump in throat":
    "Do soft yawning and humming for 30s. Then breathe deeply and let your throat soften.",
  "Butterflies in stomach":
    "Place your hand on your belly, breathe in slowly, and imagine warmth spreading. Remind yourself: “It’s okay to feel nervous.”",
  "Warmth in chest":
    "Place your hand on your chest, breathe in the warmth. Let it spread. Feel the calm for a few moments.",
  "Flushed face":
    "Splash cool water on your face or place a cool cloth on your cheeks. Take slow, deep breaths to help your body settle.",
  "Deep breathing":
    "Notice your breath. Inhale deeply through your nose, exhale slowly through your mouth. Repeat for 1–2 minutes to center yourself.",
  Weakness:
    "Place your hand on your chest, close your eyes, and breathe slowly. Say “I am safe” 3 times.",
  Shivering:
    "Try grounding: place both feet flat on the floor, feel the support, breathe slowly for 2 minutes.",
  Sleepiness:
    "Try a body scan: close your eyes, move attention slowly from toes to head, breathing deeply for 2 minutes.",
  Smile: "That smile suits you! Keep it going — pass it on to someone today.",
  "Lightness in body":
    "Close your eyes and stretch like you're floating. Let your body move freely for a minute.",
  "Muscle pain":
    "Gently stretch the area, then massage it with your hand. Take a few deep breaths and notice any relief.",
  "Warm hands":
    "Rub your hands together, then place them over your heart or face. Notice the comfort and warmth spreading.",
};

export const getMoodSummary = (avg: string | number) => {
  const avgNum = typeof avg === "string" ? parseFloat(avg) : avg;
  if (isNaN(avgNum)) {
    return "—";
  }
  if (avgNum >= 4.2) {
    return "You're doing great — maybe note what helped!";
  }
  if (avgNum >= 3.0) {
    return "Holding steady — keep noticing what lifts your mood.";
  }
  return "Some days were tough — small joys can help shift it.";
};

export const emotionText = {
  positive: "Capture what made you feel this way, so you can come back to it.",
  negative:
    "This came up often — take a small kind step toward yourself today..",
};
export const getStreakText = (streak: number) => {
  if (streak >= 7) {
    return "You’re on fire! Consistency builds mental superpowers.";
  }
  if (streak >= 4) {
    return "You’re finding your rhythm — let’s keep the chain going.";
  }
  if (streak >= 0) {
    return "Every start matters — you’re doing better than you think!";
  }
  return "";
};
