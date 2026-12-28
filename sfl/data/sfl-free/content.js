/* ==========================================================================
   SUSTAINABLE FUTURES LAB — CONTENT FILE v3 (scenario: Tarrow Wood, for the free test)
   v3, 18 Dec 2026: onboarding questions listed in a mixed order; Elena's Day 2
   request, Hana's Day 1 option a and Yusuf's Day 2 request reworded (round 5b).

   EVERYTHING THE CANDIDATE READS, AND EVERY NUMBER THAT SHAPES THE GAME,
   IS IN THIS FILE. Read EDITING-GUIDE.md before changing it.

   Quick rules for editing safely:
   · Text goes inside "double quote marks". To use a quote mark inside text,
     write \" (or use ' single quotes inside the text instead).
   · Every item in a list or group ends with a comma.
   · Lines starting with // are notes for us. The simulation ignores them.
   · \n inside text is a line break; \n\n is a blank line.
   · If you break something, the simulation will not start and will show a
     list of what to fix. Nothing broken ever reaches a customer silently.

   This is the scenario for the free test (sfl-free). Its shape follows the
   live file exactly: the same rules, scoring, benchmark, labels, help and
   stage texts, and the same difficulty. Only the story, the people, the
   Workstations and the three days are new. The story, names and sentences
   are our own.
   A worked marking example is at the bottom of this file.
   ========================================================================== */
