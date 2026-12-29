// ==UserScript==
// @name            9N Discord
// @description     Bulk delete messages in a Discord channel or DM
// @version         1.2.0
// @author          adler9n
// @namespace       https://github.com/adler9n
// @homepageURL     https://github.com/adler9n
// @supportURL      https://github.com/adler9n
// @match           https://*.discord.com/app
// @match           https://*.discord.com/channels/*
// @match           https://*.discord.com/login
// @license         MIT
// @grant           none
// ==/UserScript==




(function () {
	'use strict';

	/* rollup-plugin-baked-env */
	const VERSION = "1.2.0";

	var uiCss = (`
#n9discord { --bg:#0f1b24; --card:#172835; --deep:#0a141b; --line:#274152; --txt:#eefaf8; --mut:#9fbcc4; --mint:#5eead4; --coral:#ff7a70;
  position: fixed; z-index: 1000; right: 18px; bottom: 98px; width: 860px; max-width: calc(100vw - 36px); height: min(660px, calc(100vh - 120px)); display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box;
  background: var(--bg); color: var(--txt); border: 1px solid var(--line); border-radius: 24px; box-shadow: 0 32px 80px rgba(0,8,14,.65); font: 14px/1.5 "gg sans","Segoe UI",Vazirmatn,system-ui,sans-serif; color-scheme: dark; }
#n9discord * { box-sizing: border-box; }
#n9discord .header { display: flex; align-items: center; gap: 12px; padding: 14px 18px; cursor: grab; }
#n9discord .logo { padding: 4px 10px; border-radius: 10px; background: var(--mint); color: #05201c; font-weight: 900; font-size: 17px; }
#n9discord h3 { margin: 0; font-size: 17px; color: var(--txt); }
#n9discord .spacer { flex: 1; }
#n9discord .window-body { display: flex; flex: 1; min-height: 0; gap: 12px; padding: 0 12px 12px; }
#n9discord .sidebar { width: 290px; flex-shrink: 0; overflow-y: auto; }
#n9discord.hide-sidebar .sidebar { display: none; }
#n9discord details { background: var(--card); border-radius: 16px; margin-bottom: 8px; padding: 0 12px; }
#n9discord summary { cursor: pointer; padding: 12px 2px; font-weight: 700; }
#n9discord details[open] { padding-bottom: 12px; }
#n9discord .field { display: block; margin: 0 0 12px; color: var(--mut); font-size: 12.5px; }
#n9discord .pair { display: flex; gap: 6px; margin-top: 4px; }
#n9discord input:not([type="checkbox"]):not([type="range"]) { flex: 1; width: 100%; min-width: 0; height: 38px; padding: 0 10px; margin-top: 4px; background: var(--deep); color: var(--txt); border: 1px solid var(--line); border-radius: 10px; font-size: 14px; }
#n9discord .pair input:not([type="checkbox"]) { margin-top: 0; }
#n9discord input[type="range"], #n9discord input[type="checkbox"] { accent-color: var(--mint); }
#n9discord input[type="range"] { width: 100%; }
#n9discord .check { display: flex; align-items: center; gap: 8px; margin: 8px 0; color: var(--txt); cursor: pointer; }
#n9discord button { height: 38px; padding: 0 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--txt); font-weight: 700; cursor: pointer; flex-shrink: 0; }
#n9discord button:hover { border-color: var(--mint); }
#n9discord :focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
#n9discord :disabled { display: none; }
#n9discord .main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
#n9discord #logArea { flex: 1; min-height: 0; margin: 0; overflow: auto; padding: 14px; background: var(--deep); border-radius: 16px; font: 12.5px/1.8 Consolas, Menlo, Vazirmatn, monospace; white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
#n9discord .dock { background: var(--card); border-radius: 18px; padding: 12px; }
#n9discord .row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
#n9discord button.go { flex: 1; height: 46px; border: 0; font-size: 16px; background: var(--coral); color: #2a0503; }
#n9discord button.go.halt { background: var(--mint); color: #05201c; }
#n9discord progress { width: 100%; height: 8px; margin-bottom: 10px; border: 0; border-radius: 9px; overflow: hidden; appearance: none; -webkit-appearance: none; background: var(--deep); }
#n9discord progress::-webkit-progress-bar { background: var(--deep); }
#n9discord progress::-webkit-progress-value { background: var(--mint); }
#n9discord progress::-moz-progress-bar { background: var(--mint); }
#n9discord #progressPercent { flex: 1; color: var(--mut); font-size: 12.5px; }
#n9discord .log-debug { color: var(--txt); }
#n9discord .log-verb { color: var(--mut); }
#n9discord .log-info { color: #8fd0ff; }
#n9discord .log-success { color: var(--mint); }
#n9discord .log-warn { color: #ffd479; }
#n9discord .log-error { color: var(--coral); }
#n9discord .log-pause { margin: 6px 0; padding: 8px 12px; border-radius: 12px; background: rgba(143,208,255,.12); color: #8fd0ff; }
#n9discord.redact x:not(:active) { color: transparent !important; background: #2c4657; border-radius: 4px; user-select: none; }
#n9discord.redact [priv] { -webkit-text-security: disc; }
#n9d-btn { position: fixed; right: 18px; bottom: 18px; z-index: 2147483000; width: 66px; height: 66px; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50% 50% 10px 50%; background: var(--brand-9n, #5eead4); color: #05201c !important; box-shadow: 0 12px 30px rgba(0,20,25,.55); }
#n9d-btn svg { width: 30px; height: 30px; }
#n9d-btn:hover { filter: brightness(1.1); }
#n9d-btn.running { background: #ff7a70; }
#n9d-btn progress { display: none; position: absolute; bottom: 7px; width: 38px; height: 5px; }
#n9d-btn.running progress { display: block; }
@media (max-width: 640px) { #n9discord .sidebar { width: 210px; } }
/* ---- emerald glass ---- */
#n9discord textarea { width: 100%; margin-top: 4px; padding: 8px 10px; resize: vertical; background: var(--deep); color: var(--txt); border: 1px solid var(--line); border-radius: 12px; font: inherit; }
#n9discord { --card:rgba(190,255,225,.07); --deep:rgba(2,14,10,.72); --line:rgba(167,243,208,.18); --txt:#f2fff9; --mut:#b4d6c8; --mint:#34f5a4; --coral:#ff7d8c;
  border-radius: 28px; background: radial-gradient(600px 380px at 0% 0%, rgba(52,245,164,.24), transparent 70%), radial-gradient(520px 420px at 100% 100%, rgba(16,185,129,.22), transparent 70%), rgba(7,24,18,.78);
  -webkit-backdrop-filter: blur(30px) saturate(170%); backdrop-filter: blur(30px) saturate(170%); box-shadow: 0 34px 90px rgba(0,12,8,.65), inset 0 1px 0 rgba(255,255,255,.2); }
#n9discord .header { padding: 16px 20px; border-bottom: 1px solid var(--line); margin-bottom: 12px; }
#n9discord .logo { border-radius: 12px; background: linear-gradient(135deg,#8bffcb,#10b981); box-shadow: 0 6px 20px rgba(52,245,164,.4); color: #032417; }
#n9discord h3 { font-size: 18px; font-weight: 800; }
#n9discord details, #n9discord .dock { border: 1px solid var(--line); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
#n9discord details { border-radius: 18px; }
#n9discord details[open] > summary { color: var(--mint); }
#n9discord .field { font-size: 13px; }
#n9discord input:not([type="checkbox"]):not([type="range"]) { border-radius: 12px; }
#n9discord #logArea { border: 1px solid var(--line); border-radius: 20px; font-size: 13px; color: var(--txt); }
#n9discord .dock { border-radius: 22px; }
#n9discord button { border-radius: 999px; transition: transform .15s, filter .15s; }
#n9discord button:hover { transform: translateY(-1px); filter: brightness(1.12); }
#n9discord button.go { height: 50px; background: linear-gradient(135deg,#8bffcb,#22d38b 55%,#10b981); color: #032417; box-shadow: 0 10px 28px rgba(52,245,164,.35); }
#n9discord button.go.halt { background: linear-gradient(135deg,#ffa3ac,#ff6577); color: #2d050b; box-shadow: 0 10px 28px rgba(255,101,119,.35); }
#n9discord progress::-webkit-progress-value { background: linear-gradient(90deg,#10b981,#8bffcb); border-radius: 9px; }
#n9discord.redact x:not(:active) { background: rgba(167,243,208,.16); }
#n9d-btn { border: 1px solid rgba(255,255,255,.5); background: linear-gradient(145deg,#8bffcb,#10b981); color: #032417 !important; box-shadow: 0 12px 34px rgba(52,245,164,.5), inset 0 2px 1px rgba(255,255,255,.5); }
#n9d-btn.running { background: linear-gradient(145deg,#ffa3ac,#ff6577); }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { #n9discord { background: #0a1f18; } }
@media (prefers-reduced-motion: reduce) { #n9discord button { transition: none; } }
/* ---- modern fields ---- */
#n9discord .dates { display: grid; grid-template-columns: 1fr; gap: 2px; }
#n9discord .field input:not([type="checkbox"]):not([type="range"]), #n9discord .field textarea { height: 44px; padding: 0 14px; border-radius: 14px; background: var(--deep); transition: border-color .15s, box-shadow .15s; }
#n9discord .field textarea { height: auto; padding: 10px 14px; }
#n9discord .field input:hover, #n9discord .field textarea:hover { border-color: rgba(52,245,164,.45); }
#n9discord .field input:focus, #n9discord .field textarea:focus { outline: none; border-color: var(--mint); box-shadow: 0 0 0 4px rgba(52,245,164,.16); }
#n9discord .field input[type="date"], #n9discord .field input[type="datetime-local"] { color-scheme: dark; cursor: pointer; font-variant-numeric: tabular-nums; }
#n9discord input::-webkit-calendar-picker-indicator { cursor: pointer; padding: 6px; border-radius: 8px; background-color: rgba(52,245,164,.16); }
#n9discord .field input[type="file"] { height: auto; padding: 6px; border-style: dashed; font-size: 12px; cursor: pointer; }
#n9discord input[type="file"]::file-selector-button { margin-right: 10px; padding: 7px 14px; border: 0; border-radius: 999px; background: var(--mint); color: #032417; font-weight: 700; cursor: pointer; }
#n9discord .check input[type="checkbox"] { appearance: none; -webkit-appearance: none; flex-shrink: 0; position: relative; width: 38px; height: 22px; margin: 0; border: 1px solid var(--line); border-radius: 999px; background: var(--deep); cursor: pointer; transition: background .2s; }
#n9discord .check input[type="checkbox"]::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--mut); transition: transform .2s; }
#n9discord .check input[type="checkbox"]:checked { background: var(--mint); }
#n9discord .check input[type="checkbox"]:checked::after { transform: translateX(16px); background: #032417; }
@media (prefers-reduced-motion: reduce) { #n9discord input, #n9discord input::after { transition: none !important; } }
`);



	var dragCss = (`
[name^="grab-"] { position: absolute; --size: 6px; --corner-size: 16px; --offset: -1px; z-index: 9; }
[name^="grab-"]:hover{ background: rgba(128,128,128,0.1); }
[name="grab-t"] { top: 0px; left: var(--corner-size); right: var(--corner-size); height: var(--size); margin-top: var(--offset); cursor: ns-resize; }
[name="grab-r"] { top: var(--corner-size); bottom: var(--corner-size); right: 0px; width: var(--size); margin-right: var(--offset);
  cursor: ew-resize; }
[name="grab-b"] { bottom: 0px; left: var(--corner-size); right: var(--corner-size); height: var(--size); margin-bottom: var(--offset); cursor: ns-resize; }
[name="grab-l"] { top: var(--corner-size); bottom: var(--corner-size); left: 0px; width: var(--size); margin-left: var(--offset); cursor: ew-resize; }
[name="grab-tl"] { top: 0px; left: 0px; width: var(--corner-size); height: var(--corner-size); margin-top: var(--offset); margin-left: var(--offset); cursor: nwse-resize; }
[name="grab-tr"] { top: 0px; right: 0px; width: var(--corner-size); height: var(--corner-size); margin-top: var(--offset); margin-right: var(--offset); cursor: nesw-resize; }
[name="grab-br"] { bottom: 0px; right: 0px; width: var(--corner-size); height: var(--corner-size); margin-bottom: var(--offset); margin-right: var(--offset); cursor: nwse-resize; }
[name="grab-bl"] { bottom: 0px; left: 0px; width: var(--corner-size); height: var(--corner-size); margin-bottom: var(--offset); margin-left: var(--offset); cursor: nesw-resize; }
`);



	var buttonHtml = (`
<div id="n9d-btn" tabindex="0" role="button" aria-label="Delete Messages" title="Delete Messages with 9N Discord">
    <svg aria-hidden="false" width="24" height="24" viewBox="0 0 24 24">
        <path fill="currentColor" d="M15 3.999V2H9V3.999H3V5.999H21V3.999H15Z"></path>
        <path fill="currentColor" d="M5 6.99902V18.999C5 20.101 5.897 20.999 7 20.999H17C18.103 20.999 19 20.101 19 18.999V6.99902H5ZM11 17H9V11H11V17ZM15 17H13V11H15V17Z"></path>
    </svg>
    <progress></progress>
</div>
`);

	var n9discordTemplate = (`
<div id="n9discord" class="redact" style="display:none;">
  <div class="header"><span class="logo">9N</span><h3>Discord cleaner</h3><div class="spacer"></div><button id="toggleSidebar" type="button">Settings</button><button id="hide" type="button" aria-label="Close">✕</button></div>
  <div class="window-body">
    <div class="sidebar">
<details open><summary>Target</summary>
<div class="field">Author ID<div class="pair"><input id="authorId" type="text" priv><button id="getAuthor" type="button">Me</button></div></div><div class="field">Server ID<div class="pair"><input id="guildId" type="text" priv><button id="getGuild" type="button">Current</button></div></div><div class="field">Channel ID<div class="pair"><input id="channelId" type="text" priv><button id="getChannel" type="button">Current</button></div></div><label class="check"><input id="includeNsfw" type="checkbox" >NSFW channel</label>
</details>
<details ><summary>Filters</summary>
<label class="field">Containing text<input id="search" type="text" priv></label><label class="field">Regular expression<input id="pattern" type="text" priv></label><label class="check"><input id="hasLink" type="checkbox" >Has a link</label><label class="check"><input id="hasFile" type="checkbox" >Has a file</label><label class="check"><input id="includePinned" type="checkbox" >Include pinned</label>
</details>
<details ><summary>Range</summary>
<div class="field">After message ID<div class="pair"><input id="minId" type="text" priv><button id="pickMessageAfter" type="button">Pick</button></div></div><div class="field">Before message ID<div class="pair"><input id="maxId" type="text" priv><button id="pickMessageBefore" type="button">Pick</button></div></div><label class="field">After date<input id="minDate" type="datetime-local" ></label><label class="field">Before date<input id="maxDate" type="datetime-local" ></label>
</details>
<details ><summary>Data archive</summary>
<label class="field">messages/index.json<input id="importJsonInput" type="file" accept=".json"></label>
</details>
<details><summary>Hacked account cleanup</summary>
<div class="dates"><label class="field">From date<input id="spamFrom" type="date"></label><label class="field">To date (empty = today)<input id="spamTo" type="date"></label></div><label class="field">Paste the hacker's text (optional)<textarea id="spamText" rows="4" dir="auto" priv></textarea></label><label class="field">Closed DMs: messages/index.json (optional)<input id="spamIndex" type="file" accept=".json"></label><label class="check"><input id="spamGuilds" type="checkbox" checked>Also scan servers</label><button id="scanSpam" type="button">Find spam</button><div class="field">Change your password first.</div>
</details>
<details ><summary>Advanced</summary>
<label class="field">Search delay: <div id="searchDelayValue" style="display:inline">30000ms</div><input id="searchDelay" type="range" value="30000" min="100" max="60000" step="100"></label><label class="field">Delete delay: <div id="deleteDelayValue" style="display:inline">1000ms</div><input id="deleteDelay" type="range" value="1000" min="50" max="10000" step="50"></label><div class="field">Authorization token<div class="pair"><input id="token" type="text" autocomplete="off" spellcheck="false" priv><button id="getToken" type="button">Fill</button></div></div>
</details>
      <div class="field">9N Discord {{VERSION}} by adler9n</div>
    </div>
    <div class="main">
      <pre id="logArea">Choose a channel with “Current”, then press Delete messages.</pre>
      <div class="dock">
        <progress id="progressBar" style="display:none;"></progress>
        <div class="row"><button id="start" type="button" class="go">Delete messages</button><button id="stop" type="button" class="go halt" disabled>Stop</button><button id="clear" type="button">Clear log</button></div>
        <div class="row"><div id="progressPercent"></div><label class="check"><input id="redact" type="checkbox" checked>Streamer mode</label><label class="check"><input id="autoScroll" type="checkbox" checked>Auto scroll</label></div>
      </div>
    </div>
  </div>
</div>
`);

	const log = {
	  debug() { return logFn ? logFn('debug', arguments) : console.debug.apply(console, arguments); },
	  info() { return logFn ? logFn('info', arguments) : console.info.apply(console, arguments); },
	  verb() { return logFn ? logFn('verb', arguments) : console.log.apply(console, arguments); },
	  warn() { return logFn ? logFn('warn', arguments) : console.warn.apply(console, arguments); },
	  error() { return logFn ? logFn('error', arguments) : console.error.apply(console, arguments); },
	  success() { return logFn ? logFn('success', arguments) : console.info.apply(console, arguments); },
	};

	var logFn; // custom console.log function
	const setLogFn = (fn) => logFn = fn;

	// Helpers
	const wait = async ms => new Promise(done => setTimeout(done, ms));
	const msToHMS = s => `${s / 3.6e6 | 0}h ${(s % 3.6e6) / 6e4 | 0}m ${(s % 6e4) / 1000 | 0}s`;
	const escapeHTML = html => String(html).replace(/[&<"']/g, m => ({ '&': '&amp;', '<': '&lt;', '"': '&quot;', '\'': '&#039;' })[m]);
	const redact = str => `<x>${escapeHTML(str)}</x>`;
	const queryString = params => params.filter(p => p[1] !== undefined).map(p => p[0] + '=' + encodeURIComponent(p[1])).join('&');
	const ask = async msg => new Promise(resolve => setTimeout(() => resolve(window.confirm(msg)), 10));
	const toSnowflake = (date) => /:/.test(date) ? ((new Date(date).getTime() - 1420070400000) * Math.pow(2, 22)) : date;
	const replaceInterpolations = (str, obj, removeMissing = false) => str.replace(/\{\{([\w_]+)\}\}/g, (m, key) => obj[key] || (removeMissing ? '' : m));

	const PREFIX$1 = '[9N DISCORD]';

	/**
	 * Delete all messages in a Discord channel or DM
	 */
	class N9DiscordCore {

	  options = {
	    authToken: null, // Your authorization token
	    authorId: null, // Author of the messages you want to delete
	    guildId: null, // Server were the messages are located
	    channelId: null, // Channel were the messages are located
	    minId: null, // Only delete messages after this, leave blank do delete all
	    maxId: null, // Only delete messages before this, leave blank do delete all
	    content: null, // Filter messages that contains this text content
	    hasLink: null, // Filter messages that contains link
	    hasFile: null, // Filter messages that contains file
	    includeNsfw: null, // Search in NSFW channels
	    includePinned: null, // Delete messages that are pinned
	    pattern: null, // Only delete messages that match the regex (insensitive)
	    searchDelay: null, // Delay each time we fetch for more messages
	    deleteDelay: null, // Delay between each delete operation
	    maxAttempt: 2, // Attempts to delete a single message if it fails
	    askForConfirmation: true,
	  };

	  state = {
	    running: false,
	    delCount: 0,
	    failCount: 0,
	    grandTotal: 0,
	    offset: 0,
	    iterations: 0,

	    _seachResponse: null,
	    _messagesToDelete: [],
	    _skippedMessages: [],
	  };

	  stats = {
	    startTime: new Date(), // start time
	    throttledCount: 0, // how many times you have been throttled
	    throttledTotalTime: 0, // the total amount of time you spent being throttled
	    lastPing: null, // the most recent ping
	    avgPing: null, // average ping used to calculate the estimated remaining time
	    etr: 0,
	  };

	  // events
	  onStart = undefined;
	  onProgress = undefined;
	  onStop = undefined;

	  resetState() {
	    this.state = {
	      running: false,
	      delCount: 0,
	      failCount: 0,
	      grandTotal: 0,
	      offset: 0,
	      iterations: 0,

	      _seachResponse: null,
	      _messagesToDelete: [],
	      _skippedMessages: [],
	    };

	    this.options.askForConfirmation = true;
	  }

	  /** Automate the deletion process of multiple channels */
	  async runBatch(queue) {
	    if (this.state.running) return log.error('Already running!');

	    log.info(`Runnning batch with queue of ${queue.length} jobs`);
	    for (let i = 0; i < queue.length; i++) {
	      const job = queue[i];
	      log.info('Starting job...', `(${i + 1}/${queue.length})`);

	      // set options
	      this.options = {
	        ...this.options, // keep current options
	        ...job, // override with options for that job
	      };

	      await this.run(true);
	      if (!this.state.running) break;

	      log.info('Job ended.', `(${i + 1}/${queue.length})`);
	      this.resetState();
	      this.options.askForConfirmation = false;
	      this.state.running = true; // continue running
	    }

	    log.info('Batch finished.');
	    this.state.running = false;
	  }

	  /** Start the deletion process */
	  async run(isJob = false) {
	    if (this.state.running && !isJob) return log.error('Already running!');

	    this.state.running = true;
	    this.stats.startTime = new Date();

	    log.success(`\nStarted at ${this.stats.startTime.toLocaleString()}`);
	    log.debug(
	      `authorId = "${redact(this.options.authorId)}"`,
	      `guildId = "${redact(this.options.guildId)}"`,
	      `channelId = "${redact(this.options.channelId)}"`,
	      `minId = "${redact(this.options.minId)}"`,
	      `maxId = "${redact(this.options.maxId)}"`,
	      `hasLink = ${!!this.options.hasLink}`,
	      `hasFile = ${!!this.options.hasFile}`,
	    );

	    if (this.onStart) this.onStart(this.state, this.stats);

	    do {
	      this.state.iterations++;

	      log.verb('Fetching messages...');
	      // Search messages
	      await this.search();

	      // Process results and find which messages should be deleted
	      await this.filterResponse();

	      log.verb(
	        `Grand total: ${this.state.grandTotal}`,
	        `(Messages in current page: ${this.state._seachResponse.messages.length}`,
	        `To be deleted: ${this.state._messagesToDelete.length}`,
	        `Skipped: ${this.state._skippedMessages.length})`,
	        `offset: ${this.state.offset}`
	      );
	      this.printStats();

	      // Calculate estimated time
	      this.calcEtr();
	      log.verb(`Estimated time remaining: ${msToHMS(this.stats.etr)}`);

	      // if there are messages to delete, delete them
	      if (this.state._messagesToDelete.length > 0) {

	        if (await this.confirm() === false) {
	          this.state.running = false; // break out of a job
	          break; // immmediately stop this iteration
	        }

	        await this.deleteMessagesFromList();
	      }
	      else if (this.state._skippedMessages.length > 0) {
	        // There are stuff, but nothing to delete (example a page full of system messages)
	        // check next page until we see a page with nothing in it (end of results).
	        const oldOffset = this.state.offset;
	        this.state.offset += this.state._skippedMessages.length;
	        log.verb('There\'s nothing we can delete on this page, checking next page...');
	        log.verb(`Skipped ${this.state._skippedMessages.length} out of ${this.state._seachResponse.messages.length} in this page.`, `(Offset was ${oldOffset}, ajusted to ${this.state.offset})`);
	      }
	      else {
	        log.verb('Ended because API returned an empty page.');
	        log.verb('[End state]', this.state);
	        if (isJob) break; // break without stopping if this is part of a job
	        this.state.running = false;
	      }

	      // wait before next page (fix search page not updating fast enough)
	      log.verb(`Waiting ${(this.options.searchDelay / 1000).toFixed(2)}s before next page...`);
	      await wait(this.options.searchDelay);

	    } while (this.state.running);

	    this.stats.endTime = new Date();
	    log.success(`Ended at ${this.stats.endTime.toLocaleString()}! Total time: ${msToHMS(this.stats.endTime.getTime() - this.stats.startTime.getTime())}`);
	    this.printStats();
	    log.debug(`Deleted ${this.state.delCount} messages, ${this.state.failCount} failed.\n`);

	    if (this.onStop) this.onStop(this.state, this.stats);
	  }

	  stop() {
	    this.state.running = false;
	    if (this.onStop) this.onStop(this.state, this.stats);
	  }

	  /** Calculate the estimated time remaining based on the current stats */
	  calcEtr() {
	    this.stats.etr = (this.options.searchDelay * Math.round(this.state.grandTotal / 25)) + ((this.options.deleteDelay + this.stats.avgPing) * this.state.grandTotal);
	  }

	  /** As for confirmation in the beggining process */
	  async confirm() {
	    if (!this.options.askForConfirmation) return true;

	    log.verb('Waiting for your confirmation...');
	    const preview = this.state._messagesToDelete.map(m => `${m.author.username}#${m.author.discriminator}: ${m.attachments.length ? '[ATTACHMENTS]' : m.content}`).join('\n');

	    const answer = await ask(
	      `Do you want to delete ~${this.state.grandTotal} messages? (Estimated time: ${msToHMS(this.stats.etr)})` +
	      '(The actual number of messages may be less, depending if you\'re using filters to skip some messages)' +
	      '\n\n---- Preview ----\n' +
	      preview
	    );

	    if (!answer) {
	      log.error('Aborted by you!');
	      return false;
	    }
	    else {
	      log.verb('OK');
	      this.options.askForConfirmation = false; // do not ask for confirmation again on the next request
	      return true;
	    }
	  }

	  async search() {
	    let API_SEARCH_URL;
	    if (this.options.guildId === '@me') API_SEARCH_URL = `https://discord.com/api/v9/channels/${this.options.channelId}/messages/`; // DMs
	    else API_SEARCH_URL = `https://discord.com/api/v9/guilds/${this.options.guildId}/messages/`; // Server

	    let resp;
	    try {
	      this.beforeRequest();
	      resp = await fetch(API_SEARCH_URL + 'search?' + queryString([
	        ['author_id', this.options.authorId || undefined],
	        ['channel_id', (this.options.guildId !== '@me' ? this.options.channelId : undefined) || undefined],
	        ['min_id', this.options.minId ? toSnowflake(this.options.minId) : undefined],
	        ['max_id', this.options.maxId ? toSnowflake(this.options.maxId) : undefined],
	        ['sort_by', 'timestamp'],
	        ['sort_order', 'desc'],
	        ['offset', this.state.offset],
	        ['has', this.options.hasLink ? 'link' : undefined],
	        ['has', this.options.hasFile ? 'file' : undefined],
	        ['content', this.options.content || undefined],
	        ['include_nsfw', this.options.includeNsfw ? true : undefined],
	      ]), {
	        headers: {
	          'Authorization': this.options.authToken,
	        }
	      });
	      this.afterRequest();
	    } catch (err) {
	      this.state.running = false;
	      log.error('Search request threw an error:', err);
	      throw err;
	    }

	    // not indexed yet
	    if (resp.status === 202) {
	      let w = (await resp.json()).retry_after * 1000;
	      w = w || this.options.searchDelay; // Fix retry_after 0
	      this.stats.throttledCount++;
	      this.stats.throttledTotalTime += w;
	      await pauseNotice(w, 'Discord is still preparing this search');
	      return await this.search();
	    }

	    if (!resp.ok) {
	      // searching messages too fast
	      if (resp.status === 429) {
	        let w = (await resp.json()).retry_after * 1000;
	        w = w || this.options.searchDelay; // Fix retry_after 0

	        this.stats.throttledCount++;
	        this.stats.throttledTotalTime += w;
	        this.options.searchDelay += w; // increase delay
	        w = this.options.searchDelay;
	        await pauseNotice(w * 2);
	        return await this.search();
	      }
	      else {
	        this.state.running = false;
	        log.error(`Error searching messages, API responded with status ${resp.status}!\n`, await resp.json());
	        throw resp;
	      }
	    }
	    const data = await resp.json();
	    this.state._seachResponse = data;
	    console.log(PREFIX$1, 'search', data);
	    return data;
	  }

	  async filterResponse() {
	    const data = this.state._seachResponse;

	    // the search total will decrease as we delete stuff
	    const total = data.total_results;
	    if (total > this.state.grandTotal) this.state.grandTotal = total;

	    // search returns messages near the the actual message, only get the messages we searched for.
	    const discoveredMessages = data.messages.map(convo => convo.find(message => message.hit === true));

	    // we can only delete some types of messages, system messages are not deletable.
	    let messagesToDelete = discoveredMessages;
	    messagesToDelete = messagesToDelete.filter(msg => msg.type === 0 || (msg.type >= 6 && msg.type <= 21));
	    messagesToDelete = messagesToDelete.filter(msg => msg.pinned ? this.options.includePinned : true);

	    // custom filter of messages
	    try {
	      const regex = new RegExp(this.options.pattern, 'i');
	      messagesToDelete = messagesToDelete.filter(msg => regex.test(msg.content));
	    } catch (e) {
	      log.warn('Ignoring RegExp because pattern is malformed!', e);
	    }

	    // create an array containing everything we skipped. (used to calculate offset for next searches)
	    const skippedMessages = discoveredMessages.filter(msg => !messagesToDelete.find(m => m.id === msg.id));

	    this.state._messagesToDelete = messagesToDelete;
	    this.state._skippedMessages = skippedMessages;

	    console.log(PREFIX$1, 'filterResponse', this.state);
	  }

	  async deleteMessagesFromList() {
	    for (let i = 0; i < this.state._messagesToDelete.length; i++) {
	      const message = this.state._messagesToDelete[i];
	      if (!this.state.running) return log.error('Stopped by you!');

	      log.debug(
	        // `${((this.state.delCount + 1) / this.state.grandTotal * 100).toFixed(2)}%`,
	        `[${this.state.delCount + 1}/${this.state.grandTotal}] ` +
	        `<sup>${new Date(message.timestamp).toLocaleString()}</sup> ` +
	        `<b>${redact(message.author.username + '#' + message.author.discriminator)}</b>` +
	        `: <i>${redact(message.content).replace(/\n/g, '↵')}</i>` +
	        (message.attachments.length ? redact(JSON.stringify(message.attachments)) : ''),
	        `<sup>{ID:${redact(message.id)}}</sup>`
	      );

	      // Delete a single message (with retry)
	      let attempt = 0;
	      while (attempt < this.options.maxAttempt) {
	        const result = await this.deleteMessage(message);

	        if (result === 'RETRY') {
	          attempt++;
	          log.verb(`Retrying in ${this.options.deleteDelay}ms... (${attempt}/${this.options.maxAttempt})`);
	          await wait(this.options.deleteDelay);
	        }
	        else break;
	      }

	      this.calcEtr();
	      if (this.onProgress) this.onProgress(this.state, this.stats);

	      await wait(this.options.deleteDelay);
	    }
	  }

	  async deleteMessage(message) {
	    const API_DELETE_URL = `https://discord.com/api/v9/channels/${message.channel_id}/messages/${message.id}`;
	    let resp;
	    try {
	      this.beforeRequest();
	      resp = await fetch(API_DELETE_URL, {
	        method: 'DELETE',
	        headers: {
	          'Authorization': this.options.authToken,
	        },
	      });
	      this.afterRequest();
	    } catch (err) {
	      // no response error (e.g. network error)
	      log.error('Delete request throwed an error:', err);
	      log.verb('Related object:', redact(JSON.stringify(message)));
	      this.state.failCount++;
	      return 'FAILED';
	    }

	    if (!resp.ok) {
	      if (resp.status === 429) {
	        // deleting messages too fast
	        const w = (await resp.json()).retry_after * 1000;
	        this.stats.throttledCount++;
	        this.stats.throttledTotalTime += w;
	        this.options.deleteDelay = w; // increase delay
	        await pauseNotice(w * 2);
	        return 'RETRY';
	      } else {
	        const body = await resp.text();

	        try {
	          const r = JSON.parse(body);

	          if (resp.status === 400 && r.code === 50083) {
	            // 400 can happen if the thread is archived (code=50083)
	            // in this case we need to "skip" this message from the next search
	            // otherwise it will come up again in the next page (and fail to delete again)
	            log.warn('Error deleting message (Thread is archived). Will increment offset so we don\'t search this in the next page...');
	            this.state.offset++;
	            this.state.failCount++;
	            return 'FAIL_SKIP'; // Failed but we will skip it next time
	          }

	          log.error(`Error deleting message, API responded with status ${resp.status}!`, r);
	          log.verb('Related object:', redact(JSON.stringify(message)));
	          this.state.failCount++;
	          return 'FAILED';
	        } catch (e) {
	          log.error(`Fail to parse JSON. API responded with status ${resp.status}!`, body);
	          this.state.failCount++;
	          return 'FAILED';
	        }
	      }
	    }

	    this.state.delCount++;
	    return 'OK';
	  }

	  #beforeTs = 0; // used to calculate latency
	  beforeRequest() {
	    this.#beforeTs = Date.now();
	  }
	  afterRequest() {
	    this.stats.lastPing = (Date.now() - this.#beforeTs);
	    this.stats.avgPing = this.stats.avgPing > 0 ? (this.stats.avgPing * 0.9) + (this.stats.lastPing * 0.1) : this.stats.lastPing;
	  }

	  printStats() {
	    log.verb(
	      `Delete delay: ${this.options.deleteDelay}ms, Search delay: ${this.options.searchDelay}ms`,
	      `Last Ping: ${this.stats.lastPing}ms, Average Ping: ${this.stats.avgPing | 0}ms`,
	    );
	    log.verb(
	      `Rate Limited: ${this.stats.throttledCount} times.`,
	      `Total time throttled: ${msToHMS(this.stats.throttledTotalTime)}.`
	    );
	  }
	}

	const MOVE = 0;
	const RESIZE_T = 1;
	const RESIZE_B = 2;
	const RESIZE_L = 4;
	const RESIZE_R = 8;
	const RESIZE_TL = RESIZE_T + RESIZE_L;
	const RESIZE_TR = RESIZE_T + RESIZE_R;
	const RESIZE_BL = RESIZE_B + RESIZE_L;
	const RESIZE_BR = RESIZE_B + RESIZE_R;

	/**
	 * Make an element draggable/resizable
	 */
	class DragResize {
	  constructor({ elm, moveHandle, options }) {
	    this.options = defaultArgs({
	      enabledDrag: true,
	      enabledResize: true,
	      minWidth: 200,
	      maxWidth: Infinity,
	      minHeight: 100,
	      maxHeight: Infinity,
	      dragAllowX: true,
	      dragAllowY: true,
	      resizeAllowX: true,
	      resizeAllowY: true,
	      draggingClass: 'drag',
	      useMouseEvents: true,
	      useTouchEvents: true,
	      createHandlers: true,
	    }, options);
	    Object.assign(this, options);
	    options = undefined;

	    elm.style.position = 'fixed';

	    this.drag_m = new Draggable(elm, moveHandle, MOVE, this.options);

	    if (this.options.createHandlers) {
	      this.el_t = createElement('div', { name: 'grab-t' }, elm);
	      this.drag_t = new Draggable(elm, this.el_t, RESIZE_T, this.options);
	      this.el_r = createElement('div', { name: 'grab-r' }, elm);
	      this.drag_r = new Draggable(elm, this.el_r, RESIZE_R, this.options);
	      this.el_b = createElement('div', { name: 'grab-b' }, elm);
	      this.drag_b = new Draggable(elm, this.el_b, RESIZE_B, this.options);
	      this.el_l = createElement('div', { name: 'grab-l' }, elm);
	      this.drag_l = new Draggable(elm, this.el_l, RESIZE_L, this.options);
	      this.el_tl = createElement('div', { name: 'grab-tl' }, elm);
	      this.drag_tl = new Draggable(elm, this.el_tl, RESIZE_TL, this.options);
	      this.el_tr = createElement('div', { name: 'grab-tr' }, elm);
	      this.drag_tr = new Draggable(elm, this.el_tr, RESIZE_TR, this.options);
	      this.el_br = createElement('div', { name: 'grab-br' }, elm);
	      this.drag_br = new Draggable(elm, this.el_br, RESIZE_BR, this.options);
	      this.el_bl = createElement('div', { name: 'grab-bl' }, elm);
	      this.drag_bl = new Draggable(elm, this.el_bl, RESIZE_BL, this.options);
	    }
	  }
	}

	class Draggable {
	  constructor(targetElm, handleElm, op, options) {
	    Object.assign(this, options);
	    options = undefined;

	    this._targetElm = targetElm;
	    this._handleElm = handleElm;

	    let vw = window.innerWidth;
	    let vh = window.innerHeight;
	    let initialX, initialY, initialT, initialL, initialW, initialH;

	    const clamp = (value, min, max) => value < min ? min : value > max ? max : value;

	    const moveOp = (x, y) => {
	      const deltaX = (x - initialX);
	      const deltaY = (y - initialY);
	      const t = clamp(initialT + deltaY, 0, vh - initialH);
	      const l = clamp(initialL + deltaX, 0, vw - initialW);
	      this._targetElm.style.top = t + 'px';
	      this._targetElm.style.left = l + 'px';
	    };

	    const resizeOp = (x, y) => {
	      x = clamp(x, 0, vw);
	      y = clamp(y, 0, vh);
	      const deltaX = (x - initialX);
	      const deltaY = (y - initialY);
	      const resizeDirX = (op & RESIZE_L) ? -1 : 1;
	      const resizeDirY = (op & RESIZE_T) ? -1 : 1;
	      const deltaXMax = (this.maxWidth - initialW);
	      const deltaXMin = (this.minWidth - initialW);
	      const deltaYMax = (this.maxHeight - initialH);
	      const deltaYMin = (this.minHeight - initialH);
	      const t = initialT + clamp(deltaY * resizeDirY, deltaYMin, deltaYMax) * resizeDirY;
	      const l = initialL + clamp(deltaX * resizeDirX, deltaXMin, deltaXMax) * resizeDirX;
	      const w = initialW + clamp(deltaX * resizeDirX, deltaXMin, deltaXMax);
	      const h = initialH + clamp(deltaY * resizeDirY, deltaYMin, deltaYMax);
	      if (op & RESIZE_T) { // resize ↑
	        this._targetElm.style.top = t + 'px';
	        this._targetElm.style.height = h + 'px';
	      }
	      if (op & RESIZE_B) { // resize ↓
	        this._targetElm.style.height = h + 'px';
	      }
	      if (op & RESIZE_L) { // resize ←
	        this._targetElm.style.left = l + 'px';
	        this._targetElm.style.width = w + 'px';
	      }
	      if (op & RESIZE_R) { // resize →
	        this._targetElm.style.width = w + 'px';
	      }
	    };

	    let operation = op === MOVE ? moveOp : resizeOp;

	    function dragStartHandler(e) {
	      const touch = e.type === 'touchstart';
	      if ((e.buttons === 1 || e.which === 1) || touch) {
	        e.preventDefault();
	        const x = touch ? e.touches[0].clientX : e.clientX;
	        const y = touch ? e.touches[0].clientY : e.clientY;
	        initialX = x;
	        initialY = y;
	        vw = window.innerWidth;
	        vh = window.innerHeight;
	        initialT = this._targetElm.offsetTop;
	        initialL = this._targetElm.offsetLeft;
	        initialW = this._targetElm.clientWidth;
	        initialH = this._targetElm.clientHeight;
	        if (this.useMouseEvents) {
	          document.addEventListener('mousemove', this._dragMoveHandler);
	          document.addEventListener('mouseup', this._dragEndHandler);
	        }
	        if (this.useTouchEvents) {
	          document.addEventListener('touchmove', this._dragMoveHandler, { passive: false });
	          document.addEventListener('touchend', this._dragEndHandler);
	        }
	        this._targetElm.classList.add(this.draggingClass);
	      }
	    }

	    function dragMoveHandler(e) {
	      e.preventDefault();
	      let x, y;
	      const touch = e.type === 'touchmove';
	      if (touch) {
	        const t = e.touches[0];
	        x = t.clientX;
	        y = t.clientY;
	      } else { //mouse
	        // If the button is not down, dispatch a "fake" mouse up event, to stop listening to mousemove
	        // This happens when the mouseup is not captured (outside the browser)
	        if ((e.buttons || e.which) !== 1) {
	          this._dragEndHandler();
	          return;
	        }
	        x = e.clientX;
	        y = e.clientY;
	      }
	      // perform drag / resize operation
	      operation(x, y);
	    }

	    function dragEndHandler(e) {
	      if (this.useMouseEvents) {
	        document.removeEventListener('mousemove', this._dragMoveHandler);
	        document.removeEventListener('mouseup', this._dragEndHandler);
	      }
	      if (this.useTouchEvents) {
	        document.removeEventListener('touchmove', this._dragMoveHandler);
	        document.removeEventListener('touchend', this._dragEndHandler);
	      }
	      this._targetElm.classList.remove(this.draggingClass);
	    }

	    // We need to bind the handlers to this instance
	    this._dragStartHandler = dragStartHandler.bind(this);
	    this._dragMoveHandler = dragMoveHandler.bind(this);
	    this._dragEndHandler = dragEndHandler.bind(this);

	    this.enable();
	  }

	  /** Turn on the drag and drop of the instance */
	  enable() {
	    this.destroy(); // prevent events from getting binded twice
	    if (this.useMouseEvents) this._handleElm.addEventListener('mousedown', this._dragStartHandler);
	    if (this.useTouchEvents) this._handleElm.addEventListener('touchstart', this._dragStartHandler, { passive: false });
	  }

	  /** Teardown all events bound to the document and elements. You can resurrect this instance by calling enable() */
	  destroy() {
	    this._targetElm.classList.remove(this.draggingClass);
	    if (this.useMouseEvents) {
	      this._handleElm.removeEventListener('mousedown', this._dragStartHandler);
	      document.removeEventListener('mousemove', this._dragMoveHandler);
	      document.removeEventListener('mouseup', this._dragEndHandler);
	    }
	    if (this.useTouchEvents) {
	      this._handleElm.removeEventListener('touchstart', this._dragStartHandler);
	      document.removeEventListener('touchmove', this._dragMoveHandler);
	      document.removeEventListener('touchend', this._dragEndHandler);
	    }
	  }
	}

	function createElement(tag='div', attrs, parent) {
	  const elm = document.createElement(tag);
	  if (attrs) Object.entries(attrs).forEach(([k, v]) => elm.setAttribute(k, v));
	  if (parent) parent.appendChild(elm);
	  return elm;
	}

	function defaultArgs(defaults, options) {
	  function isObj(x) { return x !== null && typeof x === 'object'; }
	  function hasOwn(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
	  if (isObj(options)) for (let prop in defaults) {
	    if (hasOwn(defaults, prop) && hasOwn(options, prop) && options[prop] !== undefined) {
	      if (isObj(defaults[prop])) defaultArgs(defaults[prop], options[prop]);
	      else defaults[prop] = options[prop];
	    }
	  }
	  return defaults;
	}

	function createElm(html) {
	  const temp = document.createElement('div');
	  temp.innerHTML = html;
	  return temp.removeChild(temp.firstElementChild);
	}

	function insertCss(css) {
	  const style = document.createElement('style');
	  style.appendChild(document.createTextNode(css));
	  document.head.appendChild(style);
	  return style;
	}

	const messagePickerCss = `
body.n9discord-pick-message [data-list-id="chat-messages"] {
  background-color: var(--background-secondary-alt);
  box-shadow: inset 0 0 0px 2px var(--button-outline-brand-border);
}

body.n9discord-pick-message [id^="message-content-"]:hover {
  cursor: pointer;
  cursor: cell;
  background: var(--background-message-automod-hover);
}
body.n9discord-pick-message [id^="message-content-"]:hover::after {
  position: absolute;
  top: calc(50% - 11px);
  left: 4px;
  z-index: 1;
  width: 65px;
  height: 22px;
  line-height: 22px;
  font-family: var(--font-display);
  background-color: var(--button-secondary-background);
  color: var(--header-secondary);
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  text-align: center;
  border-radius: 3px;
  content: 'This 👉';
}
body.n9discord-pick-message.before [id^="message-content-"]:hover::after {
  content: 'Before 👆';
}
body.n9discord-pick-message.after [id^="message-content-"]:hover::after {
  content: 'After 👇';
}
`;

	const messagePicker = {
	  init() {
	    insertCss(messagePickerCss);
	  },
	  grab(auxiliary) {
	    return new Promise((resolve, reject) => {
	      document.body.classList.add('n9discord-pick-message');
	      if (auxiliary) document.body.classList.add(auxiliary);
	      function clickHandler(e) {
	        const message = e.target.closest('[id^="message-content-"]');
	        if (message) {
	          e.preventDefault();
	          e.stopPropagation();
	          e.stopImmediatePropagation();
	          if (auxiliary) document.body.classList.remove(auxiliary);
	          document.body.classList.remove('n9discord-pick-message');
	          document.removeEventListener('click', clickHandler);
	          try {
	            resolve(message.id.match(/message-content-(\d+)/)[1]);
	          } catch (e) {
	            resolve(null);
	          }
	        }
	      }
	      document.addEventListener('click', clickHandler);
	    });
	  }
	};
	window.messagePicker = messagePicker;

	function getToken() {
	  window.dispatchEvent(new Event('beforeunload'));
	  const LS = document.body.appendChild(document.createElement('iframe')).contentWindow.localStorage;
	  try {
	    return JSON.parse(LS.token);
	  } catch {
	    log.info('Could not automatically detect Authorization Token in local storage!');
	    log.info('Attempting to grab token using webpack');
	    return (window.webpackChunkdiscord_app.push([[''], {}, e => { window.m = []; for (let c in e.c) window.m.push(e.c[c]); }]), window.m).find(m => m?.exports?.default?.getToken !== void 0).exports.default.getToken();
	  }
	}

	function getAuthorId() {
	  const LS = document.body.appendChild(document.createElement('iframe')).contentWindow.localStorage;
	  return JSON.parse(LS.user_id_cache);
	}

	function getGuildId() {
	  const m = location.href.match(/channels\/([\w@]+)\/(\d+)/);
	  if (m) return m[1];
	  else alert('Could not find the Guild ID!\nPlease make sure you are on a Server or DM.');
	}

	function getChannelId() {
	  const m = location.href.match(/channels\/([\w@]+)\/(\d+)/);
	  if (m) return m[2];
	  else alert('Could not find the Channel ID!\nPlease make sure you are on a Channel or DM.');
	}

	function fillToken() {
	  try {
	    return getToken();
	  } catch (err) {
	    log.verb(err);
	    log.error('Could not automatically detect Authorization Token!');
	    log.info('Please make sure 9N Discord is up to date');
	    log.debug('Alternatively, you can try entering a Token manually in the "Advanced Settings" section.');
	  }
	  return '';
	}

	const PREFIX = '[9N DISCORD]';

	// -------------------------- User interface ------------------------------- //

	// links
	const HOME = 'https://github.com/adler9n';

	const n9Core = new N9DiscordCore();
	messagePicker.init();

	const ui = {
	  n9discordWindow: null,
	  n9discordBtn: null,
	  logArea: null,
	  autoScroll: null,

	  // progress handler
	  progressMain: null,
	  progressIcon: null,
	  percent: null,
	};
	const $ = s => ui.n9discordWindow.querySelector(s);

	function initUI() {



	  insertCss(dragCss);
	  insertCss(uiCss);


	  // create n9discord window
	  const n9discordUI = replaceInterpolations(n9discordTemplate, {
	    VERSION,
	    HOME,
	  });
	  ui.n9discordWindow = createElm(n9discordUI);
	  document.body.appendChild(ui.n9discordWindow);

	  // enable drag and resize on n9discord window
	  new DragResize({ elm: ui.n9discordWindow, moveHandle: $('.header') });

	  // create n9discord Trash icon
	  ui.n9discordBtn = createElm(buttonHtml);
	  ui.n9discordBtn.onclick = toggleWindow;
	  function findToolbar() {
	    return document.querySelector('#app-mount [class*="upperContainer"] [class*="toolbar"]')
	      || document.querySelector('#app-mount [class*="toolbar_"]')
	      || document.querySelector('#app-mount [class*="-toolbar"]');
	  }
	  function mountBtn() {
	    const toolbar = null; // always show the big floating button
	    const target = toolbar || document.body; // fallback: floating button, works even if Discord renames classes
	    if (ui.n9discordBtn.parentElement === target) return;
	    ui.n9discordBtn.classList.toggle('floating', !toolbar);
	    target.appendChild(ui.n9discordBtn);
	  }
	  mountBtn();
	  // watch for changes and re-mount button if necessary
	  let observerThrottle = null;
	  const observer = new MutationObserver(() => {
	    if (observerThrottle) return;
	    observerThrottle = setTimeout(() => {
	      observerThrottle = null;
	      mountBtn();
	    }, 1000);
	  });
	  observer.observe(document.body, { childList: true, subtree: true });

	  function toggleWindow() {
	    if (ui.n9discordWindow.style.display !== 'none') {
	      ui.n9discordWindow.style.display = 'none';
	      ui.n9discordBtn.style.color = 'var(--interactive-normal)';
	    }
	    else {
	      ui.n9discordWindow.style.display = '';
	      ui.n9discordBtn.style.color = 'var(--interactive-active)';
	    }
	  }

	  // cached elements
	  ui.logArea = $('#logArea');
	  ui.autoScroll = $('#autoScroll');
	  ui.progressMain = $('#progressBar');
	  ui.progressIcon = ui.n9discordBtn.querySelector('progress');
	  ui.percent = $('#progressPercent');

	  // register event listeners
	  $('#hide').onclick = toggleWindow;
	  $('#toggleSidebar').onclick = ()=> ui.n9discordWindow.classList.toggle('hide-sidebar');
	  $('button#start').onclick = startAction;
	  $('button#stop').onclick = stopAction;
	  $('button#scanSpam').onclick = scanSpam;
	  ui.n9discordWindow.querySelectorAll('input[type="date"], input[type="datetime-local"]').forEach(el => el.onclick = () => el.showPicker?.());
	  $('button#clear').onclick = () => ui.logArea.innerHTML = '';
	  $('button#getAuthor').onclick = () => $('input#authorId').value = getAuthorId();
	  $('button#getGuild').onclick = () => {
	    const guildId = $('input#guildId').value = getGuildId();
	    if (guildId === '@me') $('input#channelId').value = getChannelId();
	  };
	  $('button#getChannel').onclick = () => {
	    $('input#channelId').value = getChannelId();
	    $('input#guildId').value = getGuildId();
	  };
	  $('#redact').onchange = () => {
	    const b = ui.n9discordWindow.classList.toggle('redact');
	    if (b) alert('This mode will attempt to hide personal information, so you can screen share / take screenshots.\nAlways double check you are not sharing sensitive information!');
	  };
	  $('#pickMessageAfter').onclick = async () => {
	    alert('Select a message on the chat.\nThe message below it will be deleted.');
	    toggleWindow();
	    const id = await messagePicker.grab('after');
	    if (id) $('input#minId').value = id;
	    toggleWindow();
	  };
	  $('#pickMessageBefore').onclick = async () => {
	    alert('Select a message on the chat.\nThe message above it will be deleted.');
	    toggleWindow();
	    const id = await messagePicker.grab('before');
	    if (id) $('input#maxId').value = id;
	    toggleWindow();
	  };
	  $('button#getToken').onclick = () => $('input#token').value = fillToken();

	  // sync delays
	  $('input#searchDelay').onchange = (e) => {
	    const v = parseInt(e.target.value);
	    if (v) n9Core.options.searchDelay = v;
	  };
	  $('input#deleteDelay').onchange = (e) => {
	    const v = parseInt(e.target.value);
	    if (v) n9Core.options.deleteDelay = v;
	  };

	  $('input#searchDelay').addEventListener('input', (event) => {
	    $('div#searchDelayValue').textContent = event.target.value + 'ms';
	  });
	  $('input#deleteDelay').addEventListener('input', (event) => {
	    $('div#deleteDelayValue').textContent = event.target.value + 'ms';
	  });

	  // import json
	  const fileSelection = $('input#importJsonInput');
	  fileSelection.onchange = async () => {
	    const files = fileSelection.files;

	    // No files added
	    if (files.length === 0) return log.warn('No file selected.');

	    // Get channel id field to set it later
	    const channelIdField = $('input#channelId');

	    // Force the guild id to be ourself (@me)
	    const guildIdField = $('input#guildId');
	    guildIdField.value = '@me';

	    // Set author id in case its not set already
	    $('input#authorId').value = getAuthorId();
	    try {
	      const file = files[0];
	      const text = await file.text();
	      const json = JSON.parse(text);
	      const channelIds = Object.keys(json);
	      channelIdField.value = channelIds.join(',');
	      log.info(`Loaded ${channelIds.length} channels.`);
	    } catch(err) {
	      log.error('Error parsing file!', err);
	    }
	  };

	  // redirect console logs to inside the window after setting up the UI
	  setLogFn(printLog);

	  setupN9DiscordCore();
	}

	function printLog(type = '', args) {
	  ui.logArea.insertAdjacentHTML('beforeend', `<div class="log log-${type}">${Array.from(args).map(o => typeof o === 'object' ? JSON.stringify(o, o instanceof Error && Object.getOwnPropertyNames(o)) : o).join('\t')}</div>`);
	  if (ui.autoScroll.checked) ui.logArea.querySelector('div:last-child').scrollIntoView(false);
	  if (type==='error') console.error(PREFIX, ...Array.from(args));
	}

	// One calm line with a countdown, reused for every Discord pause, so it does not look like a crash
	async function pauseNotice(ms, reason = 'Discord limits how fast this can go') {
	  let line = ui.logArea.querySelector('.log-pause');
	  if (!line) line = createElement('div', { class: 'log log-pause' });
	  ui.logArea.appendChild(line);
	  if (ui.autoScroll.checked) line.scrollIntoView(false);
	  for (let left = Math.ceil(ms / 1000); left > 0; left--) {
	    line.textContent = `⏳ ${reason}. Continuing in ${left}s. This is normal, nothing is broken.`;
	    await wait(Math.min(ms, 1000));
	    ms -= 1000;
	  }
	  line.textContent = '✓ Short pause finished, still working.';
	}

	function setupN9DiscordCore() {

	  n9Core.onStart = (state, stats) => {
	    console.log(PREFIX, 'onStart', state, stats);
	    $('#start').disabled = true;
	    $('#stop').disabled = false;

	    ui.n9discordBtn.classList.add('running');
	    ui.progressMain.style.display = 'block';
	    ui.percent.style.display = 'block';
	  };

	  n9Core.onProgress = (state, stats) => {
	    // console.log(PREFIX, 'onProgress', state, stats);
	    let max = state.grandTotal;
	    const value = state.delCount + state.failCount;
	    max = Math.max(max, value, 0); // clamp max

	    // status bar
	    const percent = value >= 0 && max ? Math.round(value / max * 100) + '%' : '';
	    const elapsed = msToHMS(Date.now() - stats.startTime.getTime());
	    const remaining = msToHMS(stats.etr);
	    ui.percent.innerHTML = `${percent} (${value}/${max}) Elapsed: ${elapsed} Remaining: ${remaining}`;

	    ui.progressIcon.value = value;
	    ui.progressMain.value = value;

	    // indeterminate progress bar
	    if (max) {
	      ui.progressIcon.setAttribute('max', max);
	      ui.progressMain.setAttribute('max', max);
	    } else {
	      ui.progressIcon.removeAttribute('value');
	      ui.progressMain.removeAttribute('value');
	      ui.percent.innerHTML = '...';
	    }

	    // update delays
	    const searchDelayInput = $('input#searchDelay');
	    searchDelayInput.value = n9Core.options.searchDelay;
	    $('div#searchDelayValue').textContent = n9Core.options.searchDelay+'ms';

	    const deleteDelayInput = $('input#deleteDelay');
	    deleteDelayInput.value = n9Core.options.deleteDelay;
	    $('div#deleteDelayValue').textContent = n9Core.options.deleteDelay+'ms';
	  };

	  n9Core.onStop = (state, stats) => {
	    console.log(PREFIX, 'onStop', state, stats);
	    $('#start').disabled = false;
	    $('#stop').disabled = true;
	    ui.n9discordBtn.classList.remove('running');
	    ui.progressMain.style.display = 'none';
	    ui.percent.style.display = 'none';
	  };
	}

	async function startAction() {
	  console.log(PREFIX, 'startAction');
	  // general
	  const authorId = $('input#authorId').value.trim();
	  const guildId = $('input#guildId').value.trim();
	  const channelIds = $('input#channelId').value.trim().split(/\s*,\s*/);
	  const includeNsfw = $('input#includeNsfw').checked;
	  // filter
	  const content = $('input#search').value.trim();
	  const hasLink = $('input#hasLink').checked;
	  const hasFile = $('input#hasFile').checked;
	  const includePinned = $('input#includePinned').checked;
	  const pattern = $('input#pattern').value;
	  // message interval
	  const minId = $('input#minId').value.trim();
	  const maxId = $('input#maxId').value.trim();
	  // date range
	  const minDate = $('input#minDate').value.trim();
	  const maxDate = $('input#maxDate').value.trim();
	  //advanced
	  const searchDelay = parseInt($('input#searchDelay').value.trim());
	  const deleteDelay = parseInt($('input#deleteDelay').value.trim());

	  // token
	  const authToken = $('input#token').value.trim() || fillToken();
	  if (!authToken) return; // get token already logs an error.

	  // validate input
	  if (!guildId) return log.error('You must fill the "Server ID" field!');

	  // clear logArea
	  ui.logArea.innerHTML = '';

	  n9Core.resetState();
	  n9Core.options = {
	    ...n9Core.options,
	    authToken,
	    authorId,
	    guildId,
	    channelId: channelIds.length === 1 ? channelIds[0] : undefined, // single or multiple channel
	    minId: minId || minDate,
	    maxId: maxId || maxDate,
	    content,
	    hasLink,
	    hasFile,
	    includeNsfw,
	    includePinned,
	    pattern,
	    searchDelay,
	    deleteDelay,
	    // maxAttempt: 2,
	  };
	  if (channelIds.length > 1) {
	    const jobs = channelIds.map(ch => ({
	      guildId: guildId,
	      channelId: ch,
	    }));

	    try {
	      await n9Core.runBatch(jobs);
	    } catch (err) {
	      log.error('CoreException', err);
	    }
	  }
	  // single channel
	  else {
	    try {
	      await n9Core.run();
	    } catch (err) {
	      log.error('CoreException', err);
	      n9Core.stop();
	    }
	  }
	}

	function stopAction() {
	  console.log(PREFIX, 'stopAction');
	  n9Core.stop();
	}

	// Finds your own messages repeated (same text + same files) in 3 or more chats, then deletes after confirmation
	async function scanSpam() {
	  if (n9Core.state.running) return log.error('Already running!');
	  const token = $('input#token').value.trim() || fillToken();
	  if (!token) return;
	  const from = $('input#spamFrom').value, to = $('input#spamTo').value;
	  if (!from) return log.error('Choose a "From date" first.');
	  const since = new Date(from + 'T00:00').getTime();
	  const until = to ? new Date(to + 'T23:59:59.999').getTime() : Date.now();
	  if (!(since < until)) return log.error('"From date" must be before "To date".');
	  const clean = t => t.toLowerCase().replace(/\s+/g, ' ').trim();
	  const needle = clean($('textarea#spamText').value);
	  const indexFile = $('input#spamIndex').files[0];

	  n9Core.resetState();
	  Object.assign(n9Core.options, { authToken: token, deleteDelay: Math.max(parseInt($('input#deleteDelay').value) || 1000, 1000) });
	  n9Core.state.running = true;
	  n9Core.onStart(n9Core.state, n9Core.stats);
	  ui.logArea.innerHTML = '';

	  // Search is rate limited: keep a gap between searches and widen it when Discord pushes back
	  let gap = 2500, nextAt = 0, netFails = 0;
	  const api = async path => {
	    const isSearch = path.includes('/messages/search');
	    while (n9Core.state.running) {
	      if (isSearch) await wait(Math.max(0, nextAt - Date.now()));
	      let r;
	      try {
	        r = await fetch('https://discord.com/api/v9' + path, { headers: { Authorization: token }, signal: AbortSignal.timeout(30000) });
	      } catch (err) {
	        if (++netFails > 3) throw new Error('Discord is not answering. Check your connection or VPN and try again.');
	        await pauseNotice(5000, 'No answer from Discord, trying again');
	        continue;
	      }
	      netFails = 0;
	      if (r.status === 429 || r.status === 202) {
	        const w = ((await r.json()).retry_after || 5) * 1000;
	        if (r.status === 429) gap = Math.min(gap + 750, 10000);
	        await pauseNotice(w + 500, r.status === 429 ? undefined : 'Discord is still preparing this search');
	        continue;
	      }
	      if (isSearch) {
	        const empty = r.headers.get('x-ratelimit-remaining') === '0';
	        const reset = (Number(r.headers.get('x-ratelimit-reset-after')) || 0) * 1000;
	        nextAt = Date.now() + Math.max(gap, empty ? reset + 300 : 0);
	      }
	      if (r.status === 400 || r.status === 403 || r.status === 404) { log.verb('Skipped a chat that cannot be searched.'); return null; }
	      if (!r.ok) throw new Error(`Discord API responded with status ${r.status}`);
	      return r.json();
	    }
	    return null;
	  };

	  try {
	    const me = await api('/users/@me');
	    if (!me) return;
	    const found = [];
	    const keep = m => { if (m && m.author.id === me.id && new Date(m.timestamp) >= since && new Date(m.timestamp) <= until && (m.type === 0 || m.type === 19)) found.push(m); };

	    const snow = ms => (BigInt(Math.max(ms - 1420070400000, 0)) << 22n).toString();
	    const query = `author_id=${me.id}&min_id=${snow(since)}&max_id=${snow(until)}&sort_by=timestamp&sort_order=desc`;
	    // Live line: which place and page is being read, so a long one does not look frozen
	    let label = '', status, onPage = () => {};
	    const show = text => {
	      if (!status) status = createElement('div', { class: 'log log-info' });
	      status.textContent = text;
	      ui.logArea.appendChild(status);
	      if (ui.autoScroll.checked) status.scrollIntoView(false);
	    };
	    const searchAll = async path => {
	      for (let offset = 0; n9Core.state.running; offset += 25) {
	        show(`${label}: reading page ${offset / 25 + 1}, ${found.length} of your messages found so far...`);
	        const data = await api(`${path}/messages/search?${query}&offset=${offset}`);
	        if (!data || !data.messages || !data.messages.length) return;
	        data.messages.forEach(c => keep(c.find(m => m.hit) || c[0]));
	        onPage(Math.min((offset + 25) / (data.total_results || 1), 0.99));
	        if (offset + 25 >= data.total_results) return;
	        if (offset >= 975) return log.warn('Too many messages in one place. Use a shorter date range to check the rest.');
	      }
	    };

	    const ids = new Set((await api('/users/@me/channels') || []).map(c => c.id));
	    if (indexFile) Object.keys(JSON.parse(await indexFile.text())).forEach(id => ids.add(id.replace(/^c/, '')));
	    let n = 0;
	    const guilds = $('input#spamGuilds').checked ? await api('/users/@me/guilds') || [] : [];
	    const total = ids.size + guilds.length;
	    let done = 0;
	    const step = (part = 0) => {
	      for (const bar of [ui.progressMain, ui.progressIcon]) { bar.max = total || 1; bar.value = done + part; }
	      ui.percent.textContent = `Scanning: ${((done + part) / (total || 1) * 100).toFixed(1)}% (${done}/${total} places)`;
	    };
	    step();
	    onPage = step;
	    for (const id of ids) {
	      if (!n9Core.state.running) return;
	      label = `Chat ${++n}/${ids.size}`;
	      await searchAll(`/channels/${id}`);
	      done++; step();
	    }

	    if ($('input#spamGuilds').checked) {
	      for (let i = 0; i < guilds.length && n9Core.state.running; i++) {
	        label = `Server ${i + 1}/${guilds.length}`;
	        await searchAll(`/guilds/${guilds[i].id}`);
	        done++; step();
	      }
	    }
	    if (!n9Core.state.running) return;

	    show(`Scan finished. Checking ${found.length} messages for spam...`);

	    const groups = new Map();
	    for (const m of new Map(found.map(x => [x.id, x])).values()) {
	      const files = m.attachments.map(a => `${a.filename}:${a.size}`).sort().join(',');
	      const text = m.content.trim().toLowerCase();
	      if (needle ? !clean(text).includes(needle) : !files && !/https?:\/\/|discord\.gg|@everyone/.test(text)) continue;
	      const key = text + '|' + files;
	      if (!groups.has(key)) groups.set(key, []);
	      groups.get(key).push(m);
	    }
	    const spam = [...groups.values()].filter(g => needle || new Set(g.map(m => m.channel_id)).size >= 3);
	    if (!spam.length) return log.info('Nothing found. Check the dates or the pasted text.');

	    for (const group of spam) {
	      if (!n9Core.state.running) return;
	      const m = group[0];
	      const yes = await ask(`Delete ${group.length} copies of this message?\n\nText: ${m.content.slice(0, 400) || '(no text)'}\nFiles: ${m.attachments.map(a => a.filename).join(', ') || 'none'}`);
	      if (!yes) continue;
	      n9Core.state.grandTotal += group.length;
	      for (const msg of group) {
	        if (!n9Core.state.running) return;
	        for (let t = 0; t < 3; t++) if (await n9Core.deleteMessage(msg) !== 'RETRY') break;
	        n9Core.onProgress(n9Core.state, n9Core.stats);
	        await wait(n9Core.options.deleteDelay);
	      }
	    }
	    log.success(`Done. Deleted ${n9Core.state.delCount}, failed ${n9Core.state.failCount}.`);
	  } catch (err) {
	    log.error(String(err.message || err));
	  } finally {
	    n9Core.stop();
	  }
	}

	// ---- END N9Discord ----

	initUI();

})();
