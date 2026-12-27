/* =====================================================================
   #KaShi — Festive Royal Carved Calacatta & Makrana Marble Edition
   Interactive Logic: EN/HI Switcher, 3D Marble Doors, Drifting Marigold Petals,
   Scroll Progress, 3-Stage Countdown, Calendar Export, Live Google Sheets RSVP
===================================================================== */

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwbbAxSw7kr5q9UsrNNSbxAIrgynktQx2t6cAUdGSdKVdw4_byW015uRdNxRbAOpXZU/exec';

let currentLang = 'en';

const i18n = {
  en: {
    pageTitle: 'Shipra & Karan Kumar (#KaShi) — Wedding Invitation | 19 April 2027',
    doorEyebrow: 'Baba Baidyanath Dham • Deoghar',
    openDoorBtn: 'Open Invitation',
    doorSubtitle: 'Shipra & Karan Kumar • Shubh Vivah',
    navInvitation: 'Invitation',
    navCountdown: 'Countdown',
    navFestivities: 'Festivities',
    navVenue: 'Venue',
    navRsvp: 'RSVP',
    replayDoors: 'Replay Doors',
    scrollCue: 'Scroll',
    heroBlessing: 'With the heavenly blessings of Lord Ganesha, Baba Baidyanath, Maa Parvati, and our elders, our families joyfully request the honour of your presence at the wedding celebrations of',
    brideName: 'Shipra',
    brideRole: 'Beloved Daughter of',
    brideParents: 'Shrimati Seema Malviya & Shri Rabindra Kumar Malviya',
    coupleJoiner: '&',
    groomName: 'Karan Kumar',
    groomRole: 'Beloved Son of',
    groomParents: 'Shrimati Pinky Singh & Shri Shambhu Singh',
    heroBannerDate: 'Monday, 19 April 2027',
    heroBannerJaimala: 'Jaimala at <span class="text-sindoor">8:30\u00a0PM</span><br /><span style="font-size:0.96rem;color:var(--ink-muted);font-style:italic;">JAP\u20111\u00a0Ground</span>',
    heroBannerVivah: 'Shubh Vivah from <span class="text-sindoor">9:00\u00a0PM</span>',
    heroBannerVenue: 'Mandap, Garden Lawns, Khukuri Niwas, JAP\u20111',
    cdEyebrow: '19 April 2027 • #KaShi',
    cdTitle: 'Counting Down to Forever',
    cdSubtitle: 'Jaimala at 8:30\u00a0PM (JAP\u20111\u00a0Ground) • Shubh Vivah starts from 9:00\u00a0PM (Mandap, Garden Lawns, Khukuri Niwas, JAP\u20111)',
    cdDaysLabel: 'Days',
    cdHoursLabel: 'Hours',
    cdMinsLabel: 'Minutes',
    cdSecsLabel: 'Seconds',
    statusVivahBadge: 'Live Celebration',
    statusVivahTitle: 'Shubh Vivah Has Begun',
    statusVivahSub: '19 April 2027 • 9:00\u00a0PM onwards • Mandap, Garden Lawns, Khukuri Niwas, JAP\u20111',
    statusMarriedTitle: 'Happily Married',
    statusMarriedSub: 'Shipra & Karan Kumar • Forever Begins • #KaShi',
    addGoogleCal: 'Add to Calendar',
    downloadIcs: 'Download .ICS',
    festEyebrow: 'Auspicious Celebrations',
    festTitle: 'Wedding Festivities',
    haldiBadge: 'Haldi Ceremony',
    mandapBadge: 'Mandap Pujan',
    mehendiBadge: 'Mehendi Ceremony',
    sangeetBadge: 'Sangeet Night',
    vivahBadge: 'Baraat, Jaimala & Wedding',
    date18: 'Sunday, 18 April 2027',
    date19: 'Monday, 19 April 2027',
    haldiTime: '10:30\u00a0AM',
    mandapTime: '3:00\u00a0PM',
    mehendiTime: '6:00\u00a0PM',
    sangeetTime: '8:30\u00a0PM onwards',
    venueLawns: 'Garden Lawns, Khukuri Niwas, JAP\u20111',
    haldiDress: 'Dress Code: Wear Yellow',
    mandapDress: 'Dress Code: Traditional Wear',
    mehendiDress: 'Dress Code: Wear Green',
    sangeetDress: 'Dress Code: Dark Attire',
    vivahBaraatLine: '<strong>Baraat:</strong> 7:00\u00a0PM',
    vivahJaimalaLine: '<strong>Jaimala:</strong> <span class="text-sindoor">8:30\u00a0PM</span><br /><span style="color:var(--ink-muted); font-style:italic; font-size:0.98rem;">at JAP\u20111\u00a0Ground</span>',
    vivahMainLine: '<strong>Shubh Vivah:</strong> <span class="text-sindoor">starts from 9:00\u00a0PM</span><br /><span style="color:var(--ink-muted); font-style:italic; font-size:0.96rem;">Mandap, Garden Lawns, Khukuri Niwas, JAP\u20111</span>',
    vivahDress: 'Dress Code: Traditional',
    venueEyebrow: 'Venue & Directions',
    venueTitle: 'Jharkhand Armed Police\u20111, Doranda',
    venueCity: 'Doranda, Ranchi, Jharkhand',
    venueJaimalaNote: '<strong>Jaimala (19 Apr, 8:30\u00a0PM):</strong> JAP\u20111\u00a0Ground',
    venueMandapNote: '<strong>Pre-Wedding Festivities &amp; Wedding Ceremonies (from 9:00\u00a0PM):</strong> Mandap in Garden Lawns, Khukuri Niwas, JAP\u20111',
    openMapsBtn: 'Open Google Maps',
    copyAddressBtn: 'Copy Address',
    rsvpEyebrow: 'RSVP & Warm Blessings',
    rsvpTitle: 'Kindly Respond',
    rsvpSubtitle: 'Kindly confirm your presence so we may welcome you with love.',
    labelName: 'Full Name *',
    placeholderName: 'Enter your full name',
    labelPhone: 'Phone Number (Optional)',
    placeholderPhone: '+91 98765 43210',
    labelSide: 'Which Side Are You Joining From?',
    sideBrideSub: "Bride's Side • Shipra",
    sideGroomSub: "Groom's Side • Karan",
    labelAttend: 'Will You Attend?',
    attendYes: 'Joyfully Accepts',
    attendNo: 'Regretfully Declines',
    labelEvents: 'Festivities Attending',
    chkHaldi: 'पीत विहान — Haldi (18 Apr, 10:30 AM)',
    chkMandap: 'मंडप पूजन — Mandap Pujan (18 Apr, 3:00 PM)',
    chkMehendi: 'हरित बेला — Mehendi (18 Apr, 6:00 PM)',
    chkSangeet: 'रात तरंग — Sangeet (18 Apr, 8:30 PM)',
    chkVivah: 'शुभ विवाह — Baraat, Jaimala & Wedding (19 Apr, 7:00 PM onwards)',
    labelMessage: 'Blessings / Message for the Couple (Optional)',
    placeholderMessage: 'Share your warm blessings for Shipra & Karan...',
    submitRsvpBtn: 'Confirm RSVP',
    savingRsvpBtn: 'Saving RSVP...',
    rsvpSavedNote: '✓ Your RSVP has been recorded in our wedding guestbook.',
    rsvpFailedNote: '⚠ Could not save online due to a connection issue. Please tap a WhatsApp button below to send directly.',
    rsvpFailedToast: 'Could not save online — please send via WhatsApp below.',
    waBtnAbhigyan: 'WhatsApp (Abhigyan)',
    waBtnPrashant: 'WhatsApp (Prashant)',
    hostDivider: 'RSVP Host Contacts',
    hostLabel: 'RSVP Host',
    host1Name: 'Abhigyan Anand',
    host2Name: 'Prashant Kumar Singh',
    callBtn: 'Call',
    copyNumBtn: 'Copy',
    waRsvpBtn: 'WhatsApp RSVP',
    footerBlessing: 'With Love & Blessings — Malviya & Singh Families',
    footerMeta: 'Shipra & Karan Kumar • 19 April 2027 • Ranchi',
    footerRoots: '॥ हर हर महादेव • बाबा बैद्यनाथ की जय ॥',
    playMusic: 'Play Music',
    muteMusic: 'Mute Music'
  },
  hi: {
    pageTitle: 'शिप्रा एवं करण कुमार (#KaShi) — शुभ विवाह निमंत्रण | 19 अप्रैल 2027',
    doorEyebrow: 'बाबा बैद्यनाथ धाम • देवघर',
    openDoorBtn: 'विवाह निमंत्रण खोलें',
    doorSubtitle: 'शिप्रा एवं करण कुमार • शुभ विवाह',
    navInvitation: 'निमंत्रण',
    navCountdown: 'शुभ मुहूर्त',
    navFestivities: 'कार्यक्रम',
    navVenue: 'विवाह स्थल',
    navRsvp: 'RSVP',
    replayDoors: 'द्वार पुनः देखें',
    scrollCue: 'आगे देखें',
    heroBlessing: 'भगवान श्री गणेश, बाबा बैद्यनाथ, माँ पार्वती एवं हमारे पूज्य बड़ों के पावन आशीर्वाद से, हमारे परिवारजन हर्षोल्लास के साथ आपको आमंत्रित करते हैं',
    brideName: 'आयुष्मती शिप्रा',
    brideRole: 'प्रिय सुपुत्री:',
    brideParents: 'श्रीमती सीमा मालवीय एवं श्री रवीन्द्र कुमार मालवीय',
    coupleJoiner: 'संग',
    groomName: 'चिरंजीवी करण कुमार',
    groomRole: 'प्रिय सुपुत्र:',
    groomParents: 'श्रीमती पिंकी सिंह एवं श्री शम्भू सिंह',
    heroBannerDate: 'सोमवार, 19\u00a0अप्रैल\u00a02027',
    heroBannerJaimala: 'जयमाला <span class="text-sindoor">रात्रि 8:30\u00a0बजे</span><br /><span style="font-size:0.95rem;color:var(--ink-muted);">JAP\u20111\u00a0ग्राउंड</span>',
    heroBannerVivah: 'शुभ विवाह <span class="text-sindoor">रात्रि 9:00\u00a0बजे से</span>',
    heroBannerVenue: 'मंडप, गार्डन लॉन्स, खुखरी निवास, JAP\u20111',
    cdEyebrow: '19 अप्रैल 2027 • #KaShi',
    cdTitle: 'शुभ मुहूर्त की प्रतीक्षा',
    cdSubtitle: 'जयमाला: रात्रि 8:30\u00a0बजे (JAP\u20111\u00a0ग्राउंड) • शुभ विवाह: रात्रि 9:00\u00a0बजे से (मंडप, गार्डन लॉन्स, खुखरी निवास, JAP\u20111)',
    cdDaysLabel: 'दिन',
    cdHoursLabel: 'घंटे',
    cdMinsLabel: 'मिनट',
    cdSecsLabel: 'सेकंड',
    statusVivahBadge: 'पावन मंगल बेला',
    statusVivahTitle: 'शुभ विवाह प्रारंभ हो चुका है',
    statusVivahSub: 'शिप्रा एवं करण कुमार के पावन फेरे एवं मांगलिक संस्कार',
    statusMarriedTitle: 'परिणय सूत्र में बंधे',
    statusMarriedSub: 'शिप्रा एवं करण कुमार (#KaShi) — सुखद दांपत्य जीवन की अनंत मंगलकामनाएँ',
    addGoogleCal: 'Google Calendar में जोड़ें',
    downloadIcs: '.ICS डाउनलोड करें',
    festEyebrow: '18 एवं 19 अप्रैल 2027',
    festTitle: 'मांगलिक कार्यक्रम',
    haldiBadge: 'हल्दी समारोह',
    mandapBadge: 'मांगलिक अनुष्ठान',
    mehendiBadge: 'मेहंदी समारोह',
    sangeetBadge: 'संगीत संध्या',
    vivahBadge: 'पावन परिणयोत्सव',
    date18: 'रविवार, 18 अप्रैल 2027',
    date19: 'सोमवार, 19 अप्रैल 2027',
    haldiTime: 'प्रातः 10:30\u00a0बजे',
    mandapTime: 'दोपहर 3:00\u00a0बजे',
    mehendiTime: 'सायं 6:00\u00a0बजे',
    sangeetTime: 'रात्रि 8:30\u00a0बजे से',
    venueLawns: 'गार्डन लॉन्स, खुखरी निवास, JAP\u20111',
    haldiDress: 'वेशभूषा: पीला परिधान',
    mandapDress: 'वेशभूषा: पारंपरिक परिधान',
    mehendiDress: 'वेशभूषा: हरा परिधान',
    sangeetDress: 'वेशभूषा: गहरे रंग का परिधान',
    vivahBaraatLine: '<strong>बारात:</strong> सायं 7:00\u00a0बजे',
    vivahJaimalaLine: '<strong>जयमाला:</strong> <span class="text-sindoor">रात्रि 8:30\u00a0बजे</span><br /><span style="color:var(--ink-muted); font-size:0.95rem;">JAP\u20111\u00a0ग्राउंड में</span>',
    vivahMainLine: '<strong>शुभ विवाह:</strong> <span class="text-sindoor">रात्रि 9:00\u00a0बजे से</span><br /><span style="color:var(--ink-muted); font-size:0.95rem;">मंडप, गार्डन लॉन्स, खुखरी निवास, JAP\u20111</span>',
    vivahDress: 'वेशभूषा: पारंपरिक परिधान',
    venueEyebrow: 'विवाह स्थल एवं मार्गदर्शिका',
    venueTitle: 'झारखंड सशस्त्र पुलिस\u20111, डोरंडा',
    venueCity: 'डोरंडा, रांची, झारखंड',
    venueJaimalaNote: '<strong>जयमाला (19 अप्रैल, रात्रि 8:30\u00a0बजे):</strong> JAP\u20111\u00a0ग्राउंड',
    venueMandapNote: '<strong>मांगलिक कार्यक्रम एवं विवाह मंडप (रात्रि 9:00\u00a0बजे से):</strong> गार्डन लॉन्स, खुखरी निवास, JAP\u20111',
    openMapsBtn: 'Google Maps खोलें',
    copyAddressBtn: 'पता कॉपी करें',
    rsvpEyebrow: 'स्वागताकांक्षी एवं RSVP',
    rsvpTitle: 'कृपया उपस्थिति की पुष्टि करें',
    rsvpSubtitle: 'आपकी स्नेहमयी उपस्थिति हमारे इस शुभ अवसर की शोभा बढ़ाएगी।',
    labelName: 'पूरा नाम *',
    placeholderName: 'अपना पूरा नाम लिखें',
    labelPhone: 'मोबाइल नंबर (वैकल्पिक)',
    placeholderPhone: '+91 98765 43210',
    labelSide: 'आप किस पक्ष से पधार रहे हैं?',
    sideBrideSub: 'वधू पक्ष • शिप्रा',
    sideGroomSub: 'वर पक्ष • करण',
    labelAttend: 'क्या आप पधार रहे हैं?',
    attendYes: 'हाँ, सपरिवार पधारेंगे',
    attendNo: 'क्षमा करें, उपस्थित नहीं हो सकेंगे',
    labelEvents: 'आप किन कार्यक्रमों में सम्मिलित होंगे?',
    chkHaldi: 'पीत विहान — हल्दी समारोह (18 अप्रैल, प्रातः 10:30 बजे)',
    chkMandap: 'मंडप पूजन (18 अप्रैल, दोपहर 3:00 बजे)',
    chkMehendi: 'हरित बेला — मेहंदी समारोह (18 अप्रैल, सायं 6:00 बजे)',
    chkSangeet: 'रात तरंग — संगीत संध्या (18 अप्रैल, रात्रि 8:30 बजे)',
    chkVivah: 'बारात, जयमाला एवं शुभ विवाह (19 अप्रैल, सायं 7:00 बजे से)',
    labelMessage: 'वर-वधू के लिए शुभकामना संदेश (वैकल्पिक)',
    placeholderMessage: 'शिप्रा एवं करण कुमार के लिए अपने स्नेहपूर्ण आशीर्वाद लिखें...',
    submitRsvpBtn: 'उपस्थिति की पुष्टि करें',
    savingRsvpBtn: 'सहेजा जा रहा है...',
    rsvpSavedNote: '✓ आपकी उपस्थिति हमारे विवाह रिकॉर्ड में दर्ज कर ली गई है।',
    rsvpFailedNote: '⚠ इंटरनेट समस्या के कारण ऑनलाइन सहेजा नहीं जा सका। कृपया नीचे दिए गए WhatsApp बटन से सीधे भेजें।',
    rsvpFailedToast: 'ऑनलाइन सहेजा नहीं जा सका — कृपया WhatsApp से भेजें।',
    waBtnAbhigyan: 'WhatsApp (अभिज्ञान)',
    waBtnPrashant: 'WhatsApp (प्रशांत)',
    hostDivider: 'दर्शनाभिलाषी / संपर्क सूत्र',
    hostLabel: 'स्वागताकांक्षी',
    host1Name: 'अभिज्ञान आनंद',
    host2Name: 'प्रशांत कुमार सिंह',
    callBtn: 'कॉल करें',
    copyNumBtn: 'कॉपी',
    waRsvpBtn: 'WhatsApp RSVP',
    footerBlessing: 'स्नेह एवं मंगलकामनाओं सहित — मालवीय एवं सिंह परिवार',
    footerMeta: 'शिप्रा एवं करण कुमार • 19 अप्रैल 2027 • रांची',
    footerRoots: '॥ हर हर महादेव • बाबा बैद्यनाथ की जय ॥',
    playMusic: 'संगीत चलाएँ',
    muteMusic: 'संगीत बंद करें'
  }
};

