export const Occasion = {
  Birthday: "Birthday",
  NewYear: "New Year",
} as const;

export type OccasionType = (typeof Occasion)[keyof typeof Occasion];

export const Tone = {
  official: "Official",
  friendly: "Friendly",
  humorous: "Humorous",
  romantic: "Romantic",
  touching: "Touching",
  adult: "18+",
} as const;

export type ToneType = (typeof Tone)[keyof typeof Tone];

export type LanguageType = "Русский" | "Белорусский" | "English" | "Deutsch" | "Français" | "Español";

export const LANGUAGES: LanguageType[] = ["Русский", "Белорусский", "English", "Deutsch", "Français", "Español"];
