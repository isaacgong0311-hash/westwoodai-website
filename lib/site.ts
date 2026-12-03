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
} as const;

// The interest form's full Google Forms address (what forms.gle/m1a5... redirects
// to), with Google's own `embedded=true` flag so it can sit inside /join.
export const INTEREST_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLScVownpznHQZP9kS-z0X2KWWf4wYDh0z3I3H0fJQSi47thYFA/viewform?embedded=true";

// The invite code behind tinyurl.com/aicord. Discord's public invite endpoint
// returns the server's member and online counts for it, no login needed.
export const DISCORD_INVITE = "zDWTaUjtFm";