/* ---------- Drifting Festive Marigold Petals & Gold Dust Motes ---------- */
(function initPetals() {
  const canvas = document.getElementById('petalCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const petals = [];
  const count = Math.min(20, Math.max(10, Math.floor(window.innerWidth / 70)));
  const colors = ['rgba(229,146,30,0.48)', 'rgba(244,186,48,0.42)', 'rgba(158,27,36,0.34)', 'rgba(196,139,34,0.36)'];
  for (let i = 0; i < count; i++) {
    petals.push({
      x: Math.random() * w,
      y: Math.random() * h,
      rx: Math.random() * 4.2 + 2.4,
      ry: Math.random() * 2.2 + 1.3,
      vx: (Math.random() - 0.5) * 0.35,
      vy: Math.random() * 0.48 + 0.25,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2,
      color: colors[i % colors.length]
    });
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.sway += 0.015;
      p.x += p.vx + Math.sin(p.sway) * 0.32;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > h + 16) { p.y = -14; p.x = Math.random() * w; }
      if (p.x < -16) p.x = w + 14;
      if (p.x > w + 16) p.x = -14;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ---------- Bilingual Switcher ---------- */
function setLanguage(lang) {
  currentLang = lang === 'hi' ? 'hi' : 'en';
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.getElementById('hindiInviteLine')?.classList.toggle('is-hidden', currentLang !== 'hi');

  const nameInput = document.getElementById('guestName');
  const phoneInput = document.getElementById('guestPhone');
  const msgInput = document.getElementById('guestMessage');
  if (nameInput) nameInput.placeholder = dict.placeholderName;
  if (phoneInput) phoneInput.placeholder = dict.placeholderPhone;
  if (msgInput) msgInput.placeholder = dict.placeholderMessage;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === currentLang);
  });

  updateMusicUI(isMusicPlaying);
}