window.SFL_CONTENT = {

  title: "Sustainable Futures Lab",   // login heading, page title, results file name

  time_limit_minutes: 30,        // same clock as the live simulation

  results_mode: "demo",          // "full" = everything explained; "demo" = percentile and scores only

  /* ---------------------------------------------------------------------
     RULES — how the game behaves. Change a value here, not the code.
     --------------------------------------------------------------------- */
  rules: {
    show_tutorial: true,             // true = the five tutorial screens come first (clock paused). VERIFIED
    time_warning_minutes: [10, 5, 4, 3, 2, 1], // a "Time remaining" note appears once at each of these minutes left. VERIFIED at 4; the list is DECIDED
    station_capacity: 2,             // most people one Workstation can hold; a Workstation may also be empty. VERIFIED
    questions_per_target_per_day: 1, // how many questions one person or Workstation answers per day. VERIFIED for people, INFERRED for Workstations

    // Questions the candidate can ask a person in Explore.
    // reveals_mood: true marks the question whose answer tells you how the person feels (used in Reflect marking).
    person_questions: [
      { id: "feeling", label: "How are you feeling about the project today?", reveals_mood: true },
      { id: "working", label: "How do you like to work with the team?" }
    ],

    // Questions the candidate can ask a Workstation in Explore.
    station_questions: [
      { id: "work",  label: "What work is planned here today?" },
      { id: "learn", label: "What have we learned here that could help today?" }
    ],

    // Reasons offered after every move in Assign. VERIFIED: four reasons plus Cancel.
    // Short labels (buttons, reasons, mood words, tabs, slot names, small headings) use the real game's wording (Master Doc D55);
    // full sentences are our own.
    // needs = what the candidate must have asked, on any day so far (Day 1 up to today), for the reason to be honest.
    //   The candidate's memory does not reset at midnight, so a question asked on an earlier day still backs a reason today.
    //   target "person"  = the person being moved; target "station" = the Workstation they are moved to.
    //   Several questions in one need = ANY one of them counts. An empty list = always honest.
    reasons: [
      { id: "preference", label: "Researcher preference",    needs: [{ target: "person",  questions: ["working", "feeling"] }] },
      { id: "teammate",   label: "Researcher assistance",    needs: [{ target: "person",  questions: ["working", "feeling"] }] },   // either question counts (2 Oct 2026): a "feeling" answer can also say who the person wants to work beside
      { id: "needs",      label: "Latest workstation needs", needs: [{ target: "station", questions: ["work", "learn"] }] },
      { id: "coverage",   label: "Workstation coverage",     needs: [] }
    ],

    ask_reason_for_unmoved: false,   // false = people left where they started are not asked for a reason. REPORTED
    show_support_outcomes: false,    // false = nothing is shown after a Support answer. REPORTED
    notes_in_reflect: true,          // true = Notes can be opened on the Reflect screen. VERIFIED
    notes_include_onboarding: false, // false = the Onboarding answers are not kept in Notes. VERIFIED (no such tab in the photos)
    can_skip_explore_points: true,   // true = the candidate may leave Explore with requests unused. DECIDED
    reflect_default: null            // null = nothing pre-selected in Reflect. SHAKY (SQ26). Or a mood id such as "mid"
  },

  /* ---------------------------------------------------------------------
     SCORING — our own marking (McKinsey publishes nothing).
     --------------------------------------------------------------------- */
  scoring: {
    onboarding: { points_by_distance: [1, 0.5, 0, 0] },   // points for a question placed 0, 1, 2, 3 places from our order
    explore:    { points_useful: 1, points_not_useful: 0 }, // per question asked; the maximum is the day's Explore points
    assign:     { placement_points: 1,                      // person on one of their good_stations
                  pair_points: 0.5,                         // person shares a Workstation with someone in their pair_with AND that Workstation is one of their good_stations (only for people who have pair_with)
                  reason_points: 0.5 },                     // an honest reason (see rules > reasons > needs). Unscored in the real game? Unknown (SQ5)
    support:    { tier_points: { recommended: 1, acceptable: 1, weak: 0 } }, // only clearly weak answers lose marks
    reflect:    { points_correct: 1,                        // you had a clue about the person and picked their true mood
                  points_idk_when_unknown: 1 }              // you had no clue about the person and picked "I don't know"
  },

  /* ---------------------------------------------------------------------
     BENCHMARK — do not change the zones or the percentiles table.
     (Copied unchanged from the live file.)
     --------------------------------------------------------------------- */
  benchmark: {
    note: "This percentile is our own estimate for this simulation, not a McKinsey figure. McKinsey does not publish how this game is scored, and parts of the game are still being confirmed, so we score how closely your choices match the approach we teach. In Support, any reasonable response earns full marks; only clearly weak ones do not. Candidates who pass typically score in the top quartile, but we recommend aiming for the 90th and above.",
    phase_weights: { onboarding: 10, explore: 15, assign: 25, support: 25, reflect: 25 },
    zones: [
      { from: 0,  label: "Below 70th" },
      { from: 70, label: "Borderline" },
      { from: 80, label: "Likely pass" },
      { from: 90, label: "Comfortable" }
    ],
    percentiles: [[0,1],[20,5],[35,12],[45,20],[55,30],[62,40],[68,50],[74,60],[79,68],[84,75],[88,80],[91,85],[94,90],[96,94],[98,97],[100,99]]
  },

  /* ---------------------------------------------------------------------
     WORDS ON BUTTONS AND SCREENS
     {name}, {station}, {day}, {n}, {minutes} are filled in automatically.
     --------------------------------------------------------------------- */
  labels: {
    // Login and start
    login_lede: "Please sign in to begin.",
    start_button: "Start",
    // Buttons that move the candidate on
    continue: "Continue",
    start: "Start",                          // Project Introduction card
    start_project: "Start Project",          // last tutorial card; starts the clock
    start_day: "Start Day {n}",              // Day Goal card
    start_explore: "Start Explore",
    start_assign: "Start Assign",
    start_support: "Start Support",
    start_reflect: "Start Reflect",
    confirm_order: "Confirm Order",
    understood: "Understood",
    confirm_assignments: "Confirm Assignments",
    complete_reflect: "Complete Reflect",
    // Progress line and left column
    progress_tutorial: "Tutorial",
    progress_onboarding: "Onboarding",
    kicker_day: "Day {n}",                   // small heading above each stage intro card
    day_goal: "Day {day} Goal",
    stage: "Stage",
    phase_onboarding: "Onboarding",
    onboarding: "Onboarding",                // results and CSV section name
    phase_explore: "Explore",
    phase_assign: "Assign",
    phase_support: "Support",
    phase_reflect: "Reflect",
    // Onboarding ranking
    slot_1: "First Question",               // slot names on the ranking screen, one per onboarding question
    slot_2: "Second Question",
    slot_3: "Third Question",
    slot_4: "Fourth Question",
    drag_hint: "Drag a question into a slot, or click a question and then a slot.",
    move_up: "Move up",
    move_down: "Move down",
    // Explore
    explore_requests: "Explore Requests",
    ask_person_greeting: "Hello! I have time for one question today. What would you like to ask?",
    ask_no_points: "You have no Explore Requests left today.",
    never_mind: "Actually, never mind.",     // closes either question card in Explore
    cancel_pill: "Cancel",                   // closes the reason card in Assign
    cancel: "Cancel",                        // the Restart popup
    continue_pill: "Continue",
    // Assign
    assign_title: "Assign {name} to the {station}?",
    assign_reason_sub: "Choose the reason for this move.",
    station_full: "That Workstation is full. Move someone off it first.",
    assign_complete_title: "Assign Complete!",
    assign_complete_body: "Every Researcher now knows where they are working today.",
    not_placed: "Not placed",
    // Support
    support_request_title: "Support Request",
    support_request_body: "{name} would like your help with their work.",
    answer_request: "Answer Request",
    make_another_selection: "Make Another Selection",
    support_outcome_title: "What happened",      // only used when rules > show_support_outcomes is true
    support_close: "Back to the map",            // only used when rules > show_support_outcomes is true
    // Reflect
    idk: "I don't know",
    // Notes and Help
    notes: "Notes",
    help: "Help",
    close: "Close",
    notes_researchers: "Researchers",
    notes_workstations: "Workstations",
    notes_project: "Project",                    // only used when rules > notes_include_onboarding is true
    conversation_history: "Conversation History",
    no_history: "No conversation history recorded yet.",
    i_asked: "I asked",
    response: "Response",
    help_instructions: "This stage",
    help_definitions: "Key terms",
    // Clock
    timer_min: "min",
    timer_up: "Time's up",
    timer_paused: "Timer paused",
    time_warning_title: "Time remaining",
    time_warning_body: "{n} minutes left to complete the project.",
    time_warning_body_one: "1 minute left to complete the project.",   // used for the 1-minute note
    // Top-right tools
    restart: "Restart",
    restart_title: "Restart the simulation?",
    restart_body: "Your answers will be lost.",
    fullscreen: "Full Screen",
    exit_fullscreen: "Exit Full Screen",
    // End and results
    finish_title: "You have completed the simulation",
    finish_button: "See Your Results",
    results_title: "Your result",
    print: "Print",
    csv: "Download CSV",
    tile_onboarding: "Onboarding",
    tile_explore: "Explore",
    tile_assign: "Assign",
    tile_support: "Support",
    tile_reflect: "Reflect",
    out_of: "out of {n}",
    late: "answered after time ran out",
    weighted_line: "Weighted score {n} / 100",
    time_left_line: "Finished with {n} min left",
    time_up_line: "Time ran out before the end; late answers are marked",
    your_answer: "Your answer",
    our_view: "Our view",
    not_answered: "Not answered",
    recommended_label: "Recommended",
    reason_flag: "you had not asked, on any day so far, what this reason relies on",
    reason_none: "no reason asked (not moved)",
    unused_points: "{n} Explore Request(s) not used",
    nothing_asked: "No questions asked",
    useful_yes: "worth asking",
    useful_no: "already clear from what was on screen",
    paired_yes: "working with {name}",
    paired_no: "should share a Workstation with {name}",
    cue_asked: "You asked {name} how they felt.",
    cue_support: "{name}'s Support request showed how they felt.",
    cue_none: "You had no information about how {name} felt today, so \"I don't know\" was the honest answer.",
    demo_note: "This is the free demo, which shows your score and percentile only. Our full simulations come with every answer explained in detail.",
    // CSV column and row names
    csv_section: "Section",
    csv_item: "Item",
    csv_your_answer: "Your answer",
    csv_our_view: "Our view",
    csv_points: "Points",
    csv_out_of: "Out of",
    csv_late: "Late",
    csv_total: "Total",
    csv_weighted: "Weighted score",
    csv_percentile: "Estimated percentile",
    csv_yes: "yes"
  },

  /* ---------------------------------------------------------------------
     START CARD (house card; the clock does not start here)
     --------------------------------------------------------------------- */
  start: {
    heading: "Sustainable Futures Lab",
    body: "You are about to lead a small research team through a three-day project. A short tutorial and an onboarding step come first.\n\nYou will have {minutes} minutes once the project begins. The clock stays paused during the tutorial."
  },

  /* ---------------------------------------------------------------------
     TUTORIAL — five cards, clock paused.
     The welcome card carries the new story; the other four are unchanged.
     --------------------------------------------------------------------- */
  tutorial: {
    welcome: {
      heading: "Welcome to the Lab",
      body: "Tarrow Wood is an old oak wood on a hill, with a wide lake on three sides. Bats sleep by day in its hollow oaks, known as roost trees, and fly out at dusk, as night falls, to hunt insects over its ponds. The Sustainable Futures Lab studies how the wood is changing and works with the village to protect what lives there.\n\nYou have joined the Lab as Team Leader. Over a three-day project, you will guide four Researchers as they work on a problem that threatens the bats. Each day starts with a goal and has four stages: Explore, Assign, Support and Reflect.\n\nPress \"Continue\" for a short tour of the features you will use."
    },
    timer: {
      heading: "Timer",
      body: "The timer is paused while you read this tutorial.\n\nOnce the project begins it runs without stopping, and you cannot pause it. Your remaining time is shown in the top-left corner."
    },
    notes: {
      heading: "Notes",
      body: "Everything you learn in Explore is saved in your Notes: each question you asked and the answer you were given, sorted by Researcher and by Workstation.\n\nYou can review them whenever you like before making later decisions. Notes start empty each day. Open them from the bottom-left corner."
    },
    help: {
      heading: "Help Menu",
      body: "Help explains what to do in the stage you are on, and defines the key terms, such as Workstation and Explore Request.\n\nOpen it from the bottom-left corner, next to Notes."
    },
    complete: {
      heading: "Tutorial Complete",
      body: "Some situations will point to one clear answer. Others will need your judgement, so use what you learn about the Researchers as you go, and check your Notes first.\n\nAre you ready to join the Lab?\n\nWhen you press \"Start Project\", the project and your timer will start."
    }
  },

  /* ---------------------------------------------------------------------
     HELP PANEL — key terms (the current stage's instructions are added
     automatically). DECIDED: the real Help panel was never photographed.
     --------------------------------------------------------------------- */
  help: {
    definitions: [
      { term: "Researcher", meaning: "A member of your team, with their own role and strengths." },
      { term: "Workstation", meaning: "Where one kind of work happens. Holds up to two Researchers, or none." },
      { term: "Explore Request", meaning: "One question. You get a few each day." },
      { term: "Support Request", meaning: "A Researcher asking for your advice." },
      { term: "Notes", meaning: "What you learned in Explore today." }
    ]
  },

  /* ---------------------------------------------------------------------
     ONBOARDING — introduction, rank four questions, read the brief.
     The questions are general, not about the story.
     recommended_position = our order; why = shown in the results.
     Our order: the goal -> the problem -> the people -> your own decisions.
     Each step depends on the one before it.
     --------------------------------------------------------------------- */
  onboarding: {
    intro_heading: "Project Introduction",
    intro: "In Tarrow Wood, only half as many bats fly out at dusk as last summer. Several old oaks they sleep in have lost branches, and two have fallen.\n\nThe young bats in those oaks cannot fly yet. If more trees fall in the next two weeks, this year's young could be lost.\n\nThe village has asked the Lab to find the cause and to keep the roost trees safe.",
    rank_heading: "Prioritize Your Onboarding Brief",
    rank_instruction: "Your brief will answer the four questions below. Choose the order you want them answered in, from first to last.",
    brief_heading: "Onboarding Brief",
    // Listed in a mixed order on purpose: the game shows the questions in the
    // order of this list, so the right order must not be the list's order (v3).
    questions: [
      { id: "ob-people", recommended_position: 3,
        text: "Who is on the team, and who outside the Lab is involved?",
        answer: "Your team: Elena (Forest Ecologist), Yusuf (Zoologist), Hana (Insect Biologist) and Oskar (Forester). Outside the Lab, the village owns the wood, a timber company cuts trees in it, and walkers and a village bat group use it every week.",
        why: "Once the goal and the problem are clear, turn to the people: the team who will do the work and the groups it affects." },
      { id: "ob-role", recommended_position: 4,
        text: "What will I decide each day as Team Leader?",
        answer: "Every day you choose what to ask, where each Researcher works and how to answer their requests for advice. Before the day ends, you also say how you think each of them feels.",
        why: "Your own decisions come last: you can only make them well once you know the goal, the problem and the people." },
      { id: "ob-goal", recommended_position: 1,
        text: "What is this project trying to achieve, and by when?",
        answer: "The Lab must find out why the bats are disappearing and keep their roost trees safe until the young can fly, in about two weeks. The team works at four Workstations: the Grove, the Pond, the Gate and the Roost.",
        why: "Start with the goal and the deadline: every later choice is measured against them." },
      { id: "ob-causes", recommended_position: 2,
        text: "What could be causing the problem, and what has been checked so far?",
        answer: "The team is looking at three possible causes: bright new lamps at the edge of the wood, fewer insects over the ponds, and a sickness in the old oaks. So far there is no proof for any of the three.",
        why: "Next, what is known about the problem and what is still open, so that nobody repeats work or jumps to a cause." }
    ]
  },

  /* ---------------------------------------------------------------------
     PEOPLE — the same four every day.
     good_stations = where they fit (placement points).
     pair_with     = who they should share a Workstation with (pair points). Leave it out if nobody.
     image         = optional picture file; null draws the house initials circle.
     --------------------------------------------------------------------- */
  people: [
    { id: "elena", name: "Elena", role: "Forest Ecologist", image: null,
      description: "Studies how the trees, water and animals of a forest depend on one another.",
      good_stations: ["grove", "pond"],         // either fits: trees, water and insects are her subject
      placement_why: "Elena studies how trees, water and animals depend on one another, so the Grove or the Pond Workstation fits her. She works well on her own." },
    { id: "yusuf", name: "Yusuf", role: "Zoologist", image: null,
      description: "Studies wild animals: how they feed, sleep and raise their young.",
      good_stations: ["roost"],
      pair_with: ["oskar"],                     // he reads the bat calls; Oskar finds and climbs the trees
      placement_why: "Yusuf can tell from a recording how the bats in a tree are doing, but he is new to this wood. At the Roost he can read the calls from the trees that Oskar finds and climbs." },
    { id: "hana", name: "Hana", role: "Insect Biologist", image: null,
      description: "Studies insects and the part they play in a forest.",
      good_stations: ["grove"],                 // non-obvious: her title points to the Pond's insect counts, her strength is the beetle under the oak bark
      placement_why: "Her title points to the insect counts at the Pond, but Hana's strength right now is finding the beetle that lives under the bark of the old oaks. That is what the Grove needs." },
    { id: "oskar", name: "Oskar", role: "Forester", image: null,
      description: "Looks after the wood's trees and climbs the tallest when work is needed high up.",
      good_stations: ["roost", "grove"],        // either fits his knowledge of the trees
      pair_with: ["yusuf"],                     // he wants someone who can tell him what the bats in each tree need
      placement_why: "Oskar knows where every old oak stands and can climb it. He does best at the Roost next to Yusuf, who can tell him what the bats in each tree need." }
  ],

  /* ---------------------------------------------------------------------
     WORKSTATIONS — the same four every day.
     short  = the word on the Workstation's sign and badges
     icon   = leaf, drop, signal, paw, bird, sprout, wrench, chart, boat, document or chat
     colour = green, blue, amber, orange or purple
     --------------------------------------------------------------------- */
  stations: [
    { id: "grove", name: "Grove Workstation", short: "Grove", icon: "leaf", colour: "green", image: null,
      description: "Where Researchers check the health of the wood's old oak trees." },
    { id: "pond", name: "Pond Workstation", short: "Pond", icon: "drop", colour: "blue", image: null,
      description: "Where Researchers count the insects over the ponds and test the water." },
    { id: "gate", name: "Gate Workstation", short: "Gate", icon: "document", colour: "amber", image: null,
      description: "Where Researchers keep the village, the walkers and the timber company informed." },
    { id: "roost", name: "Roost Workstation", short: "Roost", icon: "paw", colour: "purple", image: null,
      description: "Where Researchers watch over the bats and the trees they sleep in." }
  ],

  map: { image: null },   // optional picture of the whole wood; null draws our own map

  /* ---------------------------------------------------------------------
     THE THREE DAYS
     --------------------------------------------------------------------- */
  days: [

    /* === DAY 1 === */
    {
      id: "day1", name: "Day 1",
      goal_heading: "Day 1 Goal",
      goal: "Match each Researcher to the Workstation where their strengths and interests are most useful today.",
      phases: ["explore", "assign", "support", "reflect"],
      // THE STAGE INTRO CARDS ARE THE SAME ON EVERY DAY (the real game shows one fixed
      // text per stage). If you change one of these four texts, change it in Day 1,
      // Day 2 and Day 3 so all three stay identical. Nothing here may hint at the day's
      // own twist; the day-specific steer belongs in that day's "goal".
      intros: {
        explore: "Use your Explore Requests to learn about the Researchers and Workstations that matter for today's goal. Each request asks one Researcher or Workstation one question.\n\nWho and what you can ask changes from day to day.",
        assign: "Here is where each Researcher is working now.\n\nMove anyone you think should work somewhere else, using your goal, what you learned in Explore and what each Workstation needs.",
        support: "During the day, Researchers will come to you for advice on problems in their work. Each request describes a situation and offers several possible responses.\n\nChoose the response that helps them most. When more than one request is waiting, you decide which one to answer first.",
        reflect: "Before the day ends, think about how each Researcher is feeling. Use what they told you and how they came across in their requests today, and decide how each of them would describe their day."
      },
      instructions: {   // shown in the left column and in Help
        explore: "Click a Researcher or Workstation with a badge to ask one question. Each uses one Explore Request; each answers once a day. Answers go into your Notes.",
        assign: "Drag Researchers onto Workstations: up to two each, or none. Give a reason for every move. Everyone starts where their past experience put them; change anything today's work needs.",
        support: "Click a Researcher with an alert to open their request. Read the situation carefully, then choose the response that you think helps them and the project the most.",
        reflect: "Choose how each Researcher would finish the sentence, using what they told you and how they came across today. With nothing to go on, choose \"I don't know\"."
      },
      // Pair points are not scored on Day 1: neither person in the pair (Yusuf, Oskar), nor
      // the Workstation they share (the Roost), can be asked today, so the candidate
      // cannot know the pairing.
      score_pairs: false,
      explore_points: 3,   // 3 / 3 / 2, as in the live file
      available: { people: ["elena", "hana"], stations: ["grove", "pond"] },   // 2 people + 2 Workstations
      answers: {
        people: {
          elena: {
            feeling: { text: "It feels like an ordinary day to me, neither good nor bad. I'd be glad to carry on with my survey, up at the Grove or down by the ponds.",
                       useful: true, why: "Tells you Elena felt ordinary today, a cue for Reflect." },   // feeling answers are always useful: they give a mood cue
            working: { text: "I like to work through a survey quietly and share what I find at the end of the day. I'm most useful where trees, water and insects meet.",
                       useful: false, why: "Elena's role already told you where she fits; the request was better spent where the answer was open." }
          },
          hana: {
            feeling: { text: "I'm confident I know where to look. The old oaks have tiny holes in their bark, and that means beetles. Put me at the Grove and I'll find them.",
                       useful: true, why: "Tells you Hana felt confident today, a cue for Reflect. It also shows she wants to be at the Grove, not at the Pond." },
            working: { text: "I do my best work with a magnifying glass and a tree in front of me. Emptying pond traps is simple; finding beetles under oak bark is what I trained for.",
                       useful: true, why: "Shows Hana belongs at the Grove, even though her title points to the insect counts at the Pond." }
          }
        },
        stations: {
          grove: {
            work:  { text: "Researchers will check every old oak for small holes in the bark and for dust at the foot of the tree. That needs someone who knows insects, not only trees.",
                     useful: true, why: "Shows the Grove needs an insect expert today, which points to Hana rather than to a tree specialist." },
            learn: { text: "The oaks that lost branches all have the same small holes in their bark. Something is living under it, and the Grove needs someone who can say what it is.",
                     useful: true, why: "Told you the Grove needs someone who can name what lives under the bark, which points to Hana, the Insect Biologist." }
          },
          pond: {
            work:  { text: "Researchers will empty the insect traps and test the water, as on most days. It is steady work for someone who knows how a forest's water and animals are linked.",
                     useful: false, why: "The Pond's description already told you this work; nothing here changes a placement." },
            learn: { text: "The traps show what the bats eat, and the water tests show how healthy the ponds are. Reading both suits someone who studies how water and animals depend on each other.",
                     useful: false, why: "Elena's role already pointed to this work, so the answer only confirmed it; the request was better spent where the answer was open." }
          }
        }
      },
      // One Workstation with two, one empty. Two start in the right place (Elena, Yusuf), two do not (Hana, Oskar).
      // The Roost starts full, so Hana has to leave it before Oskar can join Yusuf there.
      start_assignment: { grove: ["elena"], pond: ["oskar"], gate: [], roost: ["yusuf", "hana"] },
      support_groups: [["d1-s1"], ["d1-s2"], ["d1-s3"], ["d1-s4"]],   // Day 1: one request at a time
      support: [
        { id: "d1-s1", person: "elena", reveals_mood: false,
          message: "Two walkers have brought me a young bat they found on the path below a roost tree. They carried it in their hands, and others may do the same. Yusuf knows what such a bat needs, but he is out in the wood until dusk, with his radio.\n\nWhat should I do?",
          options: [
            { id: "a", tier: "weak", text: "Keep the bat warm and quiet in a box until Yusuf is back at dusk, and ask him then what to tell any other walkers who find a bat on the ground.",
              why: "Sounds gentle, but it waits too long: the bat gets no expert help for hours, and more walkers may pick bats up before anyone tells them not to." },
            { id: "b", tier: "recommended", text: "Call Yusuf on the radio now to ask what this bat needs, and put a notice at the gate today asking walkers to report a bat on the ground, not pick it up.",
              why: "Gets the expert's advice at once and stops the same problem happening again today." }
          ] },
        { id: "d1-s2", person: "oskar", reveals_mood: true,   // "I'm not sure my list of roost trees is right" = Doubtful
          message: "I'm not sure my list of roost trees is right. I wrote it from memory, and last night Yusuf's recorder picked up bat calls from an oak not on it. The list goes to the timber company tomorrow, so that its crew knows which trees to leave alone.\n\nWhat should I do first?",
          options: [
            { id: "a", tier: "recommended", text: "Go through the list with Yusuf today against his recordings, add any tree with bat calls, and send it tomorrow with a clear note on which trees are still being checked.",
              why: "Checks the list with the person who has the evidence, and still gets it to the timber company on time, with its limits stated." },
            { id: "b", tier: "weak", text: "Ask the timber company to keep its crew away from all the old oaks until you have checked each one for bats yourself, so that no roost tree is cut by mistake.",
              why: "Too forceful: it asks the company to stop work on every old oak because of one doubtful tree, before anyone has checked the list." }
          ] },
        { id: "d1-s3", person: "hana", reveals_mood: true,   // "I'm sure it is a bark beetle" = Confident
          message: "I'm sure it is a bark beetle: I found the same tiny holes on four oaks this morning. The quickest proof is to cut a strip of bark from one of them. But the oaks belong to the village, whose council looks after them.\n\nHow should I go ahead?",
          options: [
            { id: "a", tier: "weak", text: "Cut a small strip today from an oak that is already dying, and send the council a note this morning to say what you are doing and why it matters.",
              why: "Quick, but it leaves the council out of the decision: the trees are the village's, and it is told, not asked." },
            { id: "b", tier: "recommended", text: "Show a council member the holes today, explain what one small strip of bark would prove, and agree with them which tree to cut it from and when.",
              why: "Brings the owners in before anything is cut, and still gets the proof quickly." }
          ] },
        { id: "d1-s4", person: "yusuf", reveals_mood: false,
          message: "The village bat group has counted the bats by eye at dusk every Friday for ten years. Now that the Lab's recorders are up, their leader has asked me whether the Friday counts are still needed. Twelve members are waiting to hear my answer.\n\nHow should I reply?",
          options: [
            { id: "a", tier: "recommended", text: "Tell him the counts are still needed, because ten years of them show how bat numbers have changed, and invite the group to count beside the recorders so the two can be compared.",
              why: "Values what the group has built and gives its work a clear place in the project." },
            { id: "b", tier: "acceptable", text: "Tell him the counts are still useful to the Lab, ask the group to carry on each Friday, and promise to send them the recorders' numbers at the end of each week.",
              why: "Answers him and shares the numbers, but it does not say why the group's counts matter or bring the two counts together." }
          ] }
      ],
      reflect: {
        heading: "How would each Researcher finish this sentence?",
        prompt: "At the end of today, I feel…",
        options: [ { id: "low", label: "Doubtful" }, { id: "mid", label: "Neutral" }, { id: "high", label: "Confident" } ],   // Day 1 words, low to high (the real game's words)
        moods: { elena: "mid", yusuf: "mid", hana: "high", oskar: "low" },
        why: {   // shown in the results
          elena: "If you asked Elena in Explore, she said today felt like an ordinary day. Her Support request did not show how she felt.",
          yusuf: "Yusuf could not be asked today, and his request did not show how he felt.",
          hana: "Hana's Support request began \"I'm sure it is a bark beetle\". If you asked her in Explore, she said she was confident too.",
          oskar: "Oskar's Support request began \"I'm not sure my list of roost trees is right\": he doubted his own work."
        }
      }
    },

    /* === DAY 2 === */
    {
      id: "day2", name: "Day 2",
      goal_heading: "Day 2 Goal",
      goal: "Find out which Researchers do better work side by side, and place them on the same Workstation.",
      phases: ["explore", "assign", "support", "reflect"],
      // THE STAGE INTRO CARDS ARE THE SAME ON EVERY DAY (the real game shows one fixed
      // text per stage). If you change one of these four texts, change it in Day 1,
      // Day 2 and Day 3 so all three stay identical. Nothing here may hint at the day's
      // own twist; the day-specific steer belongs in that day's "goal".
      intros: {
        explore: "Use your Explore Requests to learn about the Researchers and Workstations that matter for today's goal. Each request asks one Researcher or Workstation one question.\n\nWho and what you can ask changes from day to day.",
        assign: "Here is where each Researcher is working now.\n\nMove anyone you think should work somewhere else, using your goal, what you learned in Explore and what each Workstation needs.",
        support: "During the day, Researchers will come to you for advice on problems in their work. Each request describes a situation and offers several possible responses.\n\nChoose the response that helps them most. When more than one request is waiting, you decide which one to answer first.",
        reflect: "Before the day ends, think about how each Researcher is feeling. Use what they told you and how they came across in their requests today, and decide how each of them would describe their day."
      },
      instructions: {   // shown in the left column and in Help
        explore: "Click a Researcher or Workstation with a badge to ask one question. Each uses one Explore Request; each answers once a day. Answers go into your Notes.",
        assign: "Drag Researchers onto Workstations: up to two each, or none. Give a reason for every move. Everyone starts where their past experience put them; change anything today's work needs.",
        support: "Click a Researcher with an alert to open their request. Read the situation carefully, then choose the response that you think helps them and the project the most.",
        reflect: "Choose how each Researcher would finish the sentence, using what they told you and how they came across today. With nothing to go on, choose \"I don't know\"."
      },
      explore_points: 3,
      available: { people: ["yusuf", "oskar"], stations: ["pond", "roost"] },
      answers: {
        people: {
          yusuf: {
            feeling: { text: "Today is a normal day for me, nothing special. The recorders caught plenty of bat calls last night. I'd get more from them with Oskar beside me, who knows each tree.",
                       useful: true, why: "Tells you Yusuf felt ordinary today, a cue for Reflect, and that he wants Oskar beside him." },
            working: { text: "From a recording I can tell how many bats a tree holds and how they are doing. But I'm new here, so I need someone beside me who knows the trees.",
                       useful: true, why: "Shows Yusuf should be paired with someone who knows the wood's trees: Oskar." }
          },
          oskar: {
            feeling: { text: "I'm pulled in three directions today. The village, the timber company and Yusuf all need me at once. I'd rather be up the roost trees, fitting recorders beside Yusuf.",
                       useful: true, why: "Tells you Oskar felt unbalanced today, a cue for Reflect. It also shows his best use is climbing the roost trees for Yusuf." },
            working: { text: "Show me a tree and I'll climb it and fit whatever is needed. But I can't tell what the bats inside are doing, so I want the bat expert beside me.",
                       useful: true, why: "Shows Oskar needs a bat expert beside him: Yusuf at the Roost." }
          }
        },
        stations: {
          pond: {
            work:  { text: "Researchers will empty the insect traps at each pond, morning and evening, and write down the numbers. Anyone careful can do it; it needs no special training.",
                     useful: true, why: "Told you the Pond needs no specialist today, so nobody well placed elsewhere needs to move there." },
            learn: { text: "This week's traps are as full as in other summers, so the bats are not going hungry. What is left at the Pond is simple counting that anyone careful can do.",
                     useful: true, why: "Told you the bats are not short of food and that the counting needs no specialist, so nobody has to move to the Pond." }
          },
          roost: {
            work:  { text: "Researchers will fit recorders high in the last five roost trees before dusk and read what they pick up. It needs a climber who knows the trees, beside a bat expert.",
                     useful: true, why: "Shows the Roost needs two people working together: Oskar and Yusuf." },
            learn: { text: "Recorders in seven of the twelve roost trees picked up bats last night. The other five have no recorders yet, so tonight someone must climb while someone reads the calls.",
                     useful: true, why: "Told you the Roost needs a climber and a reader of bat calls at the same time, which points to Oskar with Yusuf." }
          }
        }
      },
      // One each. Two start in the right place (Elena, Yusuf), two do not (Hana, Oskar).
      start_assignment: { grove: ["elena"], pond: ["hana"], gate: ["oskar"], roost: ["yusuf"] },
      support_groups: [["d2-s1"], ["d2-s2", "d2-s3"], ["d2-s4"]],   // one, then two together, then one
      support: [
        { id: "d2-s1", person: "elena", reveals_mood: true,   // "My work feels well balanced today" = Balanced
          message: "My work feels well balanced today: both surveys are up to date and nothing is waiting. But my first report names only the Lab, and half the bat counts in it were made by the village bat group. It goes to the council on Friday.\n\nWhat should I do before then?",
          options: [
            { id: "a", tier: "acceptable", text: "Add a line at the end of the report thanking the village bat group for its help with the bat counts, and send it to the council on Friday as planned.",
              why: "Gives credit, but the group never sees how its counts were used." },
            { id: "b", tier: "recommended", text: "Name the bat group in the report beside the counts its members made, show their leader those pages so that he can check them, and still send it on Friday.",
              why: "Gives the group proper credit, lets it check its own numbers and keeps to the date." },
            { id: "c", tier: "weak", text: "Send the report as it stands, since the Lab did all of the analysis, and thank the bat group in person at the next meeting for the counts its members made.",
              why: "Leaves the bat group out of a report that rests on its work; thanks in private do not put that right." }
          ] },
        { id: "d2-s2", person: "oskar", reveals_mood: true,   // "I can't be in three places at once" = Unbalanced
          message: "I can't be in three places at once. The village wants the fallen branch cleared off the main path today, the timber company wants me to show its crew round at two, and Yusuf needs five recorders up before dusk. Each says it cannot wait.\n\nWhat should I do?",
          options: [
            { id: "a", tier: "weak", text: "Do the path and the crew's visit today, since both were booked first, and fit the five recorders tomorrow morning, so that only one night of recordings is missed.",
              why: "Leaves Yusuf out: it decides that a lost night of recordings does not matter without asking him." },
            { id: "b", tier: "acceptable", text: "Put the recorders first, since dusk will not wait, and ask the village and the timber company this morning whether tomorrow would also suit them for the other two jobs.",
              why: "Reasonable, but it settles the order alone before hearing what each delay would cost." },
            { id: "c", tier: "recommended", text: "Tell all three this morning what today holds, ask each what would go wrong if their job waited a day, and agree with them the order in which you do the work.",
              why: "Puts the choice in front of the people it affects and agrees the order with them." }
          ] },
        { id: "d2-s3", person: "hana", reveals_mood: false,
          message: "Two members of the village bat group heard about the beetle and have started peeling bark off the old oaks to look for it themselves. They mean well, and they have done six trees already. But peeling bark harms an oak and lets more beetles in.\n\nHow should I handle this?",
          options: [
            { id: "a", tier: "weak", text: "Explain the harm to every member at the bat group's meeting next week, so that the two are not blamed in front of the others and everyone learns at once.",
              why: "Kind, but it waits too long: six oaks are peeled already, and more will be before next week's meeting." },
            { id: "b", tier: "weak", text: "Ask the village council to keep all volunteers away from the old oaks until your survey is finished, so that no more bark is lost while you are busy elsewhere.",
              why: "Too forceful: it brings in the council before talking to the two volunteers, and shuts out every volunteer for the mistake of two." },
            { id: "c", tier: "recommended", text: "Thank them for wanting to help, show them on one tree what peeling does, and teach them to look for the small holes and the dust instead, which harms nothing.",
              why: "Stops the harm today and turns two willing helpers into useful ones." }
          ] },
        { id: "d2-s4", person: "yusuf", reveals_mood: false,
          message: "The café beside the wood has put two bright lamps over its car park. Since then, my recorders show no bats on the path beside it, which leads to the largest pond. The owner says a customer fell in the car park in the dark last month.\n\nHow should I raise this with her?",
          options: [
            { id: "a", tier: "recommended", text: "Show her what the recorders found, ask what the lamps must do for her customers, and look together for a change, such as shaded lamps, that keeps both people and bats safe.",
              why: "Shares the evidence, hears what she needs and looks for an answer that works for both." },
            { id: "b", tier: "acceptable", text: "Send her a short note on what the recorders show, with two or three ways of shading the lamps, and ask her to think about which of them might suit the café.",
              why: "Informs her and suggests ideas, but never asks what she needs from the lamps." },
            { id: "c", tier: "weak", text: "Ask her to switch both lamps off at dusk every evening until the young bats can fly, and explain that for these two weeks the bats' way to the pond must come first.",
              why: "Too forceful: it tells her to give up her customers' safety without asking what the lamps are for." }
          ] }
      ],
      reflect: {
        heading: "How would each Researcher finish this sentence?",
        prompt: "At the end of today, I feel…",
        options: [ { id: "low", label: "Unbalanced" }, { id: "mid", label: "Neutral" }, { id: "high", label: "Balanced" } ],   // Day 2 words (the real game's words)
        moods: { elena: "high", yusuf: "mid", hana: "mid", oskar: "low" },
        why: {
          elena: "Elena's Support request began \"My work feels well balanced today\", with both surveys up to date and nothing waiting: her work was in balance.",
          yusuf: "If you asked Yusuf in Explore, he said today was a normal day for him. His Support request did not show how he felt.",
          hana: "Hana could not be asked today, and her request did not show how she felt.",
          oskar: "Oskar's Support request began \"I can't be in three places at once\". If you asked him in Explore, he said he was pulled in three directions."
        }
      }
    },

    /* === DAY 3 === */
    {
      id: "day3", name: "Day 3",
      goal_heading: "Day 3 Goal",
      // The Daily Goal carries the only day-specific steer (the stage intro cards must stay identical).
      goal: "Turn the team's findings into a plan to protect the roost trees. Some Workstations have new work today.",
      phases: ["explore", "assign", "support", "reflect"],
      // THE STAGE INTRO CARDS ARE THE SAME ON EVERY DAY (the real game shows one fixed
      // text per stage). If you change one of these four texts, change it in Day 1,
      // Day 2 and Day 3 so all three stay identical. Nothing here may hint at the day's
      // own twist; the day-specific steer belongs in that day's "goal".
      intros: {
        explore: "Use your Explore Requests to learn about the Researchers and Workstations that matter for today's goal. Each request asks one Researcher or Workstation one question.\n\nWho and what you can ask changes from day to day.",
        assign: "Here is where each Researcher is working now.\n\nMove anyone you think should work somewhere else, using your goal, what you learned in Explore and what each Workstation needs.",
        support: "During the day, Researchers will come to you for advice on problems in their work. Each request describes a situation and offers several possible responses.\n\nChoose the response that helps them most. When more than one request is waiting, you decide which one to answer first.",
        reflect: "Before the day ends, think about how each Researcher is feeling. Use what they told you and how they came across in their requests today, and decide how each of them would describe their day."
      },
      instructions: {   // shown in the left column and in Help
        explore: "Click a Researcher or Workstation with a badge to ask one question. Each uses one Explore Request; each answers once a day. Answers go into your Notes.",
        assign: "Drag Researchers onto Workstations: up to two each, or none. Give a reason for every move. Everyone starts where their past experience put them; change anything today's work needs.",
        support: "Click a Researcher with an alert to open their request. Read the situation carefully, then choose the response that you think helps them and the project the most.",
        reflect: "Choose how each Researcher would finish the sentence, using what they told you and how they came across today. With nothing to go on, choose \"I don't know\"."
      },
      explore_points: 2,
      available: { people: ["yusuf", "elena"], stations: ["gate", "roost"] },   // 2 + 2, as in the live file
      answers: {
        people: {
          yusuf: {
            feeling: { text: "For the first time, I think we can save the young bats. Two of our wooden boxes had bats in them last night, and Oskar can help me protect the rest.",
                       useful: true, why: "Tells you Yusuf felt hopeful today, a cue for Reflect, and confirms he should work with Oskar." },
            working: { text: "Give me a night of bat calls to read and I'm at my best. I belong where the bats are, at the Roost, working out what the recordings mean.",
                       useful: false, why: "Yusuf's role already told you he belongs with the bats; the request was better spent on a Workstation whose work has changed." }
          },
          elena: {
            feeling: { text: "I'm nervous about next week. If the sick oaks come down, we lose the trees my survey depends on. I'd like to carry on, at the Grove or the Pond.",
                       useful: true, why: "Tells you Elena felt worried today, a cue for Reflect, and that she wants to stay at the Grove or the Pond." },
            working: { text: "Today I'd choose the Grove over the Pond. The tree survey must be finished before anyone decides which oaks come down, and I work fastest left alone with it.",
                       useful: true, why: "Told you Elena wants the Grove today; either of her Workstations still scores, but this backs \"Researcher preference\" for a move to the Grove." }
          }
        },
        stations: {
          gate: {
            work:  { text: "The timber company's crew comes to the Gate today to agree which oaks to cut down. Someone must show them which trees have the beetle: work for an insect expert.",
                     useful: true, why: "Shows the Gate needs an insect expert today: Hana belongs at the Gate now, not at the Grove." },
            learn: { text: "Nine oaks have the beetle, and the timber company plans to cut them down. Its crew cannot tell which trees those are, so today the Gate needs an insect expert.",
                     useful: true, why: "Told you the Gate's work today is showing the crew which oaks have the beetle, which needs an insect expert: Hana belongs there today, not at the Grove." }
          },
          roost: {
            work:  { text: "Today the team starts putting yellow tape round each roost tree, so none is cut down by mistake. It needs a climber who knows the trees and a bat expert.",
                     useful: true, why: "Shows the Roost needs Oskar and Yusuf together." },
            learn: { text: "The recordings show which trees hold bats, but not which hole. Each must be checked before its tape goes on: a climber to reach the holes, a bat expert to judge.",
                     useful: true, why: "Told you each roost tree must be checked as it is marked, by a climber and a bat expert together: Oskar with Yusuf." }
          }
        }
      },
      // Day 3's own insight: Hana's best fit moves to the Gate.
      // The change only counts against the candidate if today's Explore told them about it.
      //   good_stations_override   = where the person fits today, INSTEAD of their usual good_stations
      //   override_revealed_by     = what the candidate must have asked TODAY for the change to apply.
      //                              Same shape as a reason's "needs", but each entry names its own id.
      //                              Leave it out and the change always applies.
      //   placement_why_override   = the results explanation when the change was revealed
      //   placement_why_unrevealed = the results explanation when it was not (no second penalty)
      good_stations_override: { hana: ["gate"] },
      override_revealed_by:   { hana: [{ target: "station", id: "gate", questions: ["work", "learn"] }] },
      placement_why_override: {   // shown in the results instead of the person's usual placement_why
        hana: "Today the Gate shows the timber company's crew which oaks have the beetle, which is work for an insect expert, so Hana fits the Gate and the Grove no longer needs her most. You asked the Gate today, so you were told this before you decided."
      },
      placement_why_unrevealed: {   // shown when nothing the candidate asked today revealed the change
        hana: "Nothing you asked today showed that the Gate's work had changed, so the Grove was right on what you knew, and this row is marked against the Grove. Had you asked the Gate what work is planned, you would have learned that today it shows the timber company's crew which oaks have the beetle, which is work for an insect expert, and that Hana fits there."
      },
      // Two start in the right place (Yusuf; Oskar on a Workstation that fits him, but away from his partner),
      // two do not (Elena; Hana once the Gate has been asked). Repeating Day 2's answer is not enough.
      // The Roost starts full, so Elena has to leave it before Oskar can join Yusuf there.
      start_assignment: { grove: ["hana", "oskar"], pond: [], gate: [], roost: ["yusuf", "elena"] },
      support_groups: [["d3-s1", "d3-s2"], ["d3-s3", "d3-s4"], ["d3-s5"]],   // two, two, one
      support: [
        { id: "d3-s1", person: "yusuf", reveals_mood: true,   // "I'm full of hope today" = Hopeful
          message: "I'm full of hope today: bats slept last night in two of the wooden boxes we put up. One more thing would help: closing the path under the roost trees from dusk for ten days. The walking club uses that path every Wednesday evening.\n\nHow should I do this?",
          options: [
            { id: "a", tier: "acceptable", text: "Write to the walking club to explain why the path should be quiet at dusk for ten days, and suggest the lower path as another way for its Wednesday walk.",
              why: "Explains the reason and suggests a way round, but does not ask the club what would work for it." },
            { id: "b", tier: "weak", text: "Put up signs today that close the path from dusk, starting tonight, and send the walking club a copy of the notice so that its members know before Wednesday.",
              why: "Too forceful: it closes a path the club uses and tells its members afterwards." },
            { id: "c", tier: "recommended", text: "Meet the club's leader this week, explain what ten quiet evenings would do for the young bats, and work out with the club another route or time for its walk.",
              why: "Asks the people who use the path and plans the change with them, in time." },
            { id: "d", tier: "weak", text: "Ask the walking club to discuss the idea at its next meeting, in two weeks, so that all of its members can have a say before any path is closed.",
              why: "Fair to the club, but it waits too long: the path needs to be quiet for the next ten days, and the meeting is in two weeks." }
          ] },
        { id: "d3-s2", person: "hana", reveals_mood: true,   // "I'm worried about Monday" = Worried
          message: "I'm worried about Monday. The timber company's foreman has asked me to paint a red mark today on every oak with the beetle, so his crew can cut them down from Monday. There are nine, and Yusuf says four of them hold young bats that cannot fly yet.\n\nWhat should I do?",
          options: [
            { id: "a", tier: "recommended", text: "Mark the five oaks without bats in red and the four with young bats in another colour, then sit down with the foreman and Yusuf today to agree on those four.",
              why: "Honest about every beetle tree, makes the bat trees plain to the crew, and settles the four with the people involved." },
            { id: "b", tier: "acceptable", text: "Mark the five oaks without bats today, and tell the foreman that the other four have the beetle too but hold young bats, so they need a talk first.",
              why: "Honest and careful, but it leaves the four trees open instead of settling them today." },
            { id: "c", tier: "weak", text: "Mark only the five oaks without bats today, and ask Yusuf to check the other four again next week before you tell the foreman anything about them.",
              why: "Careful, but it waits too long and leaves the foreman out: his crew starts on Monday without knowing about four trees that carry the beetle." },
            { id: "d", tier: "weak", text: "Tell the foreman that no tree will be marked until the timber company agrees in writing to leave the four roost oaks standing, since the bats must come first.",
              why: "Too forceful: it holds back work the foreman needs and sets a condition before anyone has talked." }
          ] },
        { id: "d3-s3", person: "elena", reveals_mood: false,
          message: "My tree survey found a cracked branch on one of the roost oaks, hanging right over the main path. The village wants it cut off today, before someone is hurt. Cutting by day would wake the bats inside the tree, and Oskar cannot cut safely after dark.\n\nWhat should I suggest?",
          options: [
            { id: "a", tier: "weak", text: "Have the branch cut this afternoon as the village asks, since people's safety comes before the bats, and let Yusuf know afterwards so he can check on the tree at dusk.",
              why: "Deals with the danger, but it leaves Yusuf out of a decision about a roost tree with bats inside." },
            { id: "b", tier: "acceptable", text: "Ask the village to put a warning sign under the branch now, ask Yusuf whether a careful cut today would wake the bats, and decide with the village once he has answered.",
              why: "Sensible, but a sign does not keep people from walking under the branch, and the cut is still not planned." },
            { id: "c", tier: "weak", text: "Tell the village that the branch must stay until the young bats can fly in ten days, because the tree is a roost, and that walkers should take care there.",
              why: "Too forceful: it overrules the village and leaves people walking under a cracked branch." },
            { id: "d", tier: "recommended", text: "Close that part of the path with the village today so nobody walks under the branch, then plan the cut with Oskar and Yusuf for when it disturbs the bats least.",
              why: "Removes the danger to people at once and plans the cut with the people who know the tree and the bats." }
          ] },
        { id: "d3-s4", person: "oskar", reveals_mood: false,
          message: "Three members of the village bat group want to help me check the roost trees before the tape goes on, so the job takes two days, not five. None of them has been trained to climb, and the holes are eight metres up. They have already bought ropes.\n\nHow should I answer them?",
          options: [
            { id: "a", tier: "weak", text: "Tell them you will ask the Lab's safety officer what volunteers may do and come back to them next week, so that nobody climbs before the rules are clear.",
              why: "Careful, but it waits too long: the tape must be on the trees this week, before their help could be used." },
            { id: "b", tier: "recommended", text: "Thank them, explain that the climbing needs training they do not have yet, and give them the ground work, such as carrying the tape and keeping records, so the job still goes faster.",
              why: "Keeps them safe and still uses their help, so the job goes faster." },
            { id: "c", tier: "acceptable", text: "Thank them warmly for wanting to help, explain that for safety you must do all the climbing alone, and promise to call them if any work on the ground comes up.",
              why: "Safe and polite, but it turns away help the job needs." },
            { id: "d", tier: "weak", text: "Tell them plainly that untrained people must stay away from the roost trees while the tape goes on, and ask them to leave the whole job to the Lab.",
              why: "Too forceful: it is right about the climbing but pushes away people who want to help." }
          ] },
        { id: "d3-s5", person: "hana", reveals_mood: false,   // Hana's second request today (one person can ask twice)
          message: "At the Gate this afternoon, in front of everyone, the foreman promised to leave the four roost oaks standing until the young bats have flown. Nothing was written down. His crew of six starts cutting on Monday, and he is away from this Friday.\n\nWhat should I do now?",
          options: [
            { id: "a", tier: "recommended", text: "Write down today what was agreed, send it to the foreman, and ask him to confirm it and tell his crew before he goes away on Friday.",
              why: "Turns a spoken promise into something his crew will see, with the foreman, before he leaves." },
            { id: "b", tier: "weak", text: "Trust the foreman's word, since he gave it in front of everyone, and be at the wood on Monday morning to see that the four oaks are left alone.",
              why: "Trusting, but it waits too long: by Monday the foreman is away and his crew may not know." },
            { id: "c", tier: "weak", text: "Write to the foreman's manager at the timber company today and ask for the agreement to be made official, so that it does not depend on the foreman.",
              why: "Too forceful: it goes to the foreman's manager when the foreman himself has just agreed." },
            { id: "d", tier: "acceptable", text: "Tie yellow tape and a clear notice round each of the four oaks before Monday, so that the crew can see for themselves which trees must be left standing.",
              why: "Protects the trees on the day, but it does not make sure the crew has heard the agreement from the foreman." }
          ] }
      ],
      reflect: {
        heading: "How would each Researcher finish this sentence?",
        prompt: "At the end of today, I feel…",
        options: [ { id: "low", label: "Worried" }, { id: "mid", label: "Neutral" }, { id: "high", label: "Hopeful" } ],   // Day 3 words: our own (the real ones were never photographed); different from the other scenarios'
        moods: { elena: "low", yusuf: "high", hana: "low", oskar: "mid" },
        why: {
          elena: "If you asked Elena in Explore, she said she was nervous about next week: the trees her survey depends on may be cut down. Her Support request did not show how she felt.",
          yusuf: "Yusuf's Support request began \"I'm full of hope today\". If you asked him in Explore, he said that, for the first time, he thought the young bats could be saved.",
          hana: "Hana's first Support request began \"I'm worried about Monday\".",
          oskar: "Oskar could not be asked today, and his request did not show how he felt."
        }
      }
    }
  ]
};

