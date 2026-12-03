// Single source of truth for the site's canonical URL.
// Update this if the club gets a custom domain (see README.md "Adding a custom domain").
export const SITE_URL = "https://westwoodai-website2.vercel.app";

// Every outside link the club uses, defined once. Discord is the
// tinyurl.com/aicord short link (the one on the slides and the old Google
// Site), so officers can change the invite without touching code.
export const LINKS = {
  interestForm: "https://forms.gle/m1a5LrzEBHhacpbg6",
  discord: "https://tinyurl.com/aicord",
  instagram: "https://www.instagram.com/warriorai/",
  github: "https://github.com/westwoodai",
  // Texas law (Education Code 33.0815) asks for a parent's consent before a
  // student takes part in a school club. Parents fill this out once.
  consentForm: "https://docs.google.com/forms/d/e/1FAIpQLSdx3DUS8EL3zvzib4dvC3s_LaDPe1AegItcsDUN4Vvt6yc8_A/viewform",
  // For people who work in AI and would like to give a talk at a meeting.
  speakerForm: "https://docs.google.com/forms/d/e/1FAIpQLSevxF80Bl-u5lyxvCC3DNaq8kCEX9ZCMtVLOpXsz19gHoZNJg/viewform",
} as const;

// The club's public Google Calendar: its ID from the calendar's settings
// ("Integrate calendar", then "Calendar ID"), which looks like
// "abc123@group.calendar.google.com". Once it's set and the calendar is
// public, the Calendar page reads its public feed, with no API key or
// Vercel setting needed. A GOOGLE_CALENDAR_ID environment variable wins
// over it. Null until the club's calendar is public (README "Events &
// meetings").
export const CLUB_CALENDAR_ID: string | null = null;

// The interest form's full Google Forms address (what forms.gle/m1a5... redirects
// to), with Google's own `embedded=true` flag so it can sit inside /join.
export const INTEREST_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLScVownpznHQZP9kS-z0X2KWWf4wYDh0z3I3H0fJQSi47thYFA/viewform?embedded=true";

// The invite code behind tinyurl.com/aicord. Discord's public invite endpoint
// returns the server's member and online counts for it, no login needed.
export const DISCORD_INVITE = "zDWTaUjtFm";