let langSwitchTimer = null;
document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const targetLang = btn.getAttribute('data-lang-btn');
    if (targetLang === currentLang) return;
    document.documentElement.classList.add('lang-switching');
    if (langSwitchTimer) clearTimeout(langSwitchTimer);
    langSwitchTimer = setTimeout(() => {
      setLanguage(targetLang);
      requestAnimationFrame(() => document.documentElement.classList.remove('lang-switching'));
    }, 100);
  });
});

/* ---------- Toast & Clipboard ---------- */
let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
}

function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  try {
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    document.execCommand('copy');
    document.body.removeChild(t);
    showToast(successMsg);
  } catch {
    showToast(currentLang === 'hi' ? 'कॉपी करने में समस्या आई।' : 'Unable to copy.');
  }
}

/* ---------- Scroll Progress & Desktop Hero Parallax ---------- */
const progressBar = document.getElementById('progressBar');
const heroTempleBg = document.getElementById('heroTempleBg');
let scrollTick = false;

window.addEventListener('scroll', () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (heroTempleBg && window.innerWidth > 760 && scrollTop < window.innerHeight * 1.2) {
      heroTempleBg.style.setProperty('--parallax-y', `${Math.round(scrollTop * 0.08)}px`);
    }
    scrollTick = false;
  });
}, { passive: true });

