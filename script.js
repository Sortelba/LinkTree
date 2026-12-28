(function () {
  const cfg = window.LINKTREE_CONFIG;
  const $ = (id) => document.getElementById(id);

  const ICONS = {
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1C2.7 8.5 2.7 8.9 2.7 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8a3.1 3.1 0 100-6.2 3.1 3.1 0 000 6.2zm6.2-8.2a1.1 1.1 0 11-2.3 0 1.1 1.1 0 012.3 0z"/>',
    tiktok: '<path d="M16.6 5.8A4.3 4.3 0 0115.5 3h-3.2v12.4a2.6 2.6 0 11-1.8-2.5V9.6a5.8 5.8 0 105 5.8V9.1a7.4 7.4 0 004.3 1.4V7.3a4.3 4.3 0 01-3.2-1.5z"/>',
    youtube: '<path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/>',
    x: '<path d="M17.8 3h3.3l-7.2 8.2L22.4 21h-6.6l-5.2-6.8L4.6 21H1.3l7.7-8.8L.9 3h6.8l4.7 6.2L17.8 3zm-1.2 16.1h1.8L6.6 4.8H4.6l12 14.3z"/>',
    twitch: '<path d="M4.3 2L3 5.5v14h4.8V22h2.7l2.5-2.5h3.9l5.1-5.1V2H4.3zm15.9 11.4l-3 3h-4.8l-2.5 2.5v-2.5H5.8V3.8h14.4v9.6zM17.2 7.2v5.2h-1.8V7.2h1.8zm-4.8 0v5.2h-1.8V7.2h1.8z"/>',
    facebook: '<path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z"/>',
    snapchat: '<path d="M12 2c3 0 5.4 2.3 5.4 5.6v2.1c.4.2 1 .1 1.5-.1.5-.2 1.1.1 1.1.6 0 .6-.9.9-1.7 1.2-.4.1-.6.4-.5.8.6 1.5 2 3 3.6 3.4.3.1.4.4.3.7-.3.6-1.6.9-2.3 1-.2.3-.2.9-.5 1.1-.4.2-1.3-.1-2.2.1-1.2.2-2 1.9-4.7 1.9s-3.5-1.7-4.7-1.9c-.9-.2-1.8.1-2.2-.1-.3-.2-.3-.8-.5-1.1-.7-.1-2-.4-2.3-1-.1-.3 0-.6.3-.7 1.6-.4 3-1.9 3.6-3.4.1-.4-.1-.7-.5-.8-.8-.3-1.7-.6-1.7-1.2 0-.5.6-.8 1.1-.6.5.2 1.1.3 1.5.1V7.6C6.6 4.3 9 2 12 2z"/>',
    threads: '<path d="M16.7 11.2l-.3-.1c-.2-3.2-2-5-4.9-5-1.8 0-3.2.7-4.1 2.1l1.6 1.1c.7-1 1.7-1.2 2.5-1.2 1 0 1.7.3 2.2.9.3.4.6 1 .7 1.7-.9-.2-1.8-.2-2.8-.2-2.8.2-4.6 1.8-4.5 4.1.1 1.2.7 2.2 1.7 2.8.8.5 1.9.8 3 .7 1.5-.1 2.6-.6 3.4-1.6.6-.8 1-1.8 1.2-3 .7.4 1.2 1 1.5 1.7.5 1.2.5 3.1-1 4.6-1.3 1.3-2.9 1.9-5.3 1.9-2.7 0-4.7-.9-6-2.5C6.3 17.6 5.7 15.6 5.7 13s.6-4.6 1.9-6.1C8.9 5.3 10.9 4.4 13.6 4.4c2.7 0 4.7.9 6.1 2.6.7.8 1.2 1.8 1.5 3l1.9-.5c-.4-1.5-1-2.7-1.9-3.8C19.4 3.4 16.9 2.4 13.6 2.4c-3.2 0-5.7 1.1-7.4 3.2C4.7 7.4 3.9 9.9 3.9 13s.8 5.6 2.3 7.4c1.7 2.1 4.2 3.2 7.4 3.2 2.9 0 4.9-.8 6.6-2.4 2.2-2.2 2.1-4.9 1.4-6.6-.6-1.4-1.6-2.5-3-3.2zm-4.6 4.6c-1.2.1-2.5-.5-2.5-1.6-.1-.8.6-1.8 2.7-1.9h.7c.8 0 1.5.1 2.1.2-.2 2.6-1.5 3.2-3 3.3z"/>',
    discord: '<path d="M20.3 4.4A19.8 19.8 0 0015.4 3l-.6 1.3a18.4 18.4 0 00-5.5 0L8.6 3a19.7 19.7 0 00-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.9 19.9 0 006 3l1.3-2.1c-.7-.3-1.4-.6-2-1l.5-.4a14.2 14.2 0 0012.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.8 19.8 0 006-3c.5-5.2-.9-9.7-3.6-13.7zM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/>',
    spotify: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.6.6 0 01-.9.2c-2.4-1.5-5.4-1.8-8.9-1a.6.6 0 11-.3-1.2c3.9-.9 7.2-.5 9.9 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 01-1.1.3c-2.7-1.7-6.9-2.2-10.2-1.2a.8.8 0 11-.4-1.5c3.7-1.1 8.4-.6 11.5 1.3.4.2.5.7.2 1.1zm.1-2.8C14.7 9 9.3 8.8 6.2 9.8a.9.9 0 11-.5-1.8c3.6-1.1 9.5-.9 13.2 1.3a.9.9 0 01-1 1.6z"/>',
    github: '<path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z"/>',
    mail: '<path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.6L4 7.3V17h16V7.3l-8 5.3zM4.6 7l7.4 4.9L19.4 7H4.6z"/>',
    web: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 6h-3a15.7 15.7 0 00-1.4-3.6A8 8 0 0118.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.4 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 010-4h3.4a16.5 16.5 0 000 4H4.3zm.8 2h3a15.7 15.7 0 001.4 3.6A8 8 0 015.1 16zm3-8h-3a8 8 0 014.4-3.6C8.9 5.5 8.4 6.7 8.1 8zM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.4-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 010-4h4.7a14.7 14.7 0 010 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 01-4.4 3.6zm1.8-5.6a16.5 16.5 0 000-4h3.4a8.2 8.2 0 010 4h-3.4z"/>',
  };

  // Beschriftung der Social-Kacheln. Ein "title" in config.js hat Vorrang.
  const SOCIAL_TITLES = {
    instagram: { de: "Mein Instagram", en: "My Instagram", es: "Mi Instagram" },
    tiktok: { de: "Mein TikTok", en: "My TikTok", es: "Mi TikTok" },
    youtube: { de: "Mein YouTube-Kanal", en: "My YouTube channel", es: "Mi canal de YouTube" },
    x: { de: "Mein X", en: "My X", es: "Mi X" },
    twitch: { de: "Mein Twitch", en: "My Twitch", es: "Mi Twitch" },
    facebook: { de: "Mein Facebook", en: "My Facebook", es: "Mi Facebook" },
    snapchat: { de: "Mein Snapchat", en: "My Snapchat", es: "Mi Snapchat" },
    threads: { de: "Mein Threads", en: "My Threads", es: "Mi Threads" },
    discord: { de: "Mein Discord", en: "My Discord", es: "Mi Discord" },
    spotify: { de: "Mein Spotify", en: "My Spotify", es: "Mi Spotify" },
    github: { de: "Mein GitHub", en: "My GitHub", es: "Mi GitHub" },
    mail: { de: "Schreib mir", en: "Email me", es: "Escríbeme" },
    web: { de: "Meine Website", en: "My website", es: "Mi web" },
  };

  const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8V5a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-3M5 8h9a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9a2 2 0 012-2z"/></svg>';
  const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (s) => String(s || "?").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  // ---------- Sprache ----------
  const LANGS = cfg.languages || ["de"];
  const LS_KEY = "linktree-lang";
  const pickLang = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch {}
    const nav = (navigator.languages || [navigator.language || ""]).map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS.includes(l)) || LANGS[0];
  };
  let lang = pickLang();
  // Text in der aktuellen Sprache (String = für alle Sprachen gleich)
  const tr = (v) => (v && typeof v === "object" ? v[lang] ?? v.de ?? Object.values(v)[0] : v ?? "");
  const T = (key, vars = {}) =>
    String(tr((cfg.texts || {})[key]) || "").replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

  // ---------- Feste Teile (sprachunabhängig) ----------
  const p = cfg.profile;
  document.title = p.name + " | Links";
  if (p.accent) document.documentElement.style.setProperty("--accent", p.accent);
  $("name").textContent = p.name;
  $("avatar").innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt="${esc(p.name)}">` : esc(initials(p.name));

  $("footer").textContent = cfg.footer || "";

  // ---------- Sprachumschalter ----------
  const switcher = $("lang");
  if (LANGS.length < 2) switcher.hidden = true;
  switcher.innerHTML = LANGS.map((l) => `<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join("");
  switcher.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(LS_KEY, lang); } catch {}
    render();
  });

  // ---------- Karten ----------
  const logoHtml = (s) => (s.logo ? `<img src="${esc(s.logo)}" alt="">` : esc(initials(s.name)));

  // Karte mit Rabattcode (Sponsoren)
  const codeCard = (s) => `
      <article class="sponsor">
        <div class="logo">${logoHtml(s)}</div>
        <div class="sponsor-title"><strong>${esc(s.name)}</strong>${s.discount ? `<span class="badge">${esc(tr(s.discount))}</span>` : ""}</div>
        <div class="sponsor-desc">${esc(tr(s.description))}</div>
        ${s.note ? `<div class="sponsor-note">${esc(tr(s.note))}</div>` : ""}
        <div class="sponsor-actions">
          ${s.code ? `<button class="code-btn" data-code="${esc(s.code)}" aria-label="${esc(T("copyLabel", { code: s.code }))}"><span class="code">${esc(s.code)}</span><span class="copy-ic">${COPY_ICON}</span></button>` : ""}
          <a class="shop-btn" href="${esc(s.url)}" target="_blank" rel="noopener sponsored">${esc(T("shopButton"))}</a>
        </div>
      </article>`;

  const socialCard = (s) => `
      <a href="${esc(s.url)}" ${s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon] || ICONS.web}</svg>
        <span>${esc(tr(s.title || SOCIAL_TITLES[s.icon] || s.icon))}</span>
      </a>`;

  const shopCard = (s) => `
      <a class="project" href="${esc(s.url)}" target="_blank" rel="noopener">
        <span class="logo">${logoHtml(s)}</span>
        <span class="project-text"><strong>${esc(s.name)}</strong><span>${esc(tr(s.description))}</span></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`;

  const projectCard = (pr) => `
      <a class="project" href="${esc(pr.url)}" target="_blank" rel="noopener">
        <span class="emoji" aria-hidden="true">${esc(pr.emoji || "🔗")}</span>
        <span class="project-text"><strong>${esc(tr(pr.title))}</strong><span>${esc(tr(pr.description))}</span></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`;

  // Währungs-Icons. Andere Währungen zeigen ihr Kürzel.
  const COINS = {
    BTC: '<circle cx="16" cy="16" r="16" fill="#f7931a"/><g transform="rotate(14 16 16)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M12.500 9.500v13M10 9.500h7.200a3.200 3.200 0 010 6.400h-4.700M17.200 15.900h.8a3.300 3.300 0 010 6.600h-8"/><path d="M14 6.300v3M17.500 6.300v3M14 22.700v3M17.500 22.700v3" stroke-width="2"/></g>',
    ETH: '<circle cx="16" cy="16" r="16" fill="#627eea"/><g fill="#fff"><path d="M16 4.500l7 11.700-7 4.100-7-4.100z" opacity=".75"/><path d="M16 4.500v15.800l-7-4.100z"/><path d="M9 17.800l7 4.100 7-4.100-7 9.700z" opacity=".75"/><path d="M9 17.800l7 4.100v5.600z"/></g>',
    SOL: '<defs><linearGradient id="sol" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#9945ff"/><stop offset="1" stop-color="#14f195"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#000"/><g fill="url(#sol)"><path d="M10.500 9h14l-3 3.400h-14z"/><path d="M7.500 14.300h14l3 3.400h-14z"/><path d="M10.500 19.600h14l-3 3.400h-14z"/></g>',
  };
  const coinIcon = (coin) => {
    const key = String(coin).trim().toUpperCase();
    return Object.hasOwn(COINS, key) ? `<svg viewBox="0 0 32 32" aria-hidden="true">${COINS[key]}</svg>` : `<span class="coin-letters">${esc(key.slice(0, 4))}</span>`;
  };

  // Krypto: erst nur Icons. Antippen zeigt die Adresse und kopiert sie.
  const cryptoCard = (coins) => `
      <article class="crypto">
        <strong>${esc(T("cryptoTitle"))}</strong>
        <p>${esc(T("cryptoHint"))}</p>
        <div class="coins">
          ${coins
            .map(
              (c, i) => `<button type="button" class="coin-btn" aria-expanded="false" aria-controls="coin-${i}" aria-label="${esc(T("addressLabel", { coin: c.coin }))}">${coinIcon(c.coin)}<span>${esc(c.coin)}</span></button>`
            )
            .join("")}
        </div>
        ${coins
          .map(
            (c, i) => `<button type="button" class="code-btn" id="coin-${i}" hidden data-code="${esc(c.address)}" data-coin="${esc(c.coin)}" aria-label="${esc(T("addressLabel", { coin: c.coin }))}"><span class="address">${esc(c.address)}</span><span class="copy-ic">${COPY_ICON}</span></button>`
          )
          .join("")}
      </article>`;

  const fill = (id, html) => {
    $(id).innerHTML = html;
    $(id).parentElement.hidden = !html;
  };

  function render() {
    document.documentElement.lang = lang;
    switcher.setAttribute("aria-label", T("languageLabel"));
    switcher.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    $("tagline").textContent = tr(p.tagline);
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = T(el.dataset.t)));

    $("socials").innerHTML = (cfg.socials || []).map(socialCard).join("");

    const me = cfg.supportMe || {};
    fill("sponsors", (cfg.sponsors || []).map(codeCard).join(""));
    fill("support", (cfg.support || []).map(shopCard).join(""));
    fill("projects", (cfg.projects || []).map(projectCard).join(""));
    fill("supportme", (me.links || []).map(projectCard).join("") + ((me.crypto || []).length ? cryptoCard(me.crypto) : ""));
  }
  render();

  // Copy code
  const toast = $("toast");
  let t;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove("show"), 1800);
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  };

  document.addEventListener("click", async (e) => {
    let btn = e.target.closest(".code-btn");
    const coinBtn = e.target.closest(".coin-btn");
    if (coinBtn) {
      const open = coinBtn.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".coin-btn").forEach((b) => {
        const on = open && b === coinBtn;
        b.setAttribute("aria-expanded", String(on));
        $(b.getAttribute("aria-controls")).hidden = !on;
      });
      if (!open) return; // zweites Antippen klappt nur zu
      btn = $(coinBtn.getAttribute("aria-controls"));
    }
    if (!btn) return;
    const { code, coin } = btn.dataset;
    const ok = await copy(code);
    if (ok) {
      btn.classList.add("copied");
      btn.lastElementChild.innerHTML = CHECK_ICON;
      showToast(coin ? T("addressCopied", { coin }) : T("copied", { code }));
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.lastElementChild.innerHTML = COPY_ICON;
      }, 2000);
    }
  });
})();
