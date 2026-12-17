/* ==========================================================================
   config.js — REDROCK INSIDE THE FREE TEST

   Nothing here needs editing. The game has no login of its own, and it only
   opens inside a page on one of the addresses below (the free test's frame,
   ../index.html, or ../tools/play-alone.html). If the browser does not say
   where the game was opened from, the game opens.
   ========================================================================== */
var CONFIG = {

  requireLogin: false,
  username: "",        /* not used: no login */
  passcodeHash: "",    /* not used: no login */

  /* Which content folder the game plays: data/<version>/ */
  version: "rr7",

  /* Which game this is, in the messages it sends to the frame (../index.html).
     Must match the id in ../content/settings.js. */
  mockGameId: "rr-free",

  /* localhost and 127.0.0.1 are there so checks can run on a local computer. */
  blockDirectAccess: true,
  allowedEmbedDomains: ["cm-43.github.io", "localhost", "127.0.0.1"]
};