/* ---------- Background Music ---------- */
const bgMusicAudio = document.getElementById('bgMusicAudio');
const shehnaiBtn = document.getElementById('shehnaiBtn');
const shehnaiBtnLabel = document.getElementById('shehnaiBtnLabel');
const eqBars = document.getElementById('eqBars');
let isMusicPlaying = false;

function updateMusicUI(playing) {
  isMusicPlaying = playing;
  const dict = i18n[currentLang];
  if (shehnaiBtnLabel) shehnaiBtnLabel.textContent = playing ? dict.muteMusic : dict.playMusic;
  if (eqBars) eqBars.classList.toggle('is-playing', playing);
}

function playWeddingMusic() {
  if (!bgMusicAudio) return;
  bgMusicAudio.play().then(() => updateMusicUI(true)).catch(() => updateMusicUI(false));
}

function pauseWeddingMusic() {
  if (!bgMusicAudio) return;
  bgMusicAudio.pause();
  updateMusicUI(false);
}

shehnaiBtn?.addEventListener('click', () => {
  if (isMusicPlaying) {
    pauseWeddingMusic();
    showToast(currentLang === 'hi' ? 'संगीत बंद किया गया' : 'Music muted');
  } else {
    playWeddingMusic();
    showToast(currentLang === 'hi' ? 'मांगलिक संगीत प्रारंभ' : 'Playing wedding music');
  }
});

