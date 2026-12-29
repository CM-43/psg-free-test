/* ==========================================================================
   shell.js — THE FREE TEST'S FRAME ("the shell")

   This page is shown inside a frame on a psgsecrets.com page ("the page
   around it"). What it does, in order:
     1. shows the cards of the three games from content/settings.js;
     2. opens a game in its own frame (<folder>/index.html?shell=1). The game
        plays exactly as on its own, and at its last button sends its marked
        result here;
     3. tells the page around it the figures of that game: NUMBERS ONLY, never
        an answer, and shows the cards again;
     4. lets the visitor start any game that is not finished, one at a time.

   The visitor sees no result here. Score, percentile and the offer are drawn
   by the page around this frame.

   NOTHING IS STORED IN THE BROWSER. A refresh during a game loses that game.
   Games finished earlier can be marked as done by the page around the frame
   (the message "games-done").

   The frame works nothing out about marking. Every score and percentile
   comes from the game's own marking.

   THE MESSAGES. All of them carry  psg: "free-test".
     From here to the page around it:
       { type: "shell-ready",   games, coming_soon }
                                sent when the cards can be used, and once
                                more when a game could not load
       { type: "game-started",  game }
       { type: "game-finished", game, score, of, weighted, percentile,
                                minutes, late }
     From the page around it to here:
       { type: "games-done", done }   the games in the list `done`, for example
                                      [1, 3], were finished earlier
   Games are named by their number: 1, 2, 3.
   ========================================================================== */
