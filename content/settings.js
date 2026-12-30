/* ==========================================================================
   content/settings.js — WHAT THE FREE TEST'S FRAME SHOWS, AND WHO IT TALKS TO

   Safe to edit: every text between quote marks under "words", a game's title,
   and the line "test_address". To change something: edit this file on GitHub,
   press "Commit changes", wait a few minutes.

   Do not change a game's id, folder or content_file: they name the game's
   folder and the id the game sends with its result (its config.js,
   "mockGameId"). A game's minutes must match the game's own content file.
   ========================================================================== */
window.FREE_TEST_SETTINGS = {

  /* The only web addresses this frame talks to. A page on any other address
     that shows this frame gets no figures and cannot mark a game as finished. */
  outer_addresses: ["https://psgsecrets.com"],

  /* One more address, for trying things out (for example a test copy of the
     site). Write it between the quote marks, like "https://test.example.com".
     Leave it empty ("") when the free test is open to visitors. */
  test_address: "",

  /* The three games, in the order of their cards. A visitor may play them in
     any order. The page around the frame names a game by its place in this
     list (1, 2, 3), so do not change the order. */
  games: [
    { id: "rr-free",  folder: "redrock", title: "Redrock",  minutes: 35 },
    { id: "sw-free",  folder: "seawolf", title: "Sea Wolf", minutes: 30 },

    /* "content_file": as long as this file is not there, the frame shows the
       game as "Coming soon" and it cannot be opened. */
    { id: "sfl-free", folder: "sfl", title: "Sustainable Futures Lab", minutes: 30,
      content_file: "sfl/data/sfl-free/content.js" }
  ],

  /* Every word a visitor can read on this frame's own screen. */
  words: {
    page_title: "Free test",
    heading: "Free Solve Readiness Test",
    intro: "Three games, in any order: 35, 30 and 30 minutes. Take a break between games if you like. Do not refresh or leave this page during a game: a game you have not finished is lost.",
    game_number: "",   /* empty: no number, because any game may come first */
    minutes: "{n} minutes",
    start: "Start",
    completed: "Completed ✓",
    coming_soon: "Coming soon",
    could_not_load: "This game could not load",
    try_again: "Try again",
    leave_warning: "Leave the free test? The game you are playing is not saved."
  }
};