/* ---------- 3D Carved Marble Doors & Mobile Drawer ---------- */
const doorOverlay = document.getElementById('doorOverlay');
const doorStage = document.getElementById('doorStage');
const openDoorsBtn = document.getElementById('openDoorsBtn');
let doorsOpened = false;

function openMarbleDoors() {
  if (doorsOpened) return;
  doorsOpened = true;
  document.body.classList.remove('gate-open');
  doorStage?.classList.add('doors-open');
  playWeddingMusic();
  setTimeout(() => doorOverlay?.classList.add('is-hidden'), 1100);
}

function replayMarbleDoors() {
  doorsOpened = false;
  document.body.classList.add('gate-open');
  doorOverlay?.classList.remove('is-hidden');
  doorStage?.classList.remove('doors-open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

doorStage?.addEventListener('click', openMarbleDoors);
openDoorsBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  openMarbleDoors();
});

['replayDoorsNavBtn', 'replayDoorsMobileBtn', 'replayDoorsFooterBtn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', replayMarbleDoors);
});

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileMenu.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Live 3-Stage Countdown (IST) ---------- */
const vivahStartTime = new Date('2027-04-19T21:00:00+05:30').getTime();
const happilyMarriedTime = new Date('2027-04-20T03:00:00+05:30').getTime();
const countdownGridEl = document.getElementById('countdownGrid');
const statusVivahBegunEl = document.getElementById('statusVivahBegun');
const statusHappilyMarriedEl = document.getElementById('statusHappilyMarried');

