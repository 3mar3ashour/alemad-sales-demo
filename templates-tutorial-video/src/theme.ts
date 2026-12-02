export const C = {
  bg1: "#2a160c",
  bg2: "#4a2b1a",
  gold: "#f2a93b",
  goldSoft: "#ffd48a",
  blue: "#c9a27a",
  white: "#ffffff",
  muted: "#dccbb9",
};
export const FONT = "Cairo, sans-serif";
// Phone screen geometry (screenshots are 1080x2400; we crop the top 254px browser chrome)
export const SHOT_W = 1080;
export const SHOT_CROP_TOP = 254;
export const SCREEN_H = 2400 - SHOT_CROP_TOP; // 2146
export const PHONE_W = 600;
export const K = PHONE_W / SHOT_W; // scale from screenshot px to video px