/* ==========================================================================
   WORKED MARKING EXAMPLE (Day 2) - how the rules above turn choices into points.
   Written in the same style as the live file's example, for tools/test-marking.js
   (point that script at this file and use the ids below).

   EXPLORE (3 requests). The candidate asks:
     Yusuf "How are you feeling..."   useful: true                     -> 1
     Oskar "How are you feeling..."   useful: true                     -> 1
     Pond  "What work is planned..."  useful: true                     -> 1
     Explore = 3 out of 3.
     (Every answer on Day 2 is worth asking. The four answers in the whole file
      that are not are Day 1 Elena "How do you like to work", Day 1 Pond
      "What work is planned", Day 1 Pond "What have we learned" and Day 3
      Yusuf "How do you like to work": each one only repeats what the role text
      or the Workstation's description already said on screen.)

   ASSIGN. Day 2 starts: Grove Elena - Pond Hana - Gate Oskar - Roost Yusuf.
   The candidate moves:
     Oskar  -> Roost, reason "Latest workstation needs"
              (needs a question to the Roost Workstation; on Day 1 it could not be
               asked and today only the Pond was asked, so it is NOT honest: the
               results say "you had not asked, on any day so far, what this reason relies on")
     Hana   -> Grove, reason "Workstation coverage"  (needs nothing: honest)
     Elena and Yusuf are left where they are (already well placed, so no reason is asked).
   Points (placement 1 + pair 0.5 if they share a GOOD Workstation with their pair + reason 0.5):
     Elena  Grove is a good fit 1 + no pair_with (0 of 0) + left well placed 0.5 = 1.5 of 1.5
     Yusuf  Roost 1 + shares it with Oskar 0.5 + left well placed 0.5          = 2   of 2
     Hana   Grove 1 + no pair_with + honest 0.5                                = 1.5 of 1.5
     Oskar  Roost 1 + shares it with Yusuf 0.5 + not honest 0                  = 1.5 of 2
     Assign = 6.5 out of 7. (One pair, Yusuf and Oskar, earns the pair bonus for both.)
     Day 1 is different: it has score_pairs: false, so no pair bonus is scored at
     all and Day 1's Assign is out of 6, not 7. Day 3 is out of 7 like Day 2.

   SUPPORT. The recommended option on all four requests: 4 out of 4.

   REFLECT. True moods: Oskar Unbalanced, Yusuf Neutral, Elena Balanced, Hana Neutral.
     Oskar: two cues (asked how he felt + his mood-revealing request). Answer Unbalanced -> 1 of 1
     Yusuf: one cue (asked how he felt). Answer Balanced (wrong)                  -> 0 of 1
     Elena: one cue (her mood-revealing request). Answer Balanced                 -> 1 of 1
     Hana:  no cue (not askable, her request reveals nothing). Answer Neutral.
            Right mood, but she gave no sign of it; "I don't know" was expected  -> 0 of 1
     Reflect = 2 out of 4.

   A PERFECT RUN is out of the same totals as the live file: Onboarding 4,
   Explore 8, Assign 20, Support 13, Reflect 12.

   THE DAY 3 CHANGE, IN ONE LINE. On Day 3 Hana's best fit moves to the Gate,
   but only for a candidate who asked the Gate something today. Ask it and
   leaving her at the Grove scores 0; do not ask it and the Grove still scores 1,
   and the results say what asking would have told them. Not asking the Gate
   never costs the placement point: on what the candidate knew, the Grove was right.
   ========================================================================== */