function updateCountdown() {
  const now = Date.now();
  if (now < vivahStartTime) {
    countdownGridEl?.classList.remove('is-hidden');
    statusVivahBegunEl?.classList.add('is-hidden');
    statusHappilyMarriedEl?.classList.add('is-hidden');

    const diff = vivahStartTime - now;
    document.getElementById('cdDays').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  } else if (now < happilyMarriedTime) {
    countdownGridEl?.classList.add('is-hidden');
    statusVivahBegunEl?.classList.remove('is-hidden');
    statusHappilyMarriedEl?.classList.add('is-hidden');
  } else {
    countdownGridEl?.classList.add('is-hidden');
    statusVivahBegunEl?.classList.add('is-hidden');
    statusHappilyMarriedEl?.classList.remove('is-hidden');
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Google Calendar & .ICS Export ---------- */
const calTitle = encodeURIComponent('Shipra & Karan Kumar (#KaShi) — Shubh Vivah');
const calDates = '20270419T150000Z/20270419T203000Z';
const calLoc = encodeURIComponent('Jharkhand Armed Police - 1, Doranda, Ranchi, Jharkhand');
const calDesc = encodeURIComponent(
  'Shubh Vivah of Shipra & Karan Kumar (#KaShi). Baraat at 7:00 PM, Jaimala at 8:30 PM at JAP-1 Ground, and Shubh Vivah starts from 9:00 PM at the Mandap in Garden Lawns, Khukuri Niwas, JAP-1, Doranda, Ranchi. Dress Code: Traditional. RSVP: Abhigyan Anand (+91 77399 28140) & Prashant Kumar Singh (+91 62006 64537).'
);
const googleCalBtn = document.getElementById('googleCalBtn');
if (googleCalBtn) {
  googleCalBtn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&dates=${calDates}&location=${calLoc}&details=${calDesc}`;
}

document.getElementById('downloadIcsBtn')?.addEventListener('click', () => {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KaShi Wedding//Deoghar Festive Marble Edition//EN',
    'BEGIN:VEVENT',
    'UID:kashi-wedding-20270419@invitation',
    'DTSTAMP:20261227T000000Z',
    'DTSTART:20270419T150000Z',
    'DTEND:20270419T203000Z',
    'SUMMARY:Shipra & Karan Kumar (#KaShi) - Jaimala & Shubh Vivah',
    'LOCATION:Jharkhand Armed Police - 1, Doranda, Ranchi, Jharkhand',
    'DESCRIPTION:Baraat at 7:00 PM, Jaimala at 8:30 PM at JAP-1 Ground, and Shubh Vivah starts from 9:00 PM at the Mandap in Garden Lawns, Khukuri Niwas, JAP-1. Dress Code: Traditional. RSVP: Abhigyan Anand (+91 77399 28140) & Prashant Kumar Singh (+91 62006 64537).',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Shipra_Karan_KaShi_Wedding.ics';
  link.click();
  URL.revokeObjectURL(url);
  showToast(currentLang === 'hi' ? 'कैलेंडर रिमाइंडर (.ics) डाउनलोड हो गया!' : 'Wedding reminder (.ics) downloaded!');
});

/* ---------- Side Selector, Copy Helpers & Live Google Sheets RSVP ---------- */
const sideCardLadkiwale = document.getElementById('sideCardLadkiwale');
const sideCardLadkewale = document.getElementById('sideCardLadkewale');
document.querySelectorAll('input[name="guestSide"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    const isBride = radio.value === 'लड़कीवाले';
    sideCardLadkiwale?.classList.toggle('is-selected', isBride);
    sideCardLadkewale?.classList.toggle('is-selected', !isBride);
  });
});

document.getElementById('copyAddressBtn')?.addEventListener('click', () => {
  copyTextToClipboard(
    'Jharkhand Armed Police - 1, Doranda, Ranchi, Jharkhand',
    currentLang === 'hi' ? 'विवाह स्थल का पता कॉपी हो गया!' : 'Venue address copied!'
  );
});

document.querySelectorAll('.copy-num-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const num = btn.getAttribute('data-copy');
    copyTextToClipboard(num, currentLang === 'hi' ? `${num} कॉपी किया गया` : `Copied ${num}`);
  });
});

const rsvpForm = document.getElementById('rsvpForm');
const rsvpSubmitBtn = document.getElementById('rsvpSubmitBtn');
const rsvpConfirmPanel = document.getElementById('rsvpConfirmPanel');
const rsvpConfirmTitle = document.getElementById('rsvpConfirmTitle');
const rsvpConfirmSummary = document.getElementById('rsvpConfirmSummary');
const rsvpSavedNote = document.getElementById('rsvpSavedNote');
const eventsSection = document.getElementById('eventsSection');
const waForwardAbhigyan = document.getElementById('waForwardAbhigyan');
const waForwardPrashant = document.getElementById('waForwardPrashant');

const escapeForSheet = (val) => (val && /^[=+\-@]/.test(val) ? `'${val}` : val);

if (rsvpForm) {
  rsvpForm.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      eventsSection?.classList.toggle('is-hidden', radio.value !== 'Joyfully Accepts');
    });
  });

  rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    if (!name) return;

    const phone = (document.getElementById('guestPhone')?.value || '').trim();
    const side = rsvpForm.querySelector('input[name="guestSide"]:checked')?.value || 'लड़कीवाले';
    const attending = rsvpForm.querySelector('input[name="attendance"]:checked')?.value || 'Joyfully Accepts';
    const selectedEvents = attending === 'Joyfully Accepts'
      ? Array.from(rsvpForm.querySelectorAll('input[name="events"]:checked')).map((cb) => cb.value)
      : [];
    const message = document.getElementById('guestMessage').value.trim();

    const dict = i18n[currentLang];
    const submitLabel = rsvpSubmitBtn?.querySelector('span');
    if (rsvpSubmitBtn) rsvpSubmitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = dict.savingRsvpBtn;

    const payload = {
      name: escapeForSheet(name),
      phone: escapeForSheet(phone),
      side,
      attending,
      events: selectedEvents.join(', '),
      message: escapeForSheet(message),
      language: currentLang
    };

    let syncFailed = false;
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      syncFailed = true;
      console.error('RSVP sheet sync error:', err);
    } finally {
      if (rsvpSubmitBtn) rsvpSubmitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = dict.submitRsvpBtn;
    }

    if (rsvpSavedNote) {
      const noteKey = syncFailed ? 'rsvpFailedNote' : 'rsvpSavedNote';
      rsvpSavedNote.setAttribute('data-i18n', noteKey);
      rsvpSavedNote.textContent = dict[noteKey];
      rsvpSavedNote.classList.toggle('is-error', syncFailed);
    }

    const attendDisplay = currentLang === 'hi'
      ? (attending === 'Joyfully Accepts' ? 'हाँ, सपरिवार पधारेंगे' : 'क्षमा करें, उपस्थित नहीं हो सकेंगे')
      : attending;

    rsvpConfirmTitle.textContent = currentLang === 'hi' ? `धन्यवाद, ${name} जी!` : `Thank You, ${name}!`;
    rsvpConfirmSummary.textContent = currentLang === 'hi'
      ? `${name} (${side}) — ${attendDisplay}${selectedEvents.length ? ' • ' + selectedEvents.join(', ') : ''}`
      : `${name} (${side}) — ${attendDisplay}${selectedEvents.length ? ' for ' + selectedEvents.join(', ') : ''}.`;

    const waEventsText = attending === 'Joyfully Accepts'
      ? (selectedEvents.join(', ') || 'None selected')
      : 'None (Declined)';
    const waText = encodeURIComponent(
      `Namaste! RSVP for Shipra & Karan Kumar's Wedding (#KaShi):\nName: ${name}${phone ? '\nPhone: ' + phone : ''}\nSide: ${side}\nStatus: ${attending}\nFestivities: ${waEventsText}${message ? '\nBlessings: ' + message : ''}`
    );
    waForwardAbhigyan.href = `https://wa.me/917739928140?text=${waText}`;
    waForwardPrashant.href = `https://wa.me/916200664537?text=${waText}`;

    rsvpConfirmPanel.classList.remove('is-hidden');
    rsvpConfirmPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showToast(
      syncFailed
        ? dict.rsvpFailedToast
        : (currentLang === 'hi' ? `${name} जी, आपकी उपस्थिति दर्ज हो गई!` : `RSVP recorded for ${name}!`)
    );
  });
}

/* ---------- Scroll Reveal Observer ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

setLanguage('en');