(function () {
  'use strict';

  var S = window.FREE_TEST_SETTINGS;
  var W = S.words;
  var MARK = 'free-test';
  var app = document.getElementById('app');
  var framesHost = document.getElementById('frames');

  var state = {
    phase: 'home',               /* home | playing */
    current: null,               /* index of the game being played */
    ready: false,                /* the look-up of the content files is over: only now can a game be started */
    doneMessageUsed: false,      /* "games-done" is accepted once */
    games: S.games.map(function (g) {
      return { id: g.id, folder: g.folder, title: g.title, minutes: g.minutes,
               contentFile: g.content_file || null,
               frame: null, error: null, started: false, done: false, comingSoon: false };
    })
  };

  /* ====================================================================== *
   * SMALL HELPERS
   * ====================================================================== */
  function esc(text) {
    return String(text === null || text === undefined ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fill(text, values) {
    return String(text).replace(/\{(\w+)\}/g, function (m, k) { return values[k] !== undefined ? values[k] : m; });
  }
  function gameById(id) {
    for (var i = 0; i < state.games.length; i++) if (state.games[i].id === id) return state.games[i];
    return null;
  }
  /* The gate, in one place: any game may be started that is not finished and
     whose content is there (looked up when the frame loads), as long as no
     game is being played. */
  function mayOpen(i) {
    var g = state.games[i];
    return !!g && state.ready && state.phase === 'home' && !g.done && !g.comingSoon;
  }

  /* ====================================================================== *
   * TALKING TO THE PAGE AROUND THIS FRAME
   * ====================================================================== */

  /* The fixed list of addresses, from content/settings.js. Only a complete
     web address counts; anything else in the list is left out. */
  var OUTER = (S.outer_addresses || []).concat(S.test_address || []).map(function (a) {
    try {
      var u = new URL(String(a).trim());
      return /^https?:$/.test(u.protocol) ? u.origin : '';
    } catch (e) { return ''; }
  }).filter(function (a) { return !!a; });

  function inOuterPage() { return window.parent !== window; }

  /* Sent once to each address on the list. The browser hands a message over
     only if the page around the frame really is on that address. */
  function tellOuter(message) {
    if (!inOuterPage()) return;
    message.psg = MARK;
    OUTER.forEach(function (address) {
      try { window.parent.postMessage(message, address); } catch (e) { /* nothing to do */ }
    });
  }

  function isWhole(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }

  /* A list of one or more games by number, each once: [2], [1, 3], [1, 2, 3]. */
  function isGameList(list) {
    if (!Array.isArray(list) || !list.length || list.length > state.games.length) return false;
    for (var i = 0; i < list.length; i++) {
      if (!isWhole(list[i]) || list[i] < 1 || list[i] > state.games.length || list.indexOf(list[i]) !== i) return false;
    }
    return true;
  }

  function fromOuter(event) {
    if (!inOuterPage() || event.source !== window.parent) return;
    if (OUTER.indexOf(event.origin) === -1) return;
    var data = event.data;
    if (!data || typeof data !== 'object' || data.psg !== MARK) return;

    if (data.type === 'games-done') {
      /* Picking a run up again. Once after loading, and only before any game
         has been started or finished here. The list holds different whole
         numbers of games; all of them may be in it. */
      if (state.doneMessageUsed) return;
      if (state.games.some(function (g) { return g.started || g.done; })) return;
      if (!isGameList(data.done)) return;
      state.doneMessageUsed = true;
      data.done.forEach(function (n) { state.games[n - 1].done = true; });
      render();
    }
  }

  /* ====================================================================== *
   * THE FIGURES OF A FINISHED GAME
   * Read from the game's own marked result. Nothing is worked out again
   * except the minutes used and, for the SFL, the sum of its stages.
   * ====================================================================== */
  function redrockFigures(r) {
    return { score: r.total.score, of: r.total.of, weighted: r.weighted, percentile: r.percentile, late: r.late };
  }
  function seawolfFigures(r) {
    var b = r.benchmark || {};
    return { score: r.summary.decisionsCorrect, of: r.summary.decisionsOf,
             weighted: b.weighted, percentile: b.percentile, late: r.summary.lateAnswers };
  }
  function sflFigures(r) {
    var score = 0, of = 0, late = 0;
    Object.keys(r.phaseTotals).forEach(function (k) { score += r.phaseTotals[k].score; of += r.phaseTotals[k].of; });
    function count(part) { ((part && part.items) || []).forEach(function (it) { if (it.late) late++; }); }
    count(r.onboarding);
    r.days.forEach(function (d) { count(d.explore); count(d.assign); count(d.support); count(d.reflect); });
    return { score: Math.round(score * 100) / 100, of: Math.round(of * 100) / 100,
             weighted: r.weighted, percentile: r.percentile, late: late };
  }
  function figuresOf(g, msg) {
    var f = g.folder === 'redrock' ? redrockFigures(msg.result)
          : g.folder === 'seawolf' ? seawolfFigures(msg.result) : sflFigures(msg.result);
    var limit = msg.timeLimitSeconds, used = Math.min(limit, limit - msg.timeLeftSeconds);
    f.minutes = Math.ceil(Math.max(0, used) / 60);
    function num(v) { return typeof v === 'number' && isFinite(v) ? v : null; }
    return { score: num(f.score), of: num(f.of), weighted: num(f.weighted),
             percentile: num(f.percentile), minutes: num(f.minutes), late: num(f.late) };
  }

  /* ====================================================================== *
   * FULL SCREEN — this frame's own button, the same look as Redrock's.
   * This page is the only owner of full screen: a game's full-screen button
   * asks this page, and this page tells the games whether it is on.
   * ====================================================================== */
  function canFullscreen() {
    return !!(document.documentElement.requestFullscreen && document.fullscreenEnabled);
  }
  function fullscreenIcon() {
    var on = !!document.fullscreenElement;
    return on
      ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6"><path d="M6 1v5H1M10 15v-5h5"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6"><path d="M1 6V1h5M15 10v5h-5"/></svg>';
  }
  function fullscreenButton() {
    return canFullscreen()
      ? '<button class="icon-btn" type="button" data-act="fullscreen" aria-label="Full screen" ' +
        'title="Full screen">' + fullscreenIcon() + '</button>'
      : '';
  }
  function leaveFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) {
      leaveFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }
  function sendFullscreenState(onlyTo) {
    var on = !!document.fullscreenElement;
    state.games.forEach(function (g) {
      if (!g.frame || !g.frame.contentWindow || (onlyTo && onlyTo !== g)) return;
      try { g.frame.contentWindow.postMessage({ type: 'mock-fullscreen-state', on: on }, location.origin); } catch (e) { /* nothing */ }
    });
  }
  document.addEventListener('fullscreenchange', function () {
    sendFullscreenState();
    if (state.phase === 'home') render();
  });

  /* ====================================================================== *
   * THE GAME FRAMES
   * ====================================================================== */
  function openGame(index) {
    var g = state.games[index];
    if (!mayOpen(index)) return;
    if (!g.frame) {
      var f = document.createElement('iframe');
      f.src = g.folder + '/index.html?shell=1';
      f.title = g.title;
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('allow', 'fullscreen');
      f.setAttribute('style', 'border:0;display:block;width:100%;height:100%');
      f.setAttribute('data-game', g.id);
      framesHost.appendChild(f);
      g.frame = f;
    }
    state.current = index;
    state.phase = 'playing';
    render();
    try { g.frame.focus(); } catch (e) { /* nothing */ }
    g.started = true;
    tellOuter({ type: 'game-started', game: index + 1 });   /* again after "Try again": the game before it was dropped */
  }

  function dropFrame(g) {
    if (g.frame && g.frame.parentNode) g.frame.parentNode.removeChild(g.frame);
    g.frame = null;
  }

  /* Messages from the games. Accepted only from this same address and from
     the frame of the game it names. */
  function fromGame(event) {
    if (event.origin !== location.origin) return;
    var data = event.data;
    if (!data || typeof data !== 'object' || typeof data.type !== 'string') return;
    var g = gameById(data.game);
    if (!g || !g.frame || event.source !== g.frame.contentWindow) return;

    if (data.type === 'mock-ready') {
      try { event.source.postMessage({ type: 'mock-ack' }, location.origin); } catch (e) { /* nothing */ }
      sendFullscreenState(g);
      return;
    }
    if (data.type === 'mock-fullscreen') { toggleFullscreen(); return; }

    if (data.type === 'mock-game-finished') {
      if (g.done) return;                     /* only once */
      var figures = figuresOf(g, data);
      g.done = true;
      g.error = null;
      dropFrame(g);                           /* so the game's own result page cannot be reached */
      leaveFullscreen();                      /* the page around the frame lays its panel over it: full screen would hide that */
      state.phase = 'home';
      render();
      figures.type = 'game-finished';
      figures.game = state.games.indexOf(g) + 1;
      tellOuter(figures);
      return;
    }
    if (data.type === 'mock-error') {
      if (g.done) return;
      dropFrame(g);                           /* another game may be started now: nothing of this one may still speak */
      g.error = (data.errors && data.errors.length) ? data.errors.map(String) : ['The game could not start.'];
      state.phase = 'home';
      render();
      tellReady();                            /* so the page around it knows that nothing is being played any more */
    }
  }

  window.addEventListener('message', function (event) {
    if (inOuterPage() && event.source === window.parent) fromOuter(event);
    else fromGame(event);
  });

  /* Leaving during a game loses that game, so the browser is asked to warn.
     Between games and after the last one nothing is lost and nothing asks. */
  window.addEventListener('beforeunload', function (event) {
    if (state.phase !== 'playing') return;
    event.preventDefault();
    event.returnValue = W.leave_warning;
    return event.returnValue;
  });

  /* ====================================================================== *
   * THE ONE SCREEN: THE CARDS
   * ====================================================================== */
  function homeHtml() {
    var cards = state.games.map(function (g, i) {
      var cls = 'game-card', foot;
      if (g.done) {
        cls += ' is-done';
        foot = '<span class="gc-state">' + esc(W.completed) + '</span>';
      } else if (g.comingSoon) {
        cls += ' is-locked';
        foot = '<span class="gc-state">' + esc(W.coming_soon) + '</span>';
      } else if (g.error) {
        cls += ' is-error';
        foot = '<p class="gc-state" style="color:var(--error)">' + esc(W.could_not_load) + '</p>' +
               '<ul class="gc-error">' + g.error.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' +
               '<div style="margin-top:8px"><button class="btn" type="button" data-act="retry" data-i="' + i + '">' + esc(W.try_again) + '</button></div>';
      } else if (!state.ready) {
        foot = '';                            /* for a moment while the frame loads: no button that would do nothing */
      } else {
        cls += ' is-next';
        foot = '<button class="btn" type="button" data-act="play" data-i="' + i + '" aria-label="' + esc(W.start + ': ' + g.title) + '">' + esc(W.start) + '</button>';
      }
      var step = fill(W.game_number || '', { n: i + 1, total: state.games.length });
      return '<div class="' + cls + '" data-card="' + esc(g.id) + '">' +
               (step ? '<span class="gc-step">' + esc(step) + '</span>' : '') +
               '<span class="gc-title">' + esc(g.title) + '</span>' +
               '<span class="gc-time">' + esc(fill(W.minutes, { n: g.minutes })) + '</span>' +
               '<div class="gc-foot">' + foot + '</div>' +
             '</div>';
    }).join('');
    return '<div class="header-bar shell-head"><div class="header-right">' + fullscreenButton() + '</div></div>' +
      '<div class="home"><div class="home-card">' +
        '<h1>' + esc(W.heading) + '</h1>' +
        '<p class="home-intro">' + esc(W.intro) + '</p>' +
        '<div class="game-cards">' + cards + '</div>' +
      '</div></div>';
  }

  function render() {
    document.body.classList.toggle('is-playing', state.phase === 'playing');
    app.innerHTML = state.phase === 'home' ? homeHtml() : '';
    state.games.forEach(function (g, i) {
      if (g.frame) g.frame.classList.toggle('is-visible', state.phase === 'playing' && state.current === i);
    });
  }

  document.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var i = parseInt(el.getAttribute('data-i'), 10);
    event.preventDefault();
    if (act === 'fullscreen') { toggleFullscreen(); return; }
    if (!mayOpen(i)) return;
    if (act === 'play') openGame(i);
    if (act === 'retry') {
      dropFrame(state.games[i]);
      state.games[i].error = null;
      openGame(i);
    }
  });

  /* ====================================================================== *
   * STARTING UP
   *
   * A game with a "content_file" in content/settings.js is looked up first.
   * If the web address says the file is not there, the game is "coming soon"
   * and cannot be opened. If the question itself fails (no connection), the
   * game is taken to be there: its own loading then shows what is wrong.
   * ====================================================================== */
  function lookUp(g) {
    if (!g.contentFile) return Promise.resolve();
    var asked = fetch(g.contentFile, { method: 'HEAD', cache: 'no-store' }).then(function (answer) {
      g.comingSoon = answer.status === 404 || answer.status === 410;
    }).catch(function () { /* taken to be there */ });
    var waited = new Promise(function (resolve) { setTimeout(resolve, 8000); });
    return Promise.race([asked, waited]);
  }

  /* "Ready": sent when the cards can be used, and again when a game could not
     load (then, too, the cards are shown and nothing is being played). */
  function tellReady() {
    var soon = [];
    state.games.forEach(function (g, i) { if (g.comingSoon) soon.push(i + 1); });
    tellOuter({ type: 'shell-ready', games: state.games.length, coming_soon: soon });
  }

  document.title = W.page_title;
  render();
  Promise.all(state.games.map(lookUp)).then(function () {
    state.ready = true;
    render();
    tellReady();
  });
}());
