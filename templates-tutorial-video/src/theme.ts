export const C = {
  bg1: "#0b1220",
  bg2: "#141d33",
  gold: "#f2a93b",
  goldSoft: "#ffd48a",
  blue: "#7d9cc7",
  white: "#ffffff",
  muted: "#aab4c8",
};
export const FONT = "Cairo, sans-serif";
// Phone screen geometry (screenshots are 1080x2400; we crop the top 254px browser chrome)
export const SHOT_W = 1080;
export const SHOT_CROP_TOP = 254;
export const SCREEN_H = 2400 - SHOT_CROP_TOP; // 2146
export const PHONE_W = 600;
export const K = PHONE_W / SHOT_W; // scale from screenshot px to video px
