/* ==========================================================================
   VOLCÁN HIKING · «El Ascenso» — script.js
   Todo el contenido es visible por defecto; los efectos solo lo mejoran.
   ========================================================================== */

/* Única fuente del número de WhatsApp (10 dígitos, sin +52). Vacío = se ocultan botones y formulario. */
const WHATSAPP = "2212436515";

/* Enlaces externos del negocio. Vacíos = no se muestran (el cliente aún no los entrega). */
const LINKS = { instagram: "https://www.instagram.com/volcan.hikingmexico", tripadvisor: "", getyourguide: "", review: "" };

(function () {
  "use strict";

  const html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(pointer: fine)").matches;
  const isDesk = () => window.matchMedia("(min-width: 1024px)").matches;
  const raf = (fn) => window.requestAnimationFrame(fn);

  /* ======================================================================
     1 · I18N  (ES se toma del propio HTML; aquí solo EN y textos de JS)
     ====================================================================== */
  const I18N = {
    es: {
      chk: "{n} de 6 listo",
      warn1: "Este tour sale solo desde Puebla; cotizamos desde CDMX por WhatsApp.",
      warn2: "Este tour sale desde CDMX.",
      stName: "Escribe tu nombre para continuar.",
      stOk: "Abriendo WhatsApp…",
      title: "Volcan Hiking | Tours de hiking al Iztaccíhuatl y La Malinche desde Puebla y CDMX",
      desc: "Hiking guiado en el Iztaccíhuatl y La Malinche con salidas desde Puebla y CDMX. Grupos de máximo 10, transporte a tu hotel, alimentos y baño turco. Reserva por WhatsApp.",
      wk: ["L", "M", "M", "J", "V", "S", "D"]
    },
    en: {
      chk: "{n} of 6 ready",
      warn1: "This tour departs from Puebla only; we quote from Mexico City on WhatsApp.",
      warn2: "This tour departs from Mexico City.",
      stName: "Please enter your name to continue.",
      stOk: "Opening WhatsApp…",
      title: "Volcan Hiking | Guided hiking tours to Iztaccíhuatl and La Malinche from Puebla and Mexico City",
      desc: "Guided hiking on Iztaccíhuatl and La Malinche departing from Puebla and Mexico City. Groups of 10 at most, hotel transport, food and steam bath. Book on WhatsApp.",
      wk: ["M", "T", "W", "T", "F", "S", "S"],
      ld: "PREPARING THE CLIMB", skip: "Skip to content",
      n1: "Routes", n2: "Calendar", n3: "What's included", n4: "About us", n5: "FAQ", n6: "Gallery", nb: "Book", mAria: "Open menu",
      eb1: "GUIDED HIKING · IZTACCÍHUATL", eb2: "GUIDED HIKING · LA MALINCHE", eb3: "GUIDED HIKING · FROM PUEBLA AND MEXICO CITY",
      h1a: "Climb before the sun.", h1b: "Come down with the volcano in your soul.",
      hsub: "Guided hikes on Iztaccíhuatl and La Malinche with hotel pickup, mountain fuel and a steam bath on return. Groups of 10 at most.",
      c1: "I want my spot on the next departure", c2: "See the 4 routes",
      qsl: "Read who we are", qsh: "Who <em>we are</em>",
      qs1: "I'm Daniel, a mountain guide from Puebla and founder of Volcán Hiking. After more than 20 years exploring mountains and traveling through corners of Europe, Central America and South America, I've learned that every adventure begins long before the first step: with the excitement of discovering a new place, curiosity and plenty of questions.",
      qs2: "Today I share this passion with a team of bilingual guides who believe in the mountain as a way to connect with nature, people and cultures. We guide you on Iztaccíhuatl and La Malinche, two volcanoes of Puebla.",
      qs3: "At Volcán Hiking we don't sell hikes: we design experiences and walk with you step by step, person to person, so that you discover the mountain, its silence and the richness of our culture. Always with respect for the environment, taking care of every footprint we leave.",
      s1l: "routes", s2l: "people max. per group", s3l: "fixed departures", scroll: "Scroll to climb",
      mq4: "MAX. 10 PEOPLE", mq5: "TUESDAY · WEDNESDAY · THURSDAY", mq6: "STEAM BATH ON RETURN",
      mfe: "What nobody tells you about sunrise",
      mf: "We don't sell tours. We take you to watch <em>day beat night</em> on the mountain, with <em>Popocatépetl</em> straight ahead and a grateful body on the way down.",
      c3: "Let's talk about your first summit",
      re: "THE ROUTES", rh: "Four ways to <em>climb</em>",
      rp: "Pick your volcano. We handle transport, food and the steam bath on the way down.",
      pp: "per person", pmin: "minimum 2", pl: "illustrative profile, not to scale",
      dl1: "Distance", dl2: "Departure", dl3: "Group", dl4: "Finish", dl5: "Ascent", dl6: "Start", dl7: "Route", dl8: "Duration", dl9: "Altitude",
      vh: "from your hotel", vmax: "Max. 10", vbt: "45-min steam bath", vbth: "Herbal steam bath", vmad: "In the early hours", vmin2: "Minimum 2", vruta: "La Joya → Refugio", v7h: "7 hours",
      rm: "Read the full story",
      p1e: "Iztaccíhuatl · easy-to-moderate level · from Puebla and Mexico City",
      p1t: "Legend has it that the warrior Popocatépetl kept watch forever over the sleep of his beloved Iztaccíhuatl. Today she rests beneath the sky, and you walk at her feet while he stays on guard, smoking.",
      p1m: "<p>Before sunrise you set out from Paso de Cortés, at 3,000 meters. The conifer forest greets you with its cold scent, and then you reach the Valley of Silence, where the world fades out and all you hear is your own breathing. You pass Altzomoni, the highest research center in the world, and in the shade of the last tree before La Joya you do a guided meditation: eyes closed, facing the sleeping mountain.</p><p>Then you climb to the first Portillo, up to the mountaineers' cross, at 4,100 meters. Before you, the volcano that breathes.</p><p>The time, up to 7 hours, depends on your experience, your pace and your acclimatization.</p><p>Return ritual: on the way down, your legs carry the effort of the heights. Then comes the traditional steam bath with aromatic herbs. The steam wraps around you, the scents awaken calm and the fatigue dissolves. You come out recovered, light, with the renewed energy of the mountain.</p>",
      p1a: "Elevation profile from 3,000 to 4,100 meters",
      p1c: "45-minute steam bath in Puebla (included when departing from Puebla). Optional relaxing massage, confirm it a day before; not included in the price. From Puebla you can go solo; from Mexico City, minimum 2 people (a solo traveler pays $5,000).",
      c4: "I want a sunrise on Izta",
      p2e: "La Malinche · from Puebla only",
      p2t: "The ancient peoples revered her as Matlalcuéyetl, “she of the blue skirts,” goddess of water and rain. Every cloud that settles on her summit, they said, is a memory of her.",
      p2m: "<p>You start at 3,100 meters, among pine-oak and fir forest. Little by little the forest opens into alpine bunchgrass, a sea of grass at high altitude, until you reach the volcanic ridge, marked by ancient explosive eruptions and by the collapse of its crater.</p><p>At 4,462 meters, the landscape stretches out in every direction. It is one of those summits where you fall silent without realizing it.</p><p>Return ritual: when you come back from the summit, your legs feel every meter gained. A traditional steam bath with aromatic herbs awaits you: between the steam and the scent of the earth, the body loosens, the mind quiets and strength returns. A finish worthy of a goddess of water.</p>",
      p2a: "Elevation profile from 3,100 to 4,462 meters",
      p2c: "Steam bath with aromatic herbs. Optional massage.",
      c5: "Count me in for La Malinche", c5b: "Quote from Mexico City",
      p3e: "Sunrise on La Malinche · from Puebla only",
      p3t: "At 11:00 pm we pick you up at your hotel. While the city sleeps, you set out to meet the mountain. Tonight you will climb La Malinche to welcome the day from its heights.",
      p3m: "<p>The climb begins. We start at 3,100 meters, among pines, oaks and firs. You walk in the early hours, guided by the rhythm of your steps and under the night sky. The cold awakens your senses, the scent of the forest wraps around you and silence becomes part of the path.</p><p>The forest opens. Little by little the trees fall behind and the alpine bunchgrass appears, a sea of high-altitude grass. The air grows thinner and every step asks for calm, breath and presence. Here it is not about getting there fast, but about moving forward with yourself.</p><p>The volcanic ridge. The terrain changes and reveals the history of the mountain, marked by ancient explosive eruptions and by the collapse of its crater. As you walk its last slopes, the horizon begins to light up.</p><p>The summit, at 4,462 meters. After more than 1,300 meters of elevation gain, the landscape opens in every direction. The sun appears, the light uncovers the valleys and volcanoes, and the tiredness changes meaning. It is one of those summits where you fall silent without realizing it. There you understand why staying up all night was worth it.</p><p>Return ritual. After a night of walking and an unforgettable sunrise, your body asks for rest. A steam bath with aromatic herbs awaits you: warm steam, scents of the earth and silence. Your legs relax, your breathing settles and the experience closes with a deep peace.</p><p>You climb a mountain. You come back with a sunrise that stays with you.</p>",
      p3a: "Clock: departure at 11:00 pm, sunrise on La Malinche", clk: "→ sunrise",
      p3c: "Optional relaxing massage on return; confirm it a day before.",
      c6: "I want to walk under the stars",
      p4e: "Iztaccíhuatl · expert level",
      p4t: "They say the most feared warriors of the Mexica world chose Cuautli, the eagle, as an emblem of courage and vision. This route carries its name because it asks the same of whoever dares to walk it: patience, strength and a long gaze.",
      p4m: "<p>Your story begins in the early hours, when the world is still asleep. You arrive at La Joya and there she is, Iztaccíhuatl, immense, like a white woman sleeping beneath the sky. While we get ready for the crossing, you look at her in silence and know there will be no easy paths. You breathe deep and take the first step.</p><p>The mountain wastes no time testing you. The first slopes pull your body out of its comfort zone and the air grows thinner and thinner, until you reach the first portillo, at 4,100 meters. You catch your breath, lift your gaze and keep going toward the second, the Guglia portillo, at 4,370. From there the valley unfolds at your feet. Your legs already feel the effort, but the noise and rush of the world below have grown small.</p><p>After hydrating, you head for Amacuilécatl, the third portillo, at 4,524 meters. The trail steepens and the loose gravel makes you walk with patience, to the rhythm of your breathing. Don't give it all away yet, because the mountain has saved its challenge for the end.</p><p>Then comes the Ojo de Buey, the fourth portillo, and with it the mythical Jabonero pass: steep, with loose rocks and slippery terrain. Here all your senses awaken. Every foothold matters, every step is decided calmly. You no longer think about what you left behind or what you will do tomorrow. There is only the rock, your breathing and the will to go on.</p><p>And suddenly, among volcanic rock and silence, the Refugio de los Cien appears, at 4,780 meters. You stop. The horizon opens before you and you look at the path that a few hours ago seemed impossible. Like the eagle, you now see far, and also within yourself.</p><p>Years from now you will still be telling this story. Not because of the photograph you took, but because of what you discovered while climbing. Because there are routes you walk once and that stay with you forever.</p><p>Cuautli awaits you. Come and write your own story.</p>",
      p4a: "Elevation profile up to 4,780 meters at the Refugio",
      p4c: "Expert level. Minimum 2 people.", c7: "I'm ready for Cuautli",
      ia: "All routes include: pasta, water, electrolytes, fruit, an energy bar and round-trip transport to your hotel within the area.",
      tg1: "Altzomoni · the highest research center in the world", tg2: "First Portillo · face-on view of the active volcano", tg3: "Volcanic ridge of La Malinche, 4,462 m",
      oh: "Some views don't fit on a screen.", c8: "I want to see it in person",
      de: "ROUTE 01, HOUR BY HOUR", dh: "A day of <em>ascent</em>",
      st1t: "We pick you up at your hotel", st1d: "No driving, no hunting for the trailhead.",
      st2t: "The trail begins", st2d: "Conifer forest, grasslands and mountain pines at sunrise.",
      st3t: "Altitude pause", st3d: "The highest research center in the world.",
      st4t: "First Portillo", st4d: "Popocatépetl, straight ahead.",
      st5l: "Fuel", st5t: "Feed your body", st5d: "Pasta, water, electrolytes, fruit and an energy bar.",
      st6t: "Steam bath", st6d: "Close the day in Puebla (when departing from Puebla).",
      c9: "I want to live this day",
      ce: "CALENDAR", ch: "Fixed departures: <em>Tuesday, Wednesday and Thursday</em>",
      cp: "Confirm your date on WhatsApp and we'll reserve your spot.",
      k1t: "Groups of 10 at most", k1d: "Small, cared for and at a good pace.",
      k2t: "From Puebla: go solo or with company", k2d: "One spot is enough.",
      k3t: "From Mexico City: minimum 2 people", k3d: "On Iztaccíhuatl, a solo traveler pays $5,000.",
      plt: "Plan your departure", pl1: "Tour", pl2: "Day", pl3: "People", pl4: "Departing from",
      dMar: "Tue", dMie: "Wed", dJue: "Thu", paxM: "Fewer people", paxP: "More people", plp: "Your message", c10: "Reserve my day",
      se: "After the volcano, the steam", sh: "Your reward: <em>steam and silence</em>",
      sp1: "The mountain has already given you its sunrise; now it's your body's turn to receive its reward. On the way down, close the day in Puebla with a 45-minute steam bath. Let the warm steam wrap around you while your legs relax, your breathing settles and the silence helps you savor everything you have just lived. Included on departures from Puebla.",
      sp2: "Want to pamper yourself a little more? Extend your rest with a relaxing massage on return and let the tiredness slip away little by little. Optional, at an additional cost and available only on departures from Puebla. Confirm it a day before.",
      c11: "I want my steam bath on the way down",
      ie: "WHAT'S INCLUDED AND WHAT TO BRING", ih: "Everything sorted, <em>you just walk</em>", iy: "Included",
      i1: "Pasta", i2: "1.5 L of water", i3: "Electrolytes", i4: "Sports drink or coconut water", i5: "Banana and apple", i6: "Energy bar",
      i7: "Round-trip transport to your hotel within the area", i8: "Steam bath (departing from Puebla, routes 01 to 03)", i9: "Relaxing massage: optional, paid separately",
      iw: "What to bring", w1: "Sunscreen", w2: "Cap", w3: "Non-slip boots or sneakers", w4: "Trekking pants, shorts, sweatpants or comfortable leggings",
      w5: "One extra pair of socks", w6: "An extra change of clothes", cb: "I've got everything, I want to book", cbn: "Check what you already have",
      ae: "ABOUT US", ah: "We are <em>Volcan Hiking</em>",
      ap: "A hiking company that takes travelers to the volcanoes of Puebla, with departures from Puebla and Mexico City. We believe the mountain is best enjoyed with small groups, good food and a finish that takes care of your body.",
      pi1: "Groups of 10 at most", pi2: "We pick you up at your hotel", pi3: "A steam bath to finish", fe: "Find us on",
      ge: "GALLERY", gh: "Moments on <em>the mountain</em>", gm: "See more photos",
      lbl: "Photo gallery", lbc: "Close", lbp: "Previous photo", lbn: "Next photo",
      rv1: "Your review will be the next one. Tell us how the mountain treated you.", rv2: "Leave my review",
      fqe: "FREQUENTLY ASKED QUESTIONS", fqh: "What almost everyone asks <em>before climbing</em>", fqo: "Another question? Message us on WhatsApp",
      q1: "Which days do you depart?", a1: "Tuesday, Wednesday and Thursday.",
      q2: "How many people per group?", a2: "10 at most.",
      q3: "Can I go solo?", a3: "From Puebla, yes. From Mexico City the minimum is 2 people; on Iztaccíhuatl, a solo traveler pays $5,000.",
      q4: "How much does it cost?", a4: "Prices in MXN per person.",
      q5: "What is included?", a5: "Pasta, 1.5 L of water, electrolytes, sports drink or coconut water, banana and apple, an energy bar, round-trip transport to your hotel within the area and a steam bath when departing from Puebla. The relaxing massage is optional and paid separately.",
      q6: "What should I bring?", a6: "Sunscreen, a cap, non-slip boots or sneakers, trekking pants, shorts, sweatpants or comfortable leggings, one extra pair of socks and an extra change of clothes.",
      q7: "Are there departures from Mexico City to La Malinche?", a7: "Ask for a quote on WhatsApp and we'll tell you how to set it up.",
      q8: "Which languages do you speak?", a8: "Spanish and English.",
      th: "Ready to watch the <em>sunrise</em> over the volcano?",
      tp: "Tell us when you want to climb and we'll answer on WhatsApp. Open from 9:00 am to 7:00 pm.",
      fl1: "Name", fph1: "Your name", dMar2: "Tuesday", dMie2: "Wednesday", dJue2: "Thursday", fl2: "Message", fl3: "(optional)",
      c12: "I'm ready: open WhatsApp",
      ct1: "Phone / WhatsApp", ct2: "Hours", ct2v: "9:00 am to 7:00 pm", ct3: "City", ct4: "See location on Google Maps",
      ft1: "Guided hiking on the volcanoes of Puebla · Puebla and Mexico City", ft2: "Reference photos: Unsplash and Pexels.",
      c13: "Message us on WhatsApp", waAria: "Book on WhatsApp", waTip: "Book your departure"
    }
  };

  let lang = "es";
  const t = (k) => (I18N[lang] && I18N[lang][k] != null ? I18N[lang][k] : I18N.es[k]);

  /* ======================================================================
     2 · WhatsApp
     ====================================================================== */
  const TOURS = {
    1: { es: "Amanecer de la Mujer Blanca", en: "Dawn of the White Woman", vol: "Iztaccíhuatl", from: ["pue", "cdmx"] },
    2: { es: "Matlalcuéyetl", en: "Matlalcuéyetl", vol: "La Malinche", from: ["pue"] },
    3: { es: "Citlalli, Camino de Estrellas", en: "Citlalli, Path of Stars", vol: "La Malinche", from: ["pue"] },
    4: { es: "Cuautli, Ruta del Guerrero del Águila", en: "Cuautli, Eagle Warrior Trail", vol: "Iztaccíhuatl", from: ["cdmx"] }
  };
  const DAYS = { mar: { es: "martes", en: "Tuesday" }, mie: { es: "miércoles", en: "Wednesday" }, jue: { es: "jueves", en: "Thursday" } };
  const ORIGIN = { pue: { es: "Puebla", en: "Puebla" }, cdmx: { es: "CDMX", en: "Mexico City" } };
  let activeTour = 0;

  const waUrl = (msg) => "https://wa.me/52" + WHATSAPP + "?text=" + encodeURIComponent(msg);

  function msgTour(id) {
    const tr = TOURS[id];
    if (!tr) return msgGeneral();
    return lang === "en"
      ? "Hi Volcan Hiking, I'd like to book *" + tr.en + "* (" + tr.vol + "). Which date is available (Tue, Wed or Thu)?"
      : "Hola Volcan Hiking, quiero reservar *" + tr.es + "* (" + tr.vol + "). ¿Qué fecha tienen disponible (mar, mié o jue)?";
  }
  const msgGeneral = () => lang === "en"
    ? "Hi Volcan Hiking, I'd like information about your volcano departures."
    : "Hola Volcan Hiking, quiero información de sus salidas a los volcanes.";

  function msgFor(el) {
    const k = el.dataset.wa;
    if (k === "tour") return msgTour(el.dataset.tour);
    if (k === "cdmx2") return lang === "en"
      ? "Hi, I'd like a quote for the Matlalcuéyetl (La Malinche) tour departing from Mexico City."
      : "Hola, quiero cotizar el tour Matlalcuéyetl (La Malinche) saliendo desde CDMX.";
    if (k === "cdmx4") return lang === "en"
      ? "Hi, I'd like a quote for the Cuautli (Iztaccíhuatl) tour departing from Mexico City."
      : "Hola, quiero cotizar el tour Cuautli (Iztaccíhuatl) saliendo desde CDMX.";
    if (k === "steam") return lang === "en"
      ? "Hi Volcan Hiking, I'd like to book a departure with the steam bath on return."
      : "Hola Volcan Hiking, quiero reservar una salida con baño turco al regreso.";
    if (k === "float") return activeTour ? msgTour(activeTour) : msgGeneral();
    return msgGeneral();
  }

  function refreshWA() {
    if (!WHATSAPP) { html.classList.add("no-wa"); return; }
    $$("[data-wa]").forEach((a) => {
      a.href = waUrl(msgFor(a));
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  function buildMsg(o) {
    const tr = TOURS[o.tour];
    const day = DAYS[o.day][lang];
    const origin = ORIGIN[o.from][lang];
    const n = o.pax;
    let m;
    if (lang === "en") {
      m = "Hi Volcan Hiking, " + (o.name ? "I'm " + o.name + ". " : "") + "I'd like to book *" + tr.en + "* (" + tr.vol + ") on " + day + " for " + n + (n === 1 ? " person" : " people") + ", departing from " + origin + ".";
    } else {
      m = "Hola Volcan Hiking, " + (o.name ? "soy " + o.name + ". " : "") + "quiero reservar *" + tr.es + "* (" + tr.vol + ") el " + day + " para " + n + (n === 1 ? " persona" : " personas") + ", saliendo desde " + origin + ".";
    }
    if (o.extra) m += " " + o.extra;
    return m;
  }

  /* ======================================================================
     3 · i18n runtime
     ====================================================================== */
  function storeES() {
    $$("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; if (!(k in I18N.es)) I18N.es[k] = el.innerHTML; });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key && !(key in I18N.es)) I18N.es[key] = el.getAttribute(attr);
      });
    });
  }

  function applyLang(l) {
    lang = l;
    html.lang = l === "en" ? "en" : "es-MX";
    $$("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v != null) el.innerHTML = v;
    });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        const v = t(key);
        if (attr && v != null) el.setAttribute(attr, v);
      });
    });
    document.title = t("title");
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("desc"));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    $$("#week li").forEach((li, i) => { const b = $("b", li); if (b) b.textContent = t("wk")[i]; });
    try { localStorage.setItem("vh_lang", l); } catch (e) { /* sin almacenamiento */ }
    wrapH1();
    splitManifest();
    refreshWA();
    updatePlanner();
    updateChecklist();
    $$(".hero-stats .dd-t").forEach((d) => { d.textContent = l === "en" ? "Tue·Wed·Thu" : "Mar·Mié·Jue"; });
  }

  /* ======================================================================
     4 · Texto en palabras (H1 y manifiesto)
     ====================================================================== */
  function wrapH1() {
    let idx = 0;
    $$("[data-words]").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = "";
      words.forEach((w, i) => {
        const s = document.createElement("span");
        s.className = "w";
        s.style.setProperty("--wi", idx++);
        const inner = document.createElement("span");
        inner.textContent = w;
        s.appendChild(inner);
        el.appendChild(s);
        if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
      });
    });
  }

  let mfWords = [];
  function splitManifest() {
    const el = $("#mfText");
    if (!el) return;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else { const s = document.createElement("span"); s.className = "mw"; s.textContent = part; frag.appendChild(s); }
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) walk(ch);
      });
    };
    walk(el);
    el.classList.add("split");
    mfWords = $$(".mw", el);
    mfLast = -1;
  }
  let mfLast = -1;

  /* ======================================================================
     5 · Curvas de nivel (SVG generado)
     ====================================================================== */
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t2 = Math.imul(seed ^ (seed >>> 15), 1 | seed); t2 = (t2 + Math.imul(t2 ^ (t2 >>> 7), 61 | t2)) ^ t2; return ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296; }; }
  function buildContours() {
    const NS = "http://www.w3.org/2000/svg";
    $$("[data-contour]").forEach((host, hi) => {
      const n = parseInt(host.dataset.contour, 10) || 12;
      const rand = rng(97 + hi * 31);
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "-100 -100 200 200");
      svg.setAttribute("aria-hidden", "true");
      for (let i = 0; i < n; i++) {
        const base = 9 + i * (84 / n);
        const k = 2 + (i % 3), phi = rand() * 6.283, phi2 = rand() * 6.283, a = 1.4 + i * 0.2;
        let d = "";
        for (let s = 0; s <= 96; s++) {
          const th = (s / 96) * Math.PI * 2;
          const r = base + Math.sin(th * k + phi) * a + Math.sin(th * (k + 3) + phi2) * a * 0.5;
          d += (s ? "L" : "M") + (Math.cos(th) * r).toFixed(1) + " " + (Math.sin(th) * r).toFixed(1);
        }
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", d + "Z");
        svg.appendChild(p);
      }
      host.appendChild(svg);
    });
  }

  /* ======================================================================
     6 · Contador (anime.js si existe, si no rAF)
     ====================================================================== */
  const fmt = () => new Intl.NumberFormat(lang === "en" ? "en-US" : "es-MX");
  function countTo(el, to, dur) {
    const set = (v) => { el.textContent = fmt().format(Math.round(v)); };
    if (RM) { set(to); return; }
    if (window.anime) {
      const o = { v: 0 };
      window.anime({ targets: o, v: to, duration: dur, easing: "easeOutExpo", update: () => set(o.v), complete: () => set(to) });
      return;
    }
    const t0 = performance.now();
    (function step(now) {
      const p = clamp((now - t0) / dur);
      set(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf(step);
    })(t0);
  }

  /* ======================================================================
     7 · Cargador + arranque del hero
     ====================================================================== */
  const loader = $("#loader");
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    html.classList.add("hero-on");
    $$("[data-count]").forEach((el) => countTo(el, parseInt(el.dataset.count, 10), 1600));
    if (!RM && window.anime) {
      window.anime({ targets: "#heroSun", opacity: [0, 1], duration: 2200, easing: "easeOutQuad" });
    }
  }
  function runLoader() {
    if (!loader) { startHero(); return; }
    if (RM) { loader.classList.add("gone"); startHero(); return; }
    const num = $("#ldNum");
    const t0 = performance.now();
    (function tick(now) {
      const p = clamp((now - t0) / 1550);
      if (num) num.textContent = new Intl.NumberFormat("es-MX").format(Math.round((1 - Math.pow(1 - p, 3)) * 4100));
      if (p < 1) raf(tick);
    })(t0);
    setTimeout(() => {
      loader.classList.add("out");
      setTimeout(startHero, 260);
      setTimeout(() => loader.classList.add("gone"), 800);
    }, 1600);
    setTimeout(startHero, 2400); /* respaldo */
  }

  /* ======================================================================
     8 · Partículas del hero
     ====================================================================== */
  const mouse = { x: -999, y: -999, nx: 0, ny: 0 };
  function initParticles() {
    const cv = $("#particles");
    const hero = $("#inicio");
    if (!cv || !cv.getContext || RM) return;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, parts = [], running = false, inView = true, last = 0;

    function make(initial) {
      const ember = Math.random() < 0.6;
      return {
        ember,
        x: Math.random() * W,
        y: ember ? (initial ? H * (0.4 + Math.random() * 0.6) : H * (0.78 + Math.random() * 0.22)) : (initial ? Math.random() * H : -10),
        r: ember ? 0.8 + Math.random() * 1.9 : 1 + Math.random() * 2.2,
        vy: ember ? -(0.25 + Math.random() * 0.6) : 0.25 + Math.random() * 0.5,
        ph: Math.random() * 6.28, sp: 0.8 + Math.random() * 1.6, sw: 8 + Math.random() * 18, ox: 0
      };
    }
    function resize() {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 768 ? 32 : 70;
      parts = [];
      for (let i = 0; i < n; i++) parts.push(make(true));
    }
    function frame(now) {
      if (!running) return;
      const dt = Math.min(40, now - last) / 16.7; last = now;
      ctx.clearRect(0, 0, W, H);
      const hr = hero.getBoundingClientRect();
      const mx = mouse.x - hr.left, my = mouse.y - hr.top, tt = now / 1000;
      for (const p of parts) {
        p.y += p.vy * dt;
        const x = p.x + Math.sin(tt * 0.6 + p.ph) * p.sw + p.ox;
        const dx = x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 3600) { const d = Math.sqrt(d2) || 1; p.ox += (dx / d) * (60 - d) * 0.04; }
        p.ox *= 0.96;
        if (p.ember) {
          const a = 0.35 + 0.65 * Math.abs(Math.sin(tt * p.sp + p.ph));
          const fade = clamp(p.y / (H * 0.9));
          ctx.fillStyle = "rgba(232,160,106," + (a * fade).toFixed(3) + ")";
          ctx.shadowColor = "rgba(192,101,43,.9)"; ctx.shadowBlur = 8;
          if (p.y < -10) Object.assign(p, make(false));
        } else {
          ctx.fillStyle = "rgba(255,255,255," + (0.5 + 0.3 * Math.sin(tt + p.ph)).toFixed(3) + ")";
          ctx.shadowBlur = 0;
          if (p.y > H + 10) Object.assign(p, make(false), { y: -10 });
        }
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf(frame);
    }
    function start() { if (running || !inView || document.hidden) return; running = true; last = performance.now(); raf(frame); }
    function stop() { running = false; }
    resize();
    window.addEventListener("resize", () => { resize(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { inView = es[0].isIntersecting; inView ? start() : stop(); }, { threshold: 0 }).observe(hero);
    }
    start();
  }

  /* ======================================================================
     9 · Perfiles de elevación (punto que recorre la ruta) + estrellas
     ====================================================================== */
  function initProfiles() {
    const items = $$(".prof").map((fig) => {
      const path = $(".line", fig), dot = $(".dot", fig);
      if (!path || !dot) return null;
      const len = path.getTotalLength();
      const p0 = path.getPointAtLength(0);
      dot.setAttribute("cx", p0.x); dot.setAttribute("cy", p0.y); dot.style.opacity = "0";
      return { fig, path, dot, len };
    }).filter(Boolean);
    if (!items.length) return;
    if (RM) { items.forEach((it) => { const p = it.path.getPointAtLength(it.len); it.dot.setAttribute("cx", p.x); it.dot.setAttribute("cy", p.y); it.dot.style.opacity = "1"; }); return; }
    (function loop(now) {
      const ph = ((now / 1000) % 7) / 7;
      const e = ph < 0.85 ? 1 - Math.pow(1 - ph / 0.85, 2) : 1;
      items.forEach((it) => {
        if (!it.fig.classList.contains("in")) return;
        const p = it.path.getPointAtLength(it.len * e);
        it.dot.setAttribute("cx", p.x); it.dot.setAttribute("cy", p.y);
        it.dot.style.opacity = ph < 0.95 ? "1" : String(1 - (ph - 0.95) / 0.05);
      });
      raf(loop);
    })(performance.now());
  }

  function initStars() {
    const cv = $("#stars"), dawn = $("#dawn");
    if (!cv) return;
    const ticks = $(".ck-ticks");
    if (ticks) {
      const NS = "http://www.w3.org/2000/svg";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2, l = document.createElementNS(NS, "line");
        l.setAttribute("x1", 120 + Math.cos(a) * 88); l.setAttribute("y1", 120 + Math.sin(a) * 88);
        l.setAttribute("x2", 120 + Math.cos(a) * (i % 3 ? 82 : 78)); l.setAttribute("y2", 120 + Math.sin(a) * (i % 3 ? 82 : 78));
        ticks.appendChild(l);
      }
    }
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, stars = [], shoot = null, nextShoot = 2500;
    function resize() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      for (let i = 0; i < 80; i++) stars.push({ x: Math.random() * W, y: Math.random() * H * 0.85, r: 0.4 + Math.random() * 1.3, ph: Math.random() * 6.28, sp: 0.8 + Math.random() * 2.2, gold: Math.random() < 0.3 });
    }
    function draw(now) {
      const rr = cv.getBoundingClientRect();
      const vis = rr.right > 0 && rr.left < window.innerWidth && rr.bottom > 0 && rr.top < window.innerHeight;
      if (vis && !RM) {
        if (!W || Math.abs(rr.width - W) > 2) resize();
        ctx.clearRect(0, 0, W, H);
        const tt = now / 1000;
        for (const s of stars) {
          const a = 0.35 + 0.65 * Math.abs(Math.sin(tt * s.sp + s.ph));
          ctx.fillStyle = s.gold ? "rgba(201,162,75," + a.toFixed(2) + ")" : "rgba(255,255,255," + a.toFixed(2) + ")";
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        }
        nextShoot -= 16;
        if (!shoot && nextShoot < 0) { shoot = { x: W * (0.3 + Math.random() * 0.6), y: H * Math.random() * 0.3, life: 0 }; nextShoot = 6000; }
        if (shoot) {
          shoot.life += 0.03; shoot.x -= 7; shoot.y += 3.2;
          const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x + 60, shoot.y - 28);
          g.addColorStop(0, "rgba(255,255,255," + (1 - shoot.life).toFixed(2) + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x + 60, shoot.y - 28); ctx.stroke();
          if (shoot.life >= 1) shoot = null;
        }
        if (dawn) dawn.style.setProperty("--dw", (0.2 + 0.55 * (0.5 + 0.5 * Math.sin(tt / 4.5))).toFixed(3));
      }
      raf(draw);
    }
    resize();
    raf(draw);
  }

  /* ======================================================================
     10 · Revelados con respaldo por geometría
     ====================================================================== */
  const pending = new Set();
  function showEl(el) { el.classList.add("in"); pending.delete(el); if (ioReveal) ioReveal.unobserve(el); }
  let ioReveal = null;
  function geoReveal() {
    const vh = window.innerHeight, vw = window.innerWidth;
    pending.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0 && r.left < vw && r.right > 0) showEl(el);
    });
  }
  function initReveal() {
    $$(".rv, .dr").forEach((el, i) => { if (el.classList.contains("rv") && !el.style.getPropertyValue("--i")) el.style.setProperty("--i", String(i % 4)); pending.add(el); });
    if ("IntersectionObserver" in window) {
      ioReveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) showEl(e.target); }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      pending.forEach((el) => ioReveal.observe(el));
    }
    geoReveal();
    setTimeout(geoReveal, 2000);
    setTimeout(() => { pending.forEach(showEl); }, 4500); /* nada se queda oculto */
  }

  /* ======================================================================
     11 · Bucle de scroll
     ====================================================================== */
  const el = {
    hdr: $("#hdr"), progress: $("#progress"), hud: $("#hud"), hudNum: $("#hudNum"), hudFill: $("#hudFill"),
    hero: $("#inicio"), heroMedia: $("#heroMedia"), heroIn: $("#heroIn"), heroSun: $("#heroSun"), crests: $$(".crest"),
    mf: $("#mfText"), rutasScroll: $("#rutasScroll"), rutasPin: $("#rutasPin"), track: $("#rutasTrack"), panels: $$(".panel"),
    rCount: $("#rCount"), open: $("#vista"), openFrame: $("#openFrame"), tags: $$("#openTags .tag"), openCopy: $("#openCopy"),
    steps: $$("#steps .step"), stepsList: $("#steps"), dayPhoto: $("#dayPhoto"), ring: $(".ring"), ringFg: $("#ringFg"), ringNum: $("#ringNum"),
    about: $(".ap-clip"), aboutImg: $("#aboutImg"), contact: $("#contacto"), ctSun: $("#ctSun"), foot: $(".foot"), footWord: $("#footWord"),
    float: $("#waFloat"), rutas: $("#rutas")
  };
  const hudMarks = $$(".hud-m");
  const numFmt = new Intl.NumberFormat("es-MX");
  const MARK = { 1: 4100, 2: 4462, 3: 4462, 4: 4780 };
  let ticking = false, lastDay = -1, lastFloat = false;

  function update() {
    ticking = false;
    const vh = window.innerHeight, vw = window.innerWidth, sy = window.scrollY || window.pageYOffset;
    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = clamp(sy / docH);
    const heroH = el.hero ? el.hero.offsetHeight : vh;

    if (el.progress) el.progress.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (el.hdr) el.hdr.classList.toggle("solid", sy > 40);
    html.style.setProperty("--noche", (1 - p).toFixed(3));

    /* Altímetro */
    const alt = Math.round((2100 + p * (4780 - 2100)) / 10) * 10;
    if (el.hudNum) el.hudNum.textContent = numFmt.format(alt);
    if (el.hud) {
      el.hud.style.setProperty("--hp", p.toFixed(4));
      el.hud.classList.toggle("show", sy > heroH * 0.6);
    }
    hudMarks.forEach((m) => m.classList.toggle("lit", parseInt(m.dataset.h, 10) <= alt));

    /* WhatsApp flotante */
    if (el.float && WHATSAPP) {
      const show = sy > heroH * 0.75;
      if (show !== lastFloat) { lastFloat = show; el.float.classList.toggle("show", show); }
    }

    /* Hero: parallax y desvanecimiento */
    if (!RM && sy < heroH * 1.3) {
      if (el.heroMedia) el.heroMedia.style.transform = "translate3d(0," + (sy * 0.28).toFixed(1) + "px,0)";
      if (el.heroIn) {
        el.heroIn.style.transform = "translate3d(0," + (-sy * 0.14).toFixed(1) + "px,0)";
        el.heroIn.style.opacity = String(clamp(1 - sy / (heroH * 0.65)).toFixed(3));
      }
      if (el.heroSun) el.heroSun.style.setProperty("--sy", (-sy * 0.1).toFixed(1) + "px");
      el.crests.forEach((c) => {
        const d = parseFloat(c.dataset.d) || 0.2;
        c.style.transform = "translate3d(" + (mouse.nx * 14 * (d / 0.34)).toFixed(1) + "px," + (sy * d * 0.35 + mouse.ny * 6 * (d / 0.34)).toFixed(1) + "px,0)";
      });
    }

    /* Manifiesto: palabras que se iluminan */
    if (el.mf && mfWords.length) {
      const r = el.mf.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) {
        const pr = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
        const n = mfWords.length, base = pr * (n + 8);
        const key = Math.round(base * 10);
        if (key !== mfLast) {
          mfLast = key;
          mfWords.forEach((w, i) => { w.style.opacity = (0.16 + 0.84 * clamp((base - i) / 8)).toFixed(2); });
        }
      }
    }

    /* Rutas */
    if (el.rutasScroll && el.track) {
      const r = el.rutasScroll.getBoundingClientRect();
      const inView = r.top < vh * 0.6 && r.bottom > vh * 0.4;
      let idx = 0;
      if (isDesk()) {
        const total = Math.max(1, r.height - vh);
        const pr = clamp(-r.top / total);
        const maxX = Math.max(0, el.track.scrollWidth - vw);
        el.track.style.transform = "translate3d(" + (-pr * maxX).toFixed(1) + "px,0,0)";
        idx = Math.round(pr * (el.panels.length - 1));
        el.rutasPin.style.setProperty("--rp", pr.toFixed(4));
        el.panels.forEach((pn) => pn.style.setProperty("--cover", "0"));
      } else {
        el.track.style.transform = "";
        let best = 1e9;
        el.panels.forEach((pn, i) => {
          const pr2 = pn.getBoundingClientRect();
          const d = Math.abs(pr2.top + pr2.height / 2 - vh / 2);
          if (d < best) { best = d; idx = i; }
          const next = el.panels[i + 1];
          const cover = next ? clamp((96 - pr2.top) / (pr2.height * 0.9)) : 0;
          pn.style.setProperty("--cover", cover.toFixed(3));
        });
      }
      if (el.rCount) el.rCount.textContent = "0" + (idx + 1) + " / 04";
      const newTour = inView ? idx + 1 : 0;
      if (newTour !== activeTour) {
        activeTour = newTour;
        if (el.float && WHATSAPP) el.float.href = waUrl(msgFor(el.float));
        hudMarks.forEach((m) => m.classList.toggle("act", !!newTour && parseInt(m.dataset.h, 10) === MARK[newTour]));
      }
    }

    /* La montaña se abre */
    if (el.open && el.openFrame) {
      const r = el.open.getBoundingClientRect();
      const total = Math.max(1, r.height - vh);
      const pr = clamp(-r.top / total);
      const q = clamp(pr / 0.62), e = 1 - Math.pow(1 - q, 3);
      const f = el.openFrame.style;
      f.setProperty("--iy", (22 * (1 - e)).toFixed(2) + "%");
      f.setProperty("--ix", (18 * (1 - e)).toFixed(2) + "%");
      f.setProperty("--rad", (28 * (1 - e)).toFixed(1) + "px");
      f.setProperty("--sc", (1.25 - 0.25 * e).toFixed(3));
      const th = [0.5, 0.68, 0.84];
      el.tags.forEach((tg, i) => tg.classList.toggle("show", q > th[i]));
      if (el.openCopy) el.openCopy.classList.toggle("show", q > 0.9 || pr > 0.8);
    }

    /* Un día de ascenso */
    if (el.steps.length) {
      let lit = 0;
      el.steps.forEach((s) => {
        const r = s.getBoundingClientRect();
        const on = r.top < vh * 0.62 && r.bottom > 0 && !(r.top > vh);
        const passed = r.top < vh * 0.62;
        s.classList.toggle("lit", passed);
        if (passed) lit++;
        void on;
      });
      const lr = el.stepsList.getBoundingClientRect();
      el.stepsList.style.setProperty("--lp", clamp((vh * 0.62 - lr.top) / Math.max(1, lr.height)).toFixed(3));
      const day = Math.round((lit / el.steps.length) * 10) / 10;
      if (el.dayPhoto && day !== lastDay) { lastDay = day; el.dayPhoto.style.setProperty("--day", String(day)); }
    }

    /* Anillo de vapor */
    if (el.ring && el.ringFg) {
      const r = el.ring.getBoundingClientRect();
      const pr = clamp((vh * 0.92 - r.top) / (vh * 0.65));
      el.ringFg.style.strokeDashoffset = String((1 - pr).toFixed(3));
      if (el.ringNum) el.ringNum.textContent = String(Math.round(45 * pr));
    }

    /* Nosotros: parallax interno */
    if (el.about && el.aboutImg && !RM) {
      const r = el.about.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const max = r.height * 0.09;
        const py = clamp(((r.top + r.height / 2) - vh / 2) * -0.08, -max, max) - max;
        el.aboutImg.style.setProperty("--py", py.toFixed(1) + "px");
      }
    }

    /* Contacto: sol que sube */
    if (el.contact && el.ctSun) {
      const r = el.contact.getBoundingClientRect();
      const pr = clamp((vh - r.top) / (vh + r.height * 0.4));
      el.ctSun.style.setProperty("--sy", ((1 - pr) * 180 - 40).toFixed(1) + "px");
    }

    /* Footer: wordmark que se rellena */
    if (el.foot && el.footWord) {
      const r = el.foot.getBoundingClientRect();
      el.footWord.style.setProperty("--fa", (clamp((vh - r.top) / (r.height * 0.9)) * 0.9).toFixed(3));
    }

    geoReveal();
  }
  function request() { if (!ticking) { ticking = true; raf(update); } }

  /* ======================================================================
     12 · Interacciones
     ====================================================================== */
  function initHeader() {
    const burger = $("#burger"), menu = $("#menu");
    if (!burger || !menu) return;
    const set = (open) => {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", () => set(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1024) set(false); });
  }

  function initEyebrow() {
    const items = $$(".eb-rot .eyebrow");
    if (items.length < 2 || RM) return;
    let i = 0;
    setInterval(() => {
      items[i].classList.remove("on");
      i = (i + 1) % items.length;
      items[i].classList.add("on");
    }, 2600);
  }

  function initTilt() {
    if (!FINE || RM) return;
    el.panels.forEach((pn) => {
      pn.addEventListener("pointermove", (e) => {
        if (!isDesk()) return;
        const r = pn.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        pn.style.transform = "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg)";
      });
      pn.addEventListener("pointerleave", () => { pn.style.transform = ""; });
    });
  }

  function initSteam() {
    const host = $(".steam-fx");
    if (!host || RM) return;
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("i");
      b.className = "blob";
      const s = 140 + Math.random() * 160;
      b.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + s.toFixed(0) + "px;height:" + s.toFixed(0) + "px;animation-duration:" + (14 + Math.random() * 12).toFixed(1) + "s;animation-delay:-" + (Math.random() * 20).toFixed(1) + "s;--dx:" + ((Math.random() - 0.5) * 120).toFixed(0) + "px";
      host.appendChild(b);
    }
  }

  function initMarquee() {
    $$(".mq-row").forEach((row) => {
      const g = $(".mq-grp", row);
      if (!g) return;
      const c = g.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      row.appendChild(c);
    });
  }

  /* Planificador */
  const plan = { tour: "1", day: "mar", pax: 2, from: "pue" };
  function updatePlanner() {
    const prev = $("#plPrev"), warn = $("#plWarn"), go = $("#plGo"), out = $("#paxOut");
    if (!prev) return;
    if (out) out.textContent = String(plan.pax);
    prev.textContent = buildMsg({ tour: plan.tour, day: plan.day, pax: plan.pax, from: plan.from });
    const tr = TOURS[plan.tour];
    let w = "";
    if (plan.from === "cdmx" && !tr.from.includes("cdmx")) w = t("warn1");
    else if (plan.from === "pue" && !tr.from.includes("pue")) w = t("warn2");
    if (warn) { warn.hidden = !w; warn.textContent = w; }
    if (go && WHATSAPP) { go.href = waUrl(prev.textContent); go.target = "_blank"; go.rel = "noopener"; }
  }
  function initPlanner() {
    const bind = (id, key) => $$("input", $(id)).forEach((i) => i.addEventListener("change", () => { plan[key] = i.value; updatePlanner(); }));
    if (!$("#planner")) return;
    bind("#plTour", "tour"); bind("#plDay", "day"); bind("#plFrom", "from");
    $("#paxMinus").addEventListener("click", () => { plan.pax = Math.max(1, plan.pax - 1); updatePlanner(); });
    $("#paxPlus").addEventListener("click", () => { plan.pax = Math.min(10, plan.pax + 1); updatePlanner(); });
    updatePlanner();
  }

  /* Formulario de contacto */
  function initForm() {
    const form = $("#form");
    if (!form) return;
    const status = $("#fStatus"), name = $("#fn");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!WHATSAPP) return;
      const nm = name.value.trim();
      if (!nm) {
        name.setAttribute("aria-invalid", "true");
        status.textContent = t("stName");
        name.focus();
        return;
      }
      name.removeAttribute("aria-invalid");
      const msg = buildMsg({
        name: nm, tour: $("#ft").value, day: $("#fd").value,
        pax: clamp(parseInt($("#fp").value, 10) || 1, 1, 10), from: $("#ff").value, extra: $("#fm").value.trim()
      });
      status.textContent = t("stOk");
      const w = window.open(waUrl(msg), "_blank", "noopener");
      if (!w) window.location.href = waUrl(msg);
    });
    name.addEventListener("input", () => { if (name.value.trim()) { name.removeAttribute("aria-invalid"); status.textContent = ""; } });
  }

  /* Checklist con localStorage */
  const KEY = "vh_checks";
  function updateChecklist() {
    const boxes = $$("#checks input");
    if (!boxes.length) return;
    const n = boxes.filter((b) => b.checked).length;
    const c = $("#chkCount"), ring = $("#chkRing"), go = $("#chkGo"), hint = $("#chkHint");
    if (c) c.textContent = t("chk").replace("{n}", n);
    if (ring) ring.style.strokeDashoffset = String(1 - n / 6);
    if (go) go.hidden = n < 6 || !WHATSAPP;
    if (hint) hint.hidden = n >= 6;
  }
  function initChecklist() {
    const boxes = $$("#checks input");
    if (!boxes.length) return;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { saved = []; }
    boxes.forEach((b) => {
      b.checked = saved.includes(b.value);
      b.addEventListener("change", () => {
        try { localStorage.setItem(KEY, JSON.stringify(boxes.filter((x) => x.checked).map((x) => x.value))); } catch (e) { /* sin almacenamiento */ }
        updateChecklist();
      });
    });
    updateChecklist();
  }

  /* FAQ con altura animada */
  function initFaq() {
    const list = $$("#faqList details");
    list.forEach((d) => {
      d.open = true;
      const sum = $("summary", d);
      sum.setAttribute("aria-expanded", "false");
      sum.addEventListener("click", (e) => {
        e.preventDefault();
        const open = d.hasAttribute("data-open");
        if (open) d.removeAttribute("data-open"); else d.setAttribute("data-open", "");
        sum.setAttribute("aria-expanded", String(!open));
      });
    });
  }

  /* Enlaces externos del negocio (solo si existen) */
  function initLinks() {
    const defs = [["instagram", "Instagram"], ["tripadvisor", "TripAdvisor"], ["getyourguide", "GetYourGuide"]];
    const found = defs.filter(([k]) => LINKS[k]);
    const mk = (ul) => found.forEach(([k, label]) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = LINKS[k]; a.textContent = label; a.target = "_blank"; a.rel = "noopener noreferrer";
      li.appendChild(a); ul.appendChild(li);
    });
    if (found.length) {
      const find = $("#find"), fl = $("#findList"), soc = $("#social");
      if (find && fl) { mk(fl); find.hidden = false; }
      if (soc) { mk(soc); soc.hidden = false; }
    }
    if (LINKS.review) {
      const rv = $("#review"), a = $("#reviewLink");
      if (rv && a) { a.href = LINKS.review; rv.hidden = false; }
    }
  }

  /* WhatsApp flotante: tooltip periódico */
  function initFloat() {
    const f = el.float;
    if (!f) return;
    if (!WHATSAPP) { html.classList.add("no-wa"); return; }
    f.hidden = false;
    const tip = () => { if (!f.classList.contains("show")) return; f.classList.add("tip"); setTimeout(() => f.classList.remove("tip"), 4500); };
    setTimeout(tip, 6000);
    setInterval(tip, 40000);
  }

  /* Portada: las fotos van cambiando una a una (si el visitante prefiere menos movimiento, se queda la primera) */
  function initHeroSlides() {
    const slides = $$(".hero-slide");
    if (slides.length < 2 || RM) return;
    let i = 0;
    setInterval(() => {
      slides[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("on");
    }, 6500);
  }

  /* Galería: «Ver más fotos» y visor a pantalla completa */
  function initGallery() {
    const grid = $("#galGrid");
    if (!grid) return;
    const items = $$("a[data-gal]", grid);
    const more = $("#galMore");
    const hiddenItems = () => $$(".gal-i[hidden]", grid);
    if (more) {
      if (!hiddenItems().length) more.hidden = true;
      more.addEventListener("click", () => {
        hiddenItems().slice(0, 24).forEach((li) => { li.hidden = false; });
        if (!hiddenItems().length) more.hidden = true;
      });
    }
    const lb = $("#lb"), img = $("#lbImg"), cap = $("#lbCap");
    const bClose = $("#lbClose"), bPrev = $("#lbPrev"), bNext = $("#lbNext");
    if (!lb || !img || !items.length) return;
    let cur = 0, opener = null, x0 = null;
    const show = (i) => {
      cur = (i + items.length) % items.length;
      const th = $("img", items[cur]);
      img.src = items[cur].href;
      img.alt = th ? th.alt : "";
      if (cap) cap.textContent = (cur + 1) + " / " + items.length;
    };
    const open = (i, from) => {
      opener = from;
      show(i);
      lb.hidden = false;
      document.body.classList.add("lb-open");
      bClose.focus();
    };
    const close = () => {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      img.removeAttribute("src");
      if (opener) opener.focus();
    };
    items.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); open(i, a); }));
    bClose.addEventListener("click", close);
    bPrev.addEventListener("click", () => show(cur - 1));
    bNext.addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-fig")) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
      else if (e.key === "Tab") {
        const f = [bClose, bPrev, bNext], k = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* Imágenes remotas que fallan: se ocultan y queda el fondo de respaldo */
  function initImgFallback() {
    $$("img[data-fb]").forEach((img) => {
      const bad = () => { img.style.visibility = "hidden"; };
      img.addEventListener("error", bad);
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) bad();
    });
  }

  /* ======================================================================
     13 · Arranque
     ====================================================================== */
  function init() {
    initMarquee();
    storeES();
    buildContours();
    let start = "es";
    try {
      const q = new URLSearchParams(location.search).get("lang");
      const s = localStorage.getItem("vh_lang");
      start = q === "en" || q === "es" ? q : (s === "en" || s === "es" ? s : "es");
    } catch (e) { start = "es"; }
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
    wrapH1();
    splitManifest();
    $$("[data-count]").forEach((c) => { c.textContent = "0"; });
    if (start !== "es") applyLang(start);
    else { refreshWA(); }
    initHeader(); initEyebrow(); initTilt(); initSteam(); initPlanner(); initForm(); initChecklist(); initFaq(); initLinks(); initFloat(); initHeroSlides(); initGallery(); initImgFallback();
    initReveal();
    initProfiles(); initStars(); initParticles();
    updatePlanner(); updateChecklist();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", () => { request(); setTimeout(geoReveal, 100); });
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2; mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!RM && FINE && window.scrollY < window.innerHeight * 1.2) request();
    }, { passive: true });
    window.addEventListener("load", () => { request(); setTimeout(request, 600); });
    update();
    runLoader();
    setTimeout(geoReveal, 2000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
