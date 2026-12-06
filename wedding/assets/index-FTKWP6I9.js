/**
 * ============================================================================
 * GUJARATI HERITAGE WEDDING INVITATION
 * Dipen Weds Vruti — Prajapati Family Celebration (Bajipura & Bardoli)
 *
 * Fully decoded, modular, high-performance vanilla ES6+ script.
 * Zero external bundle overhead, instant load, 60fps animations.
 * ============================================================================
 */

// ============================================================================
// 1. WEDDING CONFIGURATION & CONTENT DATA
// ============================================================================
export const WEDDING_CONFIG = {
  couple: {
    bride: "Dipen",
    brideShort: "Dipen",
    groom: "Vruti",
    groomShort: "Vruti",
    hashtag: "#DipenAndVruti",
  },
  invite: {
    kicker: "With heartfelt blessings of the Prajapati Family",
    line: "request the honour of your gracious presence at their wedding celebration",
  },
  event: {
    title: "Dipen Weds Vruti — Wedding Celebration",
    dateLabel: "08 . 02 . 2027",
    dayLabel: "Sunday 7th & Monday 8th February 2027",
    startsAt: "2027-02-07T08:30:00+05:30",
    endsAt: "2027-02-08T21:00:00+05:30",
    schedule: [
      {
        id: "mandap-muhurat",
        step: "01",
        tag: "Morning Ritual",
        title: "Mandap Muhurat (મંડપ મૂહુર્ત)",
        time: "08:30 AM",
        date: "Sunday, 7 Feb 2027 · Maha Sud Padvo",
        startsAt: "2027-02-07T08:30:00+05:30",
        endsAt: "2027-02-07T11:30:00+05:30",
        venueNook: '"Maa Krupa", Bajipura (Kumbharwad), Tal. Valod, Dist. Tapi',
        desc: "Auspicious morning Mandap Muhurat rituals invoking Lord Ganesha's blessings. Hosts: Disha & Dhaval Rameshbhai Prajapati.",
        dressCode: "Traditional Gujarati Morning Attire",
      },
      {
        id: "grahshantak",
        step: "02",
        tag: "Afternoon Puja",
        title: "Grahshantak (ગ્રહશાંતક)",
        time: "02:30 PM",
        date: "Sunday, 7 Feb 2027 · Maha Sud Padvo",
        startsAt: "2027-02-07T14:30:00+05:30",
        endsAt: "2027-02-07T16:30:00+05:30",
        venueNook: '"Maa Krupa", Bajipura (Kumbharwad), Tal. Valod, Dist. Tapi',
        desc: "Sacred Vedic Grahshantak puja seeking celestial harmony, peace, and divine blessings. Hosts: Devanshi–Vinit & Devangi–Jaydeep.",
        dressCode: "Traditional Ethnic Wear",
      },
      {
        id: "bhojan-samarambh",
        step: "03",
        tag: "Evening Feast",
        title: "Bhojan Samarambh (ભોજન સમારંભ)",
        time: "05:00 PM",
        date: "Sunday, 7 Feb 2027 · Maha Sud Padvo",
        startsAt: "2027-02-07T17:00:00+05:30",
        endsAt: "2027-02-07T20:30:00+05:30",
        venueNook: '"Maa Krupa", Bajipura (Kumbharwad), Tal. Valod, Dist. Tapi',
        desc: "Grand wedding feast celebrating togetherness with traditional Gujarati hospitality. Hosts: Karuna–Jayesh, Bhavna–Saket & Smita–Ketan.",
        dressCode: "Traditional / Festive Indian Attire",
      },
      {
        id: "dandiya-raas",
        step: "04",
        tag: "Night Celebration",
        title: "Dandiya Raas (દાંડીયા રાસ)",
        time: "09:00 PM",
        date: "Sunday, 7 Feb 2027 · Maha Sud Padvo",
        startsAt: "2027-02-07T21:00:00+05:30",
        endsAt: "2027-02-07T23:30:00+05:30",
        venueNook: '"Maa Krupa", Bajipura (Kumbharwad), Tal. Valod, Dist. Tapi',
        desc: "Vibrant evening of Garba and Dandiya Raas filled with joyous music and celebration. Hosts: Bansi, Salvi, Jivan & Jihan.",
        dressCode: "Chaniya Choli, Kediyu & Festive Attire",
      },
      {
        id: "jaanprasthan",
        step: "05",
        tag: "Wedding Day",
        title: "Jaanprasthan (જાનપ્રસ્થાન)",
        time: "02:00 PM",
        date: "Monday, 8 Feb 2027 · Maha Sud Beej",
        startsAt: "2027-02-08T14:00:00+05:30",
        endsAt: "2027-02-08T21:00:00+05:30",
        venueNook: "Bajipura to Sun-Luminar Residency, Astan Road, Bardoli",
        desc: 'Auspicious Jaan departing from "Maa Krupa", Bajipura at 2:00 PM for Sun-Luminar Residency, Astan Road, Bardoli. Hosts: Preeti–Prashant & Mikisha–Anup.',
        dressCode: "Traditional Wedding Attire",
      },
    ],
    notes: [
      {
        title: "હરખનું તેડું (Harakhnu Tedu)",
        text: "મામા/નાનુનો લગ્નનો છે રૂડો અવસર, ભાણિયા/ભત્રીજા ની હાજરીથી ખીલશે ખુશીઓનું ઘર",
        names: "Hiya, Hevin, Monik, Vansh, Prayan & Ira",
      },
      {
        title: "ક્ષમાયાચના (Kshamayachna)",
        text: "અમારી આંતરીક ભાવના હોવા છતાં આપને રૂબરૂ મળી ન શકાયું હોય આ કુમકુમ પત્રિકાને માન આપી અવશ્ય પધારશોજી.",
        names: "Chaitali – Viren",
      },
    ],
  },
  venue: {
    name: '"Maa Krupa", Bajipura',
    address: "(Kumbharwad), Tal. Valod, Dist. Tapi, Gujarat · Jaan Destination: Sun-Luminar Residency, Astan Road, Bardoli",
    mapsQuery: "Bajipura, Valod, Tapi, Gujarat",
    url: "https://www.google.com/maps/place/Ambey+Maa+Mandir/@21.0958147,73.2835932,387m/data=!3m1!1e3!4m7!3m6!1s0x3be07d155e8088dd:0x3a6ed901619bbf8e!8m2!3d21.0957356!4d73.2839789!15sChlBbWJlbWEgdGVtcGxhdGUgLEJhamlwdXJhkgEMaGluZHVfdGVtcGxl4AEA!16s%2Fg%2F11h_wr02hl?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  },
  blessing: {
    sanskrit: "॥ समानी व आकूतिः समाना हृदयानि वः । समानमस्तु वो मनो यथा वः सुसहासति ॥",
    translation: "Common be your intention, common be your hearts, common be your mind, that there may be a thorough union among you.",
    source: "RIGVEDA 10.191.4",
  },
  moments: [
    { src: "./assets/story-1.jpg", title: "Sacred Beginnings", desc: "Two hearts brought together by love, tradition, and family blessings." },
    { src: "./assets/story-2.jpg", title: "Cherished Moments", desc: "Warm conversations, shared smiles, and memories to treasure forever." },
    { src: "./assets/story-3.jpg", title: "A Lifelong Promise", desc: "Stepping hand in hand into a new chapter with the blessings of elders." },
    { src: "./assets/hero-arch.jpg", title: "Eternal Union", desc: "Together forever in love, joy, and grace." },
  ],
  footer: {
    families: "With heartfelt love & blessings from the Prajapati Family",
  },
};

// ============================================================================
// 2. HELPER UTILITIES
// ============================================================================
function formatISODate(isoStr) {
  return new Date(isoStr).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}


function getSingleEventCalendarUrl(item, venue) {
  const details = `${item.title}\n\n${item.desc}\n\nVenue: ${item.venueNook}, ${venue.name}\nDress Code: ${item.dressCode}\nHashtag: ${WEDDING_CONFIG.couple.hashtag}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${item.title} — Dipen & Vruti's Wedding`,
    dates: `${formatISODate(item.startsAt)}/${formatISODate(item.endsAt)}`,
    details: details,
    location: `${item.venueNook}, ${venue.name}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function getGoogleCalendarUrl(event, venue) {
  const details = `${WEDDING_CONFIG.invite.kicker} — ${WEDDING_CONFIG.invite.line}\n\nVenue: ${venue.name}, ${venue.address}\nHashtag: ${WEDDING_CONFIG.couple.hashtag}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${formatISODate(event.startsAt)}/${formatISODate(event.endsAt)}`,
    details: details,
    location: `${venue.name}, ${venue.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

// ============================================================================
// 3. MAIN APPLICATION INITIALIZATION
// ============================================================================
class WeddingInvitationApp {
  constructor() {
    this.root = document.getElementById("root");
    this.isOpened = window.location.search.indexOf("open") !== -1;
    this.lightboxIndex = null;
    this.timerInterval = null;
    this.audioCtx = null;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.musicNoteIdx = 0;

    this.init();
  }

  init() {
    if (!this.root) {
      console.error("WeddingApp: #root container element not found.");
      return;
    }

    // Render entire UI
    this.render();

    // Lock body scroll if gate is closed
    if (!this.isOpened) {
      document.body.style.overflow = "hidden";
    }

    // Setup interactive handlers
    this.bindEvents();
    if (window.location.search.indexOf("view=celebrations") !== -1) {
      const hero = document.querySelector("section");
      if (hero) hero.style.display = "none";
      const cel = document.getElementById("celebrations-section");
      if (cel) cel.classList.add("revealed");
    }
    if (window.location.hash === "#celebrations") { const el = document.getElementById("celebrations-section"); if (el) { el.scrollIntoView(); el.classList.add("revealed"); } }
    this.startCountdown();
    this.initScrollProgress();
    this.initScrollReveal();
  }

  // ==========================================================================
  // RENDER COMPLETE APPLICATION
  // ==========================================================================
  render() {
    const { couple, invite, event, venue, blessing, moments, footer } = WEDDING_CONFIG;

    this.root.innerHTML = `
      <main class="relative bg-parchment min-h-screen text-ink overflow-x-hidden">
        <!-- Golden Scroll Progress Bar -->
        <div id="scroll-progress-bar" aria-hidden="true" class="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-gold via-[#FFE484] to-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]" style="transform: scaleX(0);"></div>

        <!-- Floating Lotus Petals Canvas/Elements -->
        <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-30 overflow-hidden">
          ${[
        { left: 2, size: 12, dur: 22, delay: 0, drift: 35, op: 0.18 },
        { left: 18, size: 16, dur: 26, delay: -4, drift: -45, op: 0.22 },
        { left: 35, size: 20, dur: 30, delay: -8, drift: 55, op: 0.25 },
        { left: 45, size: 14, dur: 35, delay: -12, drift: -65, op: 0.16 },
        { left: 62, size: 18, dur: 27, delay: -16, drift: 75, op: 0.22 },
        { left: 78, size: 13, dur: 32, delay: -20, drift: -85, op: 0.2 },
        { left: 88, size: 17, dur: 36, delay: -24, drift: 95, op: 0.18 },
        { left: 95, size: 22, dur: 24, delay: -28, drift: -40, op: 0.24 },
      ].map(p => `
            <img src="./assets/lotus.png" alt="" class="petal absolute top-0" style="left: ${p.left}%; width: ${p.size}px; height: ${p.size}px; opacity: ${p.op}; --dur: ${p.dur}s; --delay: ${p.delay}s; --drift: ${p.drift}px;">
          `).join("")}
        </div>

        <!-- HERO SECTION -->
        <section class="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-parchment">
          <div class="absolute inset-0 transition-transform duration-[1600ms] ease-out" id="hero-bg-container" style="${this.isOpened ? "" : "transform: scale(0.97);"}">
            <img src="./assets/hero-arch.jpg" alt="Dipen & Vruti wedding invitation illustration" width="1024" height="1536" class="h-full w-full object-cover object-[center_12%] filter brightness-[0.98]">
            <div class="absolute inset-0 bg-gradient-to-b from-pine/15 via-transparent via-25% to-transparent"></div>
          </div>
          <!-- Extended Smooth Parchment Gradient for High-Contrast Readability -->
          <div class="hero-bottom-fade"></div>
          
          <div class="relative z-20 mt-auto w-full px-4 pt-1 pb-6 sm:pb-4 text-center max-w-lg mx-auto">
            <h1 class="mx-auto mt-1 max-w-md font-display text-2xl sm:text-3xl md:text-4xl leading-tight font-normal text-pine uppercase tracking-[0.06em] sm:tracking-[0.10em]">
              ${couple.brideShort} <span class="mx-1.5 sm:mx-2 inline-block font-display text-base sm:text-xl lowercase italic text-pine/70">Weds</span> ${couple.groomShort}
            </h1>
            <div class="mx-auto mt-1.5 w-32 sm:w-40 gold-rule opacity-90"></div>
            <p class="mt-1.5 text-[0.72rem] sm:text-sm text-[#3E3427] font-medium max-w-md mx-auto leading-relaxed px-2">Request the honour of your gracious presence<br class="block sm:inline"> at their wedding celebration</p>
            <p class="mt-1.5 font-display text-lg sm:text-2xl tracking-[0.16em] text-gold font-semibold">${event.dateLabel}</p>
            <p class="mt-1 text-[0.62rem] sm:text-xs tracking-[0.22em] text-[#5A4A38] uppercase font-semibold">${venue.name}</p>
          </div>
        </section>

        <!-- EVENTS SCHEDULE SECTION -->
        <section id="celebrations-section" class="relative px-4 sm:px-6 py-20 reveal-on-scroll">
          <div class="wedding-patrika-container">
            <!-- Gilded Royal Patrika Card -->
            <div class="wedding-patrika-card text-center">
              <!-- Corner Flourishes -->
              <span class="patrika-corner-tl"></span>
              <span class="patrika-corner-tr"></span>
              <span class="patrika-corner-bl"></span>
              <span class="patrika-corner-br"></span>

              <!-- Auspicious Invocation Header -->
              <p class="patrika-shloka">॥ શ્રી ગણેશાય નમઃ ॥</p>
              <h2 class="patrika-section-title">॥ પ્રસંગોની રંગ પુરણી ॥</h2>
              <div class="mx-auto mt-4 w-32 gold-rule opacity-90"></div>
              <p class="patrika-intro">
                With the divine blessings of our elders and joy in our hearts, the Prajapati Family cordially invites you to share in every sacred ritual, joyous rhythm, and eternal vow.
              </p>

              <!-- Events List as Royal Invitation Leaf -->
              <div class="mt-10 space-y-2">
                ${event.schedule.map((item, idx) => `
                  <div class="patrika-item">
                    <span class="patrika-time-badge">${item.date} · ${item.time}</span>
                    <h3 class="patrika-event-title">${item.title.replace(/\(([^)]+)\)/, '<span class="gujarati-inline">($1)</span>')}</h3>
                    <p class="patrika-event-venue">${item.venueNook}</p>
                    <p class="patrika-event-desc">${item.desc}</p>
                    <p class="patrika-event-attire"><strong class="text-gold font-normal">Attire:</strong> ${item.dressCode}</p>
                  </div>
                  ${idx < event.schedule.length - 1 ? `
                    <div class="patrika-ornament-divider">
                      <span class="patrika-ornament-line"></span>
                      <svg width="14" height="14" style="width:14px;height:14px;min-width:14px;" class="text-gold" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
                      <span class="patrika-ornament-line right"></span>
                    </div>
                  ` : ''}
                `).join("")}
              </div>

              <!-- Family Notes (Harakhnu Tedu & Kshamayachna) -->
              <div class="mt-8 pt-6 border-t border-gold/25 space-y-5">
                ${event.notes.map(note => `
                  <div class="patrika-item py-2">
                    <h3 class="patrika-note-title">${note.title.replace(/^([^\(]+)\(([^)]+)\)$/, '<span class="gujarati-inline">$1</span>($2)')}</h3>
                    <p class="patrika-note-text">${note.text}</p>
                    <p class="patrika-event-attire mt-2">${note.names}</p>
                  </div>
                `).join("")}
              </div>

              <!-- Refined Invitation Action -->
              <div class="mt-10 pt-8 border-t border-gold/30 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="${getGoogleCalendarUrl(event, venue)}" target="_blank" rel="noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pine px-7 py-3.5 text-[0.68rem] tracking-[0.24em] text-parchment uppercase font-semibold shadow-md transition-transform duration-200 active:scale-95 hover:bg-pine/90">
                  <svg width="16" height="16" style="width:16px;height:16px;" class="shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                  Add to Calendar
                </a>
                <a href="${venue.url}" target="_blank" rel="noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold/70 px-7 py-3 text-[0.65rem] tracking-[0.2em] text-ink/80 uppercase font-semibold transition-colors hover:bg-gold/15 active:scale-95">
                  <svg width="14" height="14" style="width:14px;height:14px;" class="text-gold shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  Venue Location
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- VENUE SECTION -->
        <section class="px-5 py-16 reveal-on-scroll">
          <div class="mx-auto max-w-lg text-center">
            <h2 class="font-display text-3xl sm:text-4xl tracking-[0.14em] text-pine uppercase">The Venue</h2>
            <div class="mx-auto mt-4 w-24 gold-rule"></div>
            
            <a href="${venue.url}" target="_blank" rel="noreferrer" class="group mt-8 block overflow-hidden rounded-t-[3rem] border border-gold/50 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)]">
              <div class="relative">
                <img src="./assets/map-preview.jpg" alt="Illustrated map showing ${venue.name}" loading="lazy" width="1200" height="800" class="h-56 sm:h-64 w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105">
                <span class="absolute inset-0 bg-pine/0 transition-colors group-hover:bg-pine/10"></span>
                <span class="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-parchment/95 px-5 py-2 text-[0.62rem] tracking-[0.24em] text-ink/85 uppercase shadow-md backdrop-blur-sm">
                  <svg class="size-3.5 text-gold" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  Open in Google Maps
                </span>
              </div>
            </a>

            <h3 class="mt-7 font-display text-2xl text-pine font-semibold">${venue.name}</h3>
            <p class="mt-2 text-sm text-ink/75 max-w-sm mx-auto">${venue.address}</p>
            <a href="${venue.url}" target="_blank" rel="noreferrer" class="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-2.5 text-[0.65rem] tracking-[0.24em] text-ink/80 uppercase transition-colors hover:bg-gold/15 active:scale-95">
              Get directions
            </a>
          </div>
        </section>

        <!-- MOMENTS STORY GALLERY SECTION -->
        <section class="py-16 reveal-on-scroll">
          <div class="px-5 text-center">
            <h2 class="font-display text-3xl sm:text-4xl tracking-[0.14em] text-pine uppercase">Moments</h2>
            <div class="mx-auto mt-4 w-24 gold-rule"></div>
          </div>
          
          <div class="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            ${moments.map((item, idx) => `
              <button type="button" data-moment-idx="${idx}" class="moment-card-btn relative w-[72vw] max-w-xs shrink-0 snap-center overflow-hidden rounded-t-[3rem] border border-gold/45 transition-transform duration-300 active:scale-[0.97] hover:border-gold">
                <img src="${item.src}" alt="${item.title}" loading="lazy" width="1024" height="1024" class="h-72 w-full object-cover">
                <span class="pointer-events-none absolute inset-2 rounded-t-[2.7rem] border border-parchment/40"></span>
                <div class="moment-card-overlay" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 14px 14px; text-align: left; background: linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.65) 60%, transparent 100%); pointer-events: none; z-index: 10;">
                  <p class="moment-card-title" style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 1.2rem; font-weight: 600; color: #FFFFFF !important; text-shadow: 0 2px 6px rgba(0,0,0,0.95); margin: 0; letter-spacing: 0.02em;">${item.title}</p>
                  <p class="moment-card-desc" style="font-family: 'Karla', sans-serif; font-size: 0.72rem; color: #FAF6EE !important; opacity: 0.95; text-shadow: 0 1px 4px rgba(0,0,0,0.95); margin-top: 3px; line-height: 1.35;">${item.desc}</p>
                </div>
              </button>
            `).join("")}
          </div>
        </section>

        <!-- VEDIC BLESSING SECTION -->
        <section class="px-5 py-20 reveal-on-scroll">
          <div class="mx-auto max-w-md text-center">
            <div class="mx-auto w-20 gold-rule"></div>
            <p class="mt-8 font-serif text-xl sm:text-2xl leading-relaxed text-pine font-medium drop-shadow-sm">${blessing.sanskrit}</p>
            <p class="mt-5 font-display text-lg sm:text-xl leading-relaxed italic text-ink/80">“${blessing.translation}”</p>
            <p class="mt-4 text-[0.65rem] tracking-[0.3em] text-gold uppercase font-semibold">${blessing.source}</p>
            <div class="mx-auto mt-8 w-20 gold-rule"></div>
          </div>
        </section>

        <!-- FOOTER SECTION -->
        <footer class="relative isolate overflow-hidden pt-20 pb-16 text-center">
          <img src="./assets/footer-floral.jpg" alt="" aria-hidden="true" loading="lazy" width="1920" height="912" class="absolute inset-0 -z-10 h-full w-full object-cover object-bottom opacity-35 filter brightness-95">
          <div aria-hidden="true" class="absolute inset-0 -z-10" style="background: linear-gradient(to bottom, #FAF6EE 0%, rgba(250, 246, 238, 0.88) 45%, rgba(250, 246, 238, 0.75) 100%);"></div>
          <div aria-hidden="true" class="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-parchment to-transparent"></div>
          
          <div class="px-5 relative z-10 max-w-lg mx-auto">
            <p class="font-display text-3xl sm:text-4xl tracking-[0.16em] text-pine uppercase font-semibold">
              ${couple.brideShort} <span class="text-gold font-normal italic">Weds</span> ${couple.groomShort}
            </p>
            <div class="mx-auto mt-4 w-24 gold-rule opacity-90"></div>
            <p class="mt-4 text-xs sm:text-sm text-[#3E3427] font-medium max-w-sm mx-auto leading-relaxed">${footer.families}</p>

            <p class="mt-8 text-[0.68rem] tracking-[0.32em] text-pine font-semibold uppercase">${couple.hashtag}</p>
            <a href="https://www.instagram.com/invitestory.in/" target="_blank" rel="noreferrer" class="mt-2.5 inline-block text-[10px] uppercase tracking-[0.32em] text-[#5A4A38] opacity-80 transition-opacity hover:opacity-100">
              Follow @invitestory.in on Instagram
            </a>
          </div>
        </footer>

        <!-- PHOTO LIGHTBOX MODAL -->
        <div id="photo-lightbox-modal" class="fixed inset-0 z-50 flex items-center justify-center bg-pine/90 p-5 backdrop-blur-md transition-opacity duration-300 opacity-0 pointer-events-none">
          <button type="button" id="lightbox-close-btn" aria-label="Close" class="absolute top-5 right-5 text-parchment p-2 transition-transform hover:scale-110 active:scale-95">
            <svg class="size-7" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <img id="lightbox-modal-img" src="" alt="Full view" class="max-h-[82svh] w-auto rounded-t-[3rem] border border-gold/60 object-contain shadow-2xl transition-transform duration-300 scale-95">
        </div>
      </main>

      <!-- ROYAL VIDEO GATEWAY OVERLAY -->
      <div id="royal-gate-overlay" class="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" style="${this.isOpened ? "display: none;" : ""}">
        <!-- Palace Door Video Background (Cinematic zoom-in push-through) -->
        <video id="door-video" class="absolute inset-0 h-full w-full object-cover transition-all duration-[1600ms] ease-out" src="./assets/weddingDoor.mp4" playsinline muted preload="auto"></video>
        
        <!-- Subtle dark vignette over video for initial button contrast -->
        <div id="video-vignette" class="absolute inset-0 bg-black/30 pointer-events-none transition-opacity duration-700"></div>

        <!-- Golden Radiance Bloom during transition into home screen -->
        <div id="gate-light-bloom" class="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-1000 ease-out" style="background: radial-gradient(circle at 50% 45%, rgba(255, 245, 210, 0.7) 0%, rgba(212, 175, 55, 0.3) 50%, transparent 80%);"></div>

        <!-- Pure Royal Wax Seal Button (Universal Motif - Two Lovebirds & Heart) -->
        <div id="gate-card-plaque" class="relative z-20 flex flex-col items-center justify-center p-4 text-center transition-all duration-700 ease-out select-none">
          <button type="button" id="open-invitation-btn" class="royal-seal-button group" aria-label="Open The Invitation">
            <!-- 3D Sculpted Golden Wax Seal (Common Motif) -->
            <img src="./assets/common-seal.png" alt="Royal Wax Seal" class="seal-face-img">

            <!-- High-Contrast Floating Label (No black box) -->
            <span class="seal-text-label">Open The Invitation</span>
            <div class="seal-sub-cue">
              <span class="seal-cue-line"></span>
              <span class="seal-cue-text">Tap To Enter</span>
              <span class="seal-cue-line"></span>
            </div>
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // EVENT BINDINGS & USER INTERACTIONS
  // ==========================================================================
  bindEvents() {
    // Royal Gate Opening Button
    const openBtn = document.getElementById("open-invitation-btn");
    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openGate();
      });
    }

    const gatePlaque = document.getElementById("gate-card-plaque");
    if (gatePlaque) {
      gatePlaque.style.cursor = "pointer";
      gatePlaque.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openGate();
      });
    }
    const momentBtns = document.querySelectorAll(".moment-card-btn");
    momentBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(btn.getAttribute("data-moment-idx"), 10);
        this.openLightbox(idx);
      });
    });

    // Lightbox modal close handlers
    const lightboxModal = document.getElementById("photo-lightbox-modal");
    const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
    if (lightboxModal && lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", () => this.closeLightbox());
      lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) this.closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.closeLightbox();
      });
    }

    // Background Audio player toggle
    const musicBtn = document.getElementById("wedding-music-btn");
    if (musicBtn) {
      musicBtn.addEventListener("click", () => this.toggleMusic());
    }
  }

  // ==========================================================================
  // GATE OPENING ANIMATION & VIDEO PLAYBACK
  // ==========================================================================
  openGate() {
    const plaque = document.getElementById("gate-card-plaque");
    const vignette = document.getElementById("video-vignette");
    const video = document.getElementById("door-video");

    if (!video) {
      this.finishGateAndShowScreen();
      return;
    }

    // Smoothly fade out button & vignette
    if (plaque) {
      plaque.style.opacity = "0";
      plaque.style.transform = "scale(1.08)";
      plaque.style.pointerEvents = "none";
    }
    if (vignette) {
      vignette.style.opacity = "0";
    }

    // Allow tapping anywhere on video overlay during playback to transition immediately
    const overlay = document.getElementById("royal-gate-overlay");
    if (overlay) {
      overlay.style.cursor = "pointer";
      overlay.addEventListener("click", (e) => {
        if (e.target && e.target.closest("#open-invitation-btn")) return;
        this.finishGateAndShowScreen();
      }, { once: true });
    }

    // Play video
    try {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Video playback prevented or error:", err);
          this.finishGateAndShowScreen();
        });
      }
    } catch (e) {
      this.finishGateAndShowScreen();
    }

    // Seamless blend: Start cinematic crossfade 1.2s BEFORE the video ends
    // so there is zero freeze frame and it dissolves into home screen while in motion!
    video.ontimeupdate = () => {
      if (video.duration && video.currentTime >= (video.duration - 1.2)) {
        this.finishGateAndShowScreen();
      }
    };

    video.onended = () => {
      this.finishGateAndShowScreen();
    };

    // Safety timeout
    setTimeout(() => {
      if (!this.isOpened) {
        this.finishGateAndShowScreen();
      }
    }, 10500);
  }

  // ==========================================================================
  // CINEMATIC BLEND: CROP VIDEO OVERLAY & COMBINE WITH HOME SCREEN
  // ==========================================================================
  finishGateAndShowScreen() {
    if (this.isOpened) return;
    this.isOpened = true;

    const overlay = document.getElementById("royal-gate-overlay");
    const video = document.getElementById("door-video");
    const bloom = document.getElementById("gate-light-bloom");
    const heroBg = document.getElementById("hero-bg-container");

    // Unlock page scrolling to view our screen
    document.body.style.overflow = "auto";

    // Gently start background royal raga audio
    this.startMusic();

    // 1. Golden sunlight radiance blooms through the opening doors
    if (bloom) {
      bloom.style.opacity = "1";
    }

    // 2. Camera push-through: Zoom into the palace door arch
    if (video) {
      video.style.transition = "transform 1.6s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 1.4s cubic-bezier(0.25, 1, 0.5, 1)";
      video.style.transform = "scale(1.22)";
      video.style.opacity = "0";
    }

    // 3. Home screen depth parallax: Hero arch scales smoothly into focus
    if (heroBg) {
      heroBg.style.transition = "transform 1.6s cubic-bezier(0.2, 0.8, 0.2, 1)";
      heroBg.style.transform = "scale(1)";
    }

    // 4. Dissolve overlay into home screen
    if (overlay) {
      overlay.style.transition = "opacity 1.4s ease-out";
      overlay.style.opacity = "0";
      overlay.style.pointerEvents = "none";

      setTimeout(() => {
        overlay.style.display = "none";
        if (video) video.pause();
      }, 1500);
    }
  }

  // ==========================================================================
  // PHOTO LIGHTBOX MODAL
  // ==========================================================================
  openLightbox(index) {
    const modal = document.getElementById("photo-lightbox-modal");
    const modalImg = document.getElementById("lightbox-modal-img");
    const item = WEDDING_CONFIG.moments[index];

    if (modal && modalImg && item) {
      this.lightboxIndex = index;
      modalImg.src = item.src;
      modalImg.alt = item.title;

      modal.classList.remove("pointer-events-none", "opacity-0");
      modal.classList.add("pointer-events-auto", "opacity-100");
      modalImg.classList.remove("scale-95");
      modalImg.classList.add("scale-100");
    }
  }

  closeLightbox() {
    const modal = document.getElementById("photo-lightbox-modal");
    const modalImg = document.getElementById("lightbox-modal-img");

    if (modal && modalImg) {
      modal.classList.remove("pointer-events-auto", "opacity-100");
      modal.classList.add("pointer-events-none", "opacity-0");
      modalImg.classList.remove("scale-100");
      modalImg.classList.add("scale-95");
      this.lightboxIndex = null;
    }
  }

  // ==========================================================================
  // LIVE COUNTDOWN TIMER
  // ==========================================================================
  startCountdown() {
    const daysEl = document.getElementById("timer-days");
    if (!daysEl) return;
    const update = () => {
      const remaining = getTimeRemaining(WEDDING_CONFIG.event.startsAt);
      const daysEl = document.getElementById("timer-days");
      const hoursEl = document.getElementById("timer-hours");
      const minEl = document.getElementById("timer-min");
      const secEl = document.getElementById("timer-sec");

      if (daysEl) daysEl.textContent = String(remaining.days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(remaining.hours).padStart(2, "0");
      if (minEl) minEl.textContent = String(remaining.minutes).padStart(2, "0");
      if (secEl) secEl.textContent = String(remaining.seconds).padStart(2, "0");
    };

    update();
    this.timerInterval = setInterval(update, 1000);
  }

  // ==========================================================================
  // SCROLL PROGRESS BAR & SCROLL REVEAL
  // ==========================================================================
  initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    window.addEventListener("scroll", () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? window.scrollY / totalScroll : 0;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    }, { passive: true });
  }

  initScrollReveal() {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(el => el.classList.remove("reveal-on-scroll"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

    elements.forEach(el => observer.observe(el));
  }

  // ==========================================================================
  // WEB AUDIO API - AUSPICIOUS RAGA YAMAN SYNTHESIZER
  // ==========================================================================
  startMusic() {
    if (this.isPlayingMusic) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
      this.isPlayingMusic = true;
      this.updateMusicButton();
      this.scheduleNextRagaNote();
    } catch (e) {
      console.warn("Audio autoplay blocked or unsupported:", e);
    }
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) clearTimeout(this.musicTimer);
    this.updateMusicButton();
  }

  toggleMusic() {
    if (this.isPlayingMusic) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
  }

  updateMusicButton() {
    const on = document.getElementById("music-icon-playing");
    const off = document.getElementById("music-icon-muted");
    if (on && off) {
      if (this.isPlayingMusic) {
        on.classList.remove("hidden");
        off.classList.add("hidden");
      } else {
        on.classList.add("hidden");
        off.classList.remove("hidden");
      }
    }
  }

  scheduleNextRagaNote() {
    if (!this.isPlayingMusic || !this.audioCtx) return;

    // Auspicious Indian Classical Raga Yaman frequencies (Hz)
    const notes = [
      220.00, // A3 (Sa)
      247.50, // B3 (Re)
      277.18, // C#4 (Ga)
      311.13, // D#4 (Teevra Ma)
      329.63, // E4 (Pa)
      370.00, // F#4 (Dha)
      415.30, // G#4 (Ni)
      440.00, // A4 (Tar Sa)
    ];

    const melody = [0, 2, 3, 4, 6, 7, 6, 4, 3, 2, 0, 2, 4, 7, 8, 7, 4, 2, 0];
    const now = this.audioCtx.currentTime;
    const freq = notes[melody[this.musicNoteIdx % melody.length] % notes.length];

    // Main melodic note
    this.playTone(freq, now, 1.4, 0.07);

    // Tanpura drone resonance (Sa - Pa)
    if (this.musicNoteIdx % 4 === 0) {
      this.playTone(notes[0], now, 3.0, 0.04);
      this.playTone(notes[4], now + 0.25, 2.8, 0.03);
    }

    this.musicNoteIdx++;
    this.musicTimer = setTimeout(() => this.scheduleNextRagaNote(), 650);
  }

  playTone(freq, time, dur, peakVol) {
    if (!this.audioCtx || !this.isPlayingMusic) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    const filter = this.audioCtx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peakVol, time + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(time);
    osc.stop(time + dur);
  }
}

// ============================================================================
// AUTO-INITIALIZE ON DOM CONTENT LOADED
// ============================================================================
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    window.weddingApp = new WeddingInvitationApp();
  });
} else {
  window.weddingApp = new WeddingInvitationApp();
}
