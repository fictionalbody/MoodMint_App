export type CareTipCategoryItem = { score: number; messages: Array<string> };
type CareTipCategory = Record<string, CareTipCategoryItem>;

const feelings: CareTipCategory = {
  "Muscle pain": {
    score: 0.5,
    messages: [
      "Gently stretch for 1 min — eases tightness and boosts flow.",
      "Massage the sore area — even light touch helps relax fibers.",
      "Apply warmth — heat calms muscle tension and soothes pain.",
    ],
  },
  Shivering: {
    score: 1.5,
    messages: [
      "Warm up — layer clothing or hold a mug for heat.",
      "Do jumping jacks for 30s — movement generates heat fast.",
      "Wrap in a blanket — co-regulation with warmth soothes nerves.",
    ],
  },
  Weakness: {
    score: 2.5,
    messages: [
      "Sit and breathe deeply — restores blood flow to muscles.",
      "Drink water — dehydration often mimics weakness.",
      "Stretch fingers and toes — small moves reactivate body signals.",
    ],
  },
  "Racing heartbeat": {
    score: 3.5,
    messages: [
      "Try box breathing 4x4 — regulates your pulse.",
      "Place palm on chest — gentle pressure activates calm response.",
      "Name what triggered it — awareness reduces heart reactivity.",
    ],
  },
  "Clenched jaw": {
    score: 4.5,
    messages: [
      "Unclench your jaw now — release tension gently.",
      "Yawn or massage your jawline — this resets your stress hold.",
      "Chew gum or hum — it naturally loosens jaw tension.",
    ],
  },
  "Lump in throat": {
    score: 5.5,
    messages: [
      "Swallow slowly and breathe — this eases vagal pressure.",
      "Talk to someone — connection releases throat tension.",
      "Sing softly — vocalization opens and relaxes the throat.",
    ],
  },
  "Flushed face": {
    score: 6.5,
    messages: [
      "Splash cool water — it lowers skin temp and tension.",
      "Step away from heat or conflict — reduce input.",
      "Inhale through nose, exhale through mouth — this cools nerves.",
    ],
  },
  "Tense shoulders": {
    score: 7.5,
    messages: [
      "Roll your shoulders back 5 times — reset posture stress.",
      "Drop and shake your arms — relieve upper body hold.",
      "Stand tall and exhale — posture shifts reduce cortisol.",
    ],
  },
  Sleepiness: {
    score: 8.5,
    messages: [
      "Splash face or stretch arms — perks up alertness.",
      "Stand for 2 mins — postural change reboots focus.",
      "Play upbeat music — rhythm activates brainwaves.",
    ],
  },
  "Butterflies in stomach": {
    score: 9.5,
    messages: [
      "Breathe deep into your belly — calm nervous flutter.",
      "Name the feeling — is it fear or excitement?",
      "Walk for 2 mins — movement calms gut-brain loop.",
    ],
  },
  "Deep breathing": {
    score: 10.5,
    messages: [
      "You’re regulating — keep it steady for 30s more.",
      "Notice your inhale — presence starts with breath.",
      "Anchor your calm with your hands on your ribs.",
    ],
  },
  "Warm hands": {
    score: 11.5,
    messages: [
      "You're grounded — hold onto that warmth inside.",
      "Notice your palms — warmth = calm nervous system.",
      "Rub hands together — savor the connection.",
    ],
  },
  Smile: {
    score: 12.5,
    messages: [
      "Smile noted — let’s find what sparked it again.",
      "Save your smile — joy deserves attention.",
      "Tell someone about your spark — it strengthens it.",
    ],
  },
  "Lightness in body": {
    score: 13.5,
    messages: [
      "Enjoy your lightness in body — take one mindful breath.",
      "Move freely — your body’s thanking you.",
      "Anchor your lightness with a short happy note.",
    ],
  },
  "Warmth in chest": {
    score: 14.5,
    messages: [
      "Notice that warmth — it’s often a sign of connection or safety.",
      "Place a hand on your chest — reinforce the calm and care within.",
      "Stay with this feeling — savor it, and let it expand gently.",
    ],
  },
};
const emotions: CareTipCategory = {
  "Very self-critical": {
    score: 1.0,
    messages: [
      "Write 3 kind things about yourself — self-compassion lowers shame.",
      "Imagine a friend said your thought — how would you respond?",
      "Challenge your inner critic by listing one small win today.",
    ],
  },
  Depressed: {
    score: 2.0,
    messages: [
      "Go outside for 5 mins — light and movement lift mood chemicals.",
      "Name one thing you’ll do today — even small plans help structure.",
      "Splash cold water on your face — it activates your vagus nerve.",
    ],
  },
  "Feeling guilty": {
    score: 3.0,
    messages: [
      "Write what you’d forgive someone else for — then apply it to you.",
      "Remind yourself mistakes don’t define you — self-kindness heals.",
      "Say aloud 'I am learning' — reframing guilt builds resilience.",
    ],
  },
  "Obsessive thoughts": {
    score: 4.0,
    messages: [
      "Label the thought and move — 30s walk interrupts the loop.",
      "Name 5 things you see, 4 feel, 3 hear, 2 smell, 1 taste — it calms racing thoughts.",
      "Name the fear, then breathe — this weakens its grip on you.",
    ],
  },
  Sad: {
    score: 5.0,
    messages: [
      "Play a song that fits your mood — naming it brings release.",
      "Let yourself cry — it calms stress systems and soothes pain.",
      "Write what you’re grieving — naming loss helps healing.",
    ],
  },
  Anxious: {
    score: 6.0,
    messages: [
      "Do box breathing 4x4 — slows heart rate and eases panic.",
      "Hold an ice cube for 30s — sensory reset lowers anxiety.",
      "Tense and relax fists — grounding via muscle control helps.",
    ],
  },
  "Mood swings": {
    score: 7.0,
    messages: [
      "Track changes hourly — patterns reduce chaos.",
      "Name your emotion out loud — labeling gives clarity.",
      "Place a hand on your chest — this touch soothes nervous system.",
    ],
  },
  Irritated: {
    score: 8.0,
    messages: [
      "Step away for 60s — distance diffuses reactivity.",
      "Exhale longer than inhale — this calms the stress response.",
      "Drop your shoulders — tension feeds irritation.",
    ],
  },
  Confused: {
    score: 9.0,
    messages: [
      "Write your thoughts for 1 min — clarity comes in the process.",
      "Ask: 'What do I need now?' — tuning in creates direction.",
      "Try a yes/no list — externalizing helps decision fatigue.",
    ],
  },
  Apathetic: {
    score: 10.0,
    messages: [
      "Choose one 2-min task — action restores momentum.",
      "Name one small thing that used to bring joy — try it today.",
      "Drink water and move for 30s — physical cues reawaken drive.",
    ],
  },
  "Low energy": {
    score: 11.0,
    messages: [
      "Stand and stretch arms — boosts alertness via blood flow.",
      "Take 10 deep breaths — oxygen fuels your brain.",
      "Walk around your room — gentle movement raises energy.",
    ],
  },
  Frisky: {
    score: 12.0,
    messages: [
      "Channel your spark — try dancing or flirting in small ways.",
      "Let yourself enjoy pleasure — it’s a valid need.",
      "Notice how your body feels — mind-body links matter.",
    ],
  },
  Energetic: {
    score: 13.0,
    messages: [
      "Use your energy burst — check off a small task now.",
      "Ride your energy with music or movement.",
      "Note what led to your energetic state — it’s worth repeating.",
    ],
  },
  Happy: {
    score: 14.0,
    messages: [
      "Capture this moment — take a photo or journal it.",
      "Tell someone why you feel good — sharing strengthens joy.",
      "Anchor your happy mood with a playlist or memory.",
    ],
  },
  Calm: {
    score: 15.0,
    messages: [
      "Take 3 slow breaths and savor this peace.",
      "Notice your surroundings — calm connects through presence.",
      "Label your calm — naming it builds emotional memory.",
    ],
  },
};
const moods: CareTipCategory = {
  "1": {
    score: 100,
    messages: [
      "You're having a hard day — thanks for showing up.",
      "Be gentle with yourself — just noticing is a win.",
      "Write down 1 thing you managed today — it still counts.",
    ],
  },
  "2": {
    score: 100,
    messages: [
      "You're low — try naming one small thing that helps.",
      "Pause and rest — your body may be asking for it.",
      "Do one kind thing for yourself — small acts shift mood.",
    ],
  },
  "3": {
    score: 100,
    messages: [
      "It’s a neutral day — see what small joy you can add.",
      "Notice what feels okay — it helps build balance.",
      "Take a mindful break — stillness can reset your energy.",
    ],
  },
  "4": {
    score: 100,
    messages: [
      "You’re doing well — note what made today feel better.",
      "Enjoy your calm — and carry it into the next moment.",
      "Share your lightness — joy grows when shared.",
    ],
  },
  "5": {
    score: 100,
    messages: [
      "Great mood — anchor it with a song or photo.",
      "You’re thriving — keep doing what’s working.",
      "Celebrate this day — it deserves a memory.",
    ],
  },
};

export const careTips = {
  feelings,
  emotions,
  moods,
};
