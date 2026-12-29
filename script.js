(() => {
  "use strict";
  const cfg = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const safeText = (value, fallback = "") => String(value ?? fallback);
  const digits = (value) => safeText(value).replace(/\D/g, "");
  const inviteUrl = () => window.location.href.split("#")[0];
  function setText(id, value) { const el = $(id); if (el) el.textContent = value; }
  function initCopy() {
    document.title = `${cfg.bride?.name || "Bride"} & ${cfg.groom?.name || "Groom"} — Wedding Invitation`;
    setText("brideName", cfg.bride?.name || "Bride Name"); setText("groomName", cfg.groom?.name || "Groom Name");
    setText("invitationIntro", cfg.invitationIntro || "With the blessings of Allah");
    const parents = [cfg.bride?.parents, cfg.groom?.parents].filter(Boolean).join(" • ");
    setText("parentsLine", parents || "Together with their families"); setText("primaryDate", cfg.primaryDateLabel || "");
    setText("quranVerse", `“${cfg.quran?.text || ""}”`); setText("verseReference", cfg.quran?.reference || "");
    setText("closingNote", cfg.closingNote || "No boxed gifts, only your prayers.");
    const seal = $("waxSeal"); if (seal) seal.textContent = `${(cfg.bride?.name || "B")[0]}${(cfg.groom?.name || "G")[0]}`;
  }
  function escapeHTML(str) { return safeText(str).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch])); }
  function eventCard(event, index) {
    const title = escapeHTML(event.title || `Event ${index + 1}`);
    const share = `You're invited to ${event.title} celebrating ${cfg.bride?.name || "Bride"} & ${cfg.groom?.name || "Groom"}!\n${event.dateLabel || event.gregorianDate || ""}\n${event.time || ""}\n${event.venue || ""}\n${event.address || ""}\n\nInvitation: ${inviteUrl()}`;
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(share)}`;
    return `<article class="event-card" id="event-${escapeHTML(event.id || index)}" data-event-index="${index}">
      <span class="event-number">0${index + 1} / ${String(cfg.events.length).padStart(2, "0")}</span>
      <h3>${title}</h3>
      <div class="event-dates">${escapeHTML(event.hijriDate || "")}${event.hijriDate && (event.dateLabel || event.gregorianDate) ? " · " : ""}${escapeHTML(event.dateLabel || event.gregorianDate || "")}</div>
      <p class="event-time">${escapeHTML(event.time || "")}</p>
      <div class="event-details"><strong>${escapeHTML(event.venue || "")}</strong><span>${escapeHTML(event.address || "")}</span></div>
      ${event.note ? `<p class="event-note">${escapeHTML(event.note)}</p>` : ""}
      <div class="event-actions">
        <a class="button button-primary" href="${escapeHTML(event.mapUrl || "#")}" target="_blank" rel="noopener">View on Map ↗</a>
        <button class="button button-outline calendar-btn" type="button" data-index="${index}">Add to Calendar</button>
        <a class="button button-outline" href="${shareUrl}" target="_blank" rel="noopener">Share on WhatsApp</a>
        <a class="button button-outline" href="${googleCalendarUrl(event)}" target="_blank" rel="noopener">Google Calendar ↗</a>
      </div></article>`;
  }
  function googleCalendarUrl(event) {
    const start = toCalendarDate(event.start), end = toCalendarDate(event.end);
    const details = `${event.note || ""}\n${event.address || ""}\nInvitation: ${inviteUrl()}`;
    const params = new URLSearchParams({ action:"TEMPLATE", text:`${event.title} — ${cfg.bride?.name || ""} & ${cfg.groom?.name || ""}`, dates:`${start}/${end}`, details, location:event.address || event.venue || "" });
    return `https://calendar.google.com/calendar/render?${params}`;
  }
  function toCalendarDate(value) { const d = new Date(value); if (Number.isNaN(d.getTime())) return ""; return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function downloadICS(event) {
    const esc = (s) => safeText(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const uid = `${event.id || "wedding"}-${Date.now()}@wedding-invitation`;
    const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
      `UID:${uid}`,`DTSTAMP:${toCalendarDate(new Date().toISOString())}`,`DTSTART:${toCalendarDate(event.start)}`,`DTEND:${toCalendarDate(event.end)}`,
      `SUMMARY:${esc(event.title || "Wedding Event")}`,`LOCATION:${esc(event.address || event.venue || "")}`,
      `DESCRIPTION:${esc(`${event.note || ""} Invitation: ${inviteUrl()}`)}`,"END:VEVENT","END:VCALENDAR"];
    const blob = new Blob([lines.join("\r\n")], { type:"text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${(event.title || "wedding-event").toLowerCase().replace(/[^a-z0-9]+/g,"-")}.ics`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function renderEvents() {
    const track = $("eventTrack"), progress = $("eventProgress"); const events = Array.isArray(cfg.events) ? cfg.events : [];
    track.innerHTML = events.map(eventCard).join("");
    progress.innerHTML = events.map((_, i) => `<button class="progress-dot${i === 0 ? " active" : ""}" type="button" aria-label="Go to event ${i + 1}" data-go="${i}"></button>`).join("");
    track.addEventListener("click", e => { const btn = e.target.closest(".calendar-btn"); if (btn) downloadICS(events[Number(btn.dataset.index)]); });
    progress.addEventListener("click", e => { const dot = e.target.closest("[data-go]"); if (dot) track.querySelectorAll(".event-card")[Number(dot.dataset.go)]?.scrollIntoView({behavior:"smooth", block:"center"}); });
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; entry.target.classList.add("visible"); const index = Number(entry.target.dataset.eventIndex); progress.querySelectorAll(".progress-dot").forEach((dot, i) => dot.classList.toggle("active", i === index)); }), { threshold: .28 });
      track.querySelectorAll(".event-card").forEach(card => observer.observe(card));
    } else track.querySelectorAll(".event-card").forEach(card => card.classList.add("visible"));
  }
  function renderContacts() {
    const grid = $("contactGrid");
    grid.innerHTML = (cfg.contacts || []).map(person => `<article class="contact-card"><h3>${escapeHTML(person.name)}</h3><p>${escapeHTML(person.role || "Family coordinator")}</p><div class="contact-actions"><a href="tel:${escapeHTML(person.phone || "")}">Call</a><a href="https://wa.me/${digits(person.whatsapp || person.phone)}" target="_blank" rel="noopener">WhatsApp</a></div></article>`).join("");
  }
  function updateCountdown() {
    const target = new Date(cfg.countdownTarget).getTime(); if (!Number.isFinite(target)) return;
    const diff = Math.max(0, target - Date.now());
    const values = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
    ["days","hours","minutes","seconds"].forEach((id, i) => setText(id, String(values[i]).padStart(2, "0")));
  }
  function setupRSVP() {
    $("rsvpForm").addEventListener("submit", e => {
      e.preventDefault(); const attendance = new FormData(e.currentTarget).get("attendance"); const guests = $("guestCount").value;
      const message = `Assalamu Alaikum! RSVP for ${cfg.bride?.name || "Bride"} & ${cfg.groom?.name || "Groom"}'s wedding:\nAttendance: ${attendance}\nNumber of guests: ${guests}\nThank you.`;
      const number = digits(cfg.whatsappRsvpNumber); if (!number) { alert("Please add a WhatsApp RSVP number in config.js."); return; }
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    });
  }
  let petalFrame = 0, petals = [], petalCtx, canvas, burstUntil = 0;
  function startPetals() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    canvas = $("petalCanvas"); petalCtx = canvas.getContext("2d");
    const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; petalCtx.setTransform(dpr,0,0,dpr,0,0); };
    resize(); window.addEventListener("resize", resize, {passive:true}); burstUntil = performance.now() + 6000;
    const colors = ["#e8c9c4","#f7eee7","#fffaf0","#d8e2d2"];
    const addPetal = (burst) => petals.push({x:Math.random()*innerWidth,y:burst?-20:Math.random()*innerHeight,vy:.5+Math.random()*1.2,vx:-.5+Math.random(),rot:Math.random()*6,vr:-.03+Math.random()*.06,size:3+Math.random()*5,color:colors[Math.floor(Math.random()*colors.length)],sway:Math.random()*3});
    for(let i=0;i<75;i++) addPetal(true);
    const draw = now => {
      petalCtx.clearRect(0,0,innerWidth,innerHeight); const burst = now < burstUntil;
      if (burst && petals.length < 100) for(let i=0;i<2;i++) addPetal(true); else if (!burst && Math.random() < .12 && petals.length < 16) addPetal(false);
      petals.forEach(p => { p.y += p.vy; p.x += p.vx + Math.sin(p.y/40+p.sway)*.35; p.rot += p.vr; petalCtx.save(); petalCtx.translate(p.x,p.y); petalCtx.rotate(p.rot); petalCtx.globalAlpha = .65; petalCtx.fillStyle = p.color; petalCtx.beginPath(); petalCtx.ellipse(0,0,p.size,p.size*.58,0,0,Math.PI*2); petalCtx.fill(); petalCtx.restore(); });
      petals = petals.filter(p => p.y < innerHeight + 20); petalFrame = requestAnimationFrame(draw);
    };
    petalFrame = requestAnimationFrame(draw);
    setTimeout(() => { if (petalFrame) cancelAnimationFrame(petalFrame); petalFrame = requestAnimationFrame(draw); }, 6000);
  }
  let audio;
  function setupAudio() {
    const toggle = $("audioToggle"); if (!cfg.audioSrc) return;
    audio = new Audio(cfg.audioSrc); audio.loop = true; audio.volume = .25; toggle.hidden = false;
    toggle.addEventListener("click", () => {
      if (audio.paused) audio.play().then(() => { toggle.innerHTML = "♫ <span>Sound on</span>"; toggle.setAttribute("aria-label","Mute background audio"); }).catch(()=>{});
      else { audio.pause(); toggle.innerHTML = "♪ <span>Sound off</span>"; toggle.setAttribute("aria-label","Unmute background audio"); }
    });
    window.__playInviteAudio = () => audio.play().catch(() => { toggle.innerHTML = "♪ <span>Sound off</span>"; });
  }
  function openInvitation() {
    const screen = $("envelopeScreen"); if (screen.classList.contains("opening")) return;
    screen.classList.add("opening"); window.__playInviteAudio?.();
    setTimeout(() => { $("invitation").classList.remove("is-hidden"); screen.classList.add("dismiss"); startPetals(); $("invitation").scrollIntoView({behavior:"smooth",block:"start"}); setTimeout(() => screen.remove(), 1000); }, 1050);
  }
  function init() { initCopy(); renderEvents(); renderContacts(); setupRSVP(); setupAudio(); updateCountdown(); setInterval(updateCountdown, 1000); $("openInvite").addEventListener("click", openInvitation); }
  document.addEventListener("DOMContentLoaded", init);
})();