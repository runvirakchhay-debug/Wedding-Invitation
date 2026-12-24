// Edit this object to personalize the invitation and its language.
const CONFIG = {
  language: "en",
  couple: {
    first: "PHAT NARIN",
    second: "PRING CHROUEB",
    khmer: "ផាត ណារិន & ព្រីង ច្រឺប",
    sealInitials: "R · C",
    quote: "“Two souls, one heart, and a lifetime of becoming.”",
    quoteKm: "« ព្រលឹងពីរ បេះដូងមួយ និងដំណើរជីវិតរួមគ្នាអស់មួយជីវិត។ »"
  },
  date: {
    iso: "2027-10-24T16:00:00+07:00",
    display: "Sunday, 24 October 2027",
    displayKm: "ថ្ងៃអាទិត្យ ទី ២៤ ខែតុលា ឆ្នាំ ២០២៧",
    time: "CEREMONY AT FOUR O’CLOCK IN THE AFTERNOON",
    timeKm: "ពិធីចាប់ផ្តើមនៅម៉ោង ៤:០០ រសៀល",
    cover: "SUNDAY · 24 OCTOBER 2027 · PHNOM PENH",
    coverKm: "ថ្ងៃអាទិត្យ · ២៤ តុលា ២០២៧ · ភ្នំពេញ"
  },
  venue: {
    name: "The Garden Pavilion",
    nameKm: "សាលាសួនច្បារ (The Garden Pavilion)",
    address: "Near Borey Premier Angkor Phnom Penh, Close to Sangkat Khmuonh, Phnom Penh",
    addressKm: "ជិតបុរី Premier Angkor ភ្នំពេញ ជិតសង្កាត់ឃ្មួញ រាជធានីភ្នំពេញ",
    mapUrl: "https://maps.app.goo.gl/8SNyQ5sBAnjsmXsF8?g_st=ic"
  },
  families: {
    first: "Mr.Phat Naren & Mrs.Pring Chroeub · Parents of the Groom",
    firstKm: "លោក ផាត ណារិន និង លោកស្រី ព្រីង ច្រឺប · មាតាបិតាកូនកំលោះ",
    second: "Mr. & Mrs. · Parents of the Bride",
    secondKm: "លោក និង លោកស្រី · មាតាបិតាកូនក្រមុំ"
  },
  photos: {
    hero: "hero.jpg",
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  guestDefault: "Guest",
  musicUrl: "",
  schedule: [
    { time: "3:30 PM", timeKm: "៣:៣០ រសៀល", title: "Procession", titleKm: "ពិធីដង្ហែ", detail: "A traditional Khmer wedding entrance", detailKm: "ការដង្ហែតាមប្រពៃណីអាពាហ៍ពិពាហ៍ខ្មែរ" },
    { time: "4:00 PM", timeKm: "៤:០០ រសៀល", title: "Vows & Contract Signing", titleKm: "ពាក្យសន្យា និងចុះកិច្ចសន្យា", detail: "The couple's promise before family", detailKm: "ពាក្យសន្យារបស់គូស្វាមីភរិយាចំពោះមុខក្រុមគ្រួសារ" },
    { time: "4:45 PM", timeKm: "៤:៤៥ រសៀល", title: "Blessing Ceremony", titleKm: "ពិធីប្រសិទ្ធពរ", detail: "A blessing for a joyful life together", detailKm: "ជូនពរឱ្យជីវិតរួមគ្នាពោរពេញដោយសុភមង្គល" },
    { time: "6:00 PM", timeKm: "៦:០០ ល្ងាច", title: "Reception", titleKm: "ពិធីជប់លៀង", detail: "Dinner, music, and celebration", detailKm: "អាហារពេលល្ងាច តន្ត្រី និងការអបអរសាទរ" }
  ],
  maxGuestCount: 5
};

const $ = (id) => document.getElementById(id);
const coupleNames = `${CONFIG.couple.first} & ${CONFIG.couple.second}`;
const dateObject = new Date(CONFIG.date.iso);
const guest = new URLSearchParams(window.location.search).get("to") || CONFIG.guestDefault;
const copy = {
  en: {
    languageLabel: "Choose invitation language",
    coverSection: "Wedding invitation cover",
    invitationSection: "Wedding invitation details",
    countdownLabel: "Countdown to the wedding",
    contractSection: "Ceremony program and venue",
    gallerySection: "Wedding photo gallery",
    rsvpSection: "RSVP",
    galleryPrevious: "Previous photo",
    galleryNext: "Next photo",
    envelopeOpened: "Invitation opened",
    openAria: "Open the wedding invitation",
    guestReserved: "Invitation reserved for {guest}",
    namePlaceholder: "e.g. Alex Morgan",
    guest: "guest",
    guests: "guests",
    coverEyebrow: "With the blessing of our families",
    invitation: "The Wedding Invitation",
    open: "Open Invitation",
    hint: "Tap the golden seal to open",
    inviteMark: "A celebration of love",
    musicOn: "Music on",
    musicOff: "Music off",
    audioUnsupported: "Audio is not supported in this browser.",
    musicError: "Please check your music link and try again.",
    heroEyebrow: "Together with our families",
    programKicker: "A keepsake decree",
    programTitle: "Ceremony Contract",
    contractKicker: "Official wedding program",
    contractCopy: "With grateful hearts, we invite you to witness the beginning of our shared journey.",
    copyAddress: "Copy address",
    openMap: "Open map",
    galleryKicker: "Moments we cherish",
    galleryTitle: "Our Story",
    galleryAlt: "Wedding celebration photograph",
    rsvpKicker: "Kindly reply",
    rsvpTitle: "RSVP",
    rsvpIntro: "Your presence would make our celebration complete.",
    name: "Your name",
    email: "Your email",
    emailPlaceholder: "e.g. guest@example.com",
    attendance: "Will you join us?",
    yes: "Joyfully accepts",
    no: "Regretfully declines",
    guestCount: "Number of guests",
    note: "A wish / note for the couple (optional)",
    submit: "Send your reply",
    sending: "Sending...",
    replySent: "Reply sent",
    replySaved: "Reply saved",
    success: "Thank you, {name}. Your reply and wish have been sent!",
    declineSuccess: "Thank you for letting us know, {name}. Your message has been sent.",
    savedLocal: "Thank you, {name}. Your reply has been saved on this device. Set CONFIG.rsvpEmail to receive emails.",
    needsActivation: "Email service is not configured yet on the server. Please try again later.",
    needsServer: "Please open this page through a PHP web server (e.g. http://localhost/Wedding%20invitation/ using XAMPP), not directly as a file, so emails can be sent.",
    sendTimeout: "The server took too long to respond. Your reply is still in the form — please try again.",
    sendError: "Could not send your reply right now. Please try again.",
    tooFast: "Please take a moment before sending your message.",
    rateLimit: "Too many messages sent recently. Please try again in a few minutes.",
    footer: "With love, {names}",
    replay: "Replay envelope",
    copied: "Address copied",
    copyError: "Could not copy automatically. Please select the address above.",
    past: "Today is the day — we can’t wait to celebrate with you!",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds"
  },
  km: {
    languageLabel: "ជ្រើសរើសភាសាលិខិតអញ្ជើញ",
    coverSection: "ទំព័រមុខលិខិតអញ្ជើញមង្គលការ",
    invitationSection: "ព័ត៌មានលិខិតអញ្ជើញមង្គលការ",
    countdownLabel: "រាប់ថយក្រោយដល់ថ្ងៃមង្គលការ",
    contractSection: "កម្មវិធីពិធីមង្គលការ និងទីតាំង",
    gallerySection: "វិចិត្រសាលរូបថតមង្គលការ",
    rsvpSection: "ការឆ្លើយតបការអញ្ជើញ",
    galleryPrevious: "រូបថតមុន",
    galleryNext: "រូបថតបន្ទាប់",
    envelopeOpened: "បានបើកលិខិតអញ្ជើញ",
    openAria: "បើកលិខិតអញ្ជើញមង្គលការ",
    guestReserved: "លិខិតអញ្ជើញសម្រាប់ {guest}",
    namePlaceholder: "ឧ. សុខា",
    guest: "ភ្ញៀវ",
    guests: "ភ្ញៀវ",
    coverEyebrow: "ដោយមានពរជ័យពីក្រុមគ្រួសាររបស់យើង",
    invitation: "លិខិតអញ្ជើញពិធីមង្គលការ",
    open: "បើកលិខិតអញ្ជើញ",
    hint: "ចុចលើត្រាមាសដើម្បីបើក",
    inviteMark: "ពិធីអបអរសាទរសេចក្តីស្រឡាញ់",
    musicOn: "បើកតន្ត្រី",
    musicOff: "បិទតន្ត្រី",
    audioUnsupported: "កម្មវិធីរុករកនេះមិនគាំទ្រសំឡេងទេ។",
    musicError: "សូមពិនិត្យតំណភ្ជាប់តន្ត្រី ហើយព្យាយាមម្តងទៀត។",
    heroEyebrow: "រួមជាមួយក្រុមគ្រួសាររបស់យើង",
    programKicker: "លិខិតអនុស្សាវរីយ៍",
    programTitle: "កម្មវិធីពិធីមង្គលការ",
    contractKicker: "កម្មវិធីមង្គលការផ្លូវការ",
    contractCopy: "ដោយមានចិត្តរីករាយ យើងខ្ញុំសូមអញ្ជើញលោកអ្នកចូលរួមជាសាក្សីក្នុងថ្ងៃចាប់ផ្តើមជីវិតរួមគ្នារបស់យើង។",
    copyAddress: "ចម្លងអាសយដ្ឋាន",
    openMap: "បើកផែនទី",
    galleryKicker: "អនុស្សាវរីយ៍ដ៏មានតម្លៃ",
    galleryTitle: "ដំណើររឿងរបស់យើង",
    galleryAlt: "រូបថតពិធីមង្គលការ",
    rsvpKicker: "សូមមេត្តាឆ្លើយតប",
    rsvpTitle: "ការឆ្លើយតប",
    rsvpIntro: "វត្តមានរបស់លោកអ្នក នឹងធ្វើឱ្យពិធីអបអរសាទររបស់យើងកាន់តែពេញលេញ។",
    name: "ឈ្មោះរបស់លោកអ្នក",
    email: "អ៊ីមែលរបស់លោកអ្នក",
    emailPlaceholder: "ឧ. guest@example.com",
    attendance: "តើលោកអ្នកអាចចូលរួមបានទេ?",
    yes: "ចូលរួមដោយរីករាយ",
    no: "សូមអភ័យទោស មិនអាចចូលរួម",
    guestCount: "ចំនួនភ្ញៀវ",
    note: "សារជូនពរគូស្វាមីភរិយា (ជាជម្រើស)",
    submit: "ផ្ញើការឆ្លើយតប",
    sending: "កំពុងផ្ញើ...",
    replySent: "បានផ្ញើការឆ្លើយតប",
    replySaved: "បានរក្សាទុកការឆ្លើយតប",
    success: "សូមអរគុណ {name}។ ការឆ្លើយតប និងសារជូនពររបស់អ្នកត្រូវបានផ្ញើរួចរាល់!",
    declineSuccess: "សូមអរគុណដែលបានជូនដំណឹង {name}។ សាររបស់អ្នកត្រូវបានផ្ញើរួចរាល់។",
    savedLocal: "សូមអរគុណ {name}។ ការឆ្លើយតបត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។ សូមដាក់អ៊ីមែលក្នុង CONFIG.rsvpEmail ដើម្បីទទួលសារ។",
    needsActivation: "សេវាកម្មអ៊ីមែលមិនទាន់ត្រូវបានកំណត់នៅលើម៉ាស៊ីនមេទេ។ សូមព្យាយាមម្តងទៀតពេលក្រោយ។",
    needsServer: "សូមបើកទំព័រនេះតាមរយៈ PHP Web Server (ឧ. http://localhost/Wedding%20invitation/ ក្នុង XAMPP) មិនមែនបើកជាឯកសារផ្ទាល់ទេ ដើម្បីអាចផ្ញើអ៊ីមែលបាន។",
    sendTimeout: "ម៉ាស៊ីនមេឆ្លើយតបយឺតពេក។ សាររបស់អ្នកនៅរក្សាទុកក្នុងទម្រង់ — សូមព្យាយាមម្តងទៀត។",
    sendError: "មិនអាចផ្ញើការឆ្លើយតបបានទេឥឡូវនេះ។ សូមព្យាយាមម្តងទៀត។",
    tooFast: "សូមរង់ចាំបន្តិចមុនពេលផ្ញើសារ។",
    rateLimit: "បានផ្ញើសារច្រើនពេកក្នុងពេលថ្មីៗនេះ។ សូមព្យាយាមម្តងទៀតនៅប៉ុន្មាននាទីទៀត។",
    footer: "ដោយក្តីស្រឡាញ់ ពី {names}",
    replay: "បើកលិខិតម្តងទៀត",
    copied: "បានចម្លងអាសយដ្ឋាន",
    copyError: "មិនអាចចម្លងដោយស្វ័យប្រវត្តិទេ។ សូមជ្រើសរើសអាសយដ្ឋានខាងលើ។",
    past: "ថ្ងៃនេះហើយ! យើងរីករាយដែលបានអបអរសាទរជាមួយអ្នក។",
    days: "ថ្ងៃ", hours: "ម៉ោង", minutes: "នាទី", seconds: "វិនាទី"
  }
};
let currentLanguage = copy[CONFIG.language] ? CONFIG.language : "en";
let TEXT = copy[currentLanguage];
let musicActive = false;
let rsvpResponse = null;

function setText(id, value) { $(id).textContent = value; }
function formatNumber(value, minimumIntegerDigits = 1) {
  const formatted = new Intl.NumberFormat(currentLanguage === "km" ? "km-KH" : "en", {
    minimumIntegerDigits,
    useGrouping: false
  }).format(value);
  return currentLanguage === "km"
    ? formatted.replace(/\d/g, (digit) => "០១២៣៤៥៦៧៨៩"[Number(digit)])
    : formatted;
}
function initContent() {
  document.title = `${coupleNames} · ${TEXT.invitation}`;
  $("cover").setAttribute("aria-label", TEXT.coverSection);
  $("invitation").setAttribute("aria-label", TEXT.invitationSection);
  $("countdown").setAttribute("aria-label", TEXT.countdownLabel);
  document.querySelector(".contract").setAttribute("aria-label", TEXT.contractSection);
  document.querySelector(".gallery").setAttribute("aria-label", TEXT.gallerySection);
  document.querySelector(".rsvp").setAttribute("aria-label", TEXT.rsvpSection);
  $("galleryPrev").setAttribute("aria-label", TEXT.galleryPrevious);
  $("galleryNext").setAttribute("aria-label", TEXT.galleryNext);
  $("envelope").setAttribute("aria-label", opened ? TEXT.envelopeOpened : TEXT.openAria);
  document.querySelectorAll(".language-switch").forEach((group) => {
    group.setAttribute("aria-label", TEXT.languageLabel);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
  setText("coverEyebrow", TEXT.coverEyebrow);
  setText("coverNames", coupleNames);
  setText("coverKhmer", CONFIG.couple.khmer);
  setText("coverDate", currentLanguage === "km" ? CONFIG.date.coverKm : CONFIG.date.cover);
  setText("envelopeLabel", TEXT.open);
  setText("sealMark", CONFIG.couple.sealInitials);
  setText("coverHint", TEXT.hint);
  setText("inviteMark", TEXT.inviteMark);
  setText("musicLabel", musicActive ? TEXT.musicOn : TEXT.musicOff);
  setText("heroEyebrow", TEXT.heroEyebrow);
  setText("heroNames", coupleNames);
  setText("heroKhmer", CONFIG.couple.khmer);
  setText("quote", currentLanguage === "km" ? CONFIG.couple.quoteKm : CONFIG.couple.quote);
  setText("programKicker", TEXT.programKicker);
  setText("programTitle", TEXT.programTitle);
  setText("contractSeal", CONFIG.couple.sealInitials);
  setText("contractKicker", TEXT.contractKicker);
  setText("contractNames", coupleNames);
  setText("contractCopy", TEXT.contractCopy);
  $("familyOne").innerHTML = `<strong>${escapeHtml(currentLanguage === "km" ? CONFIG.families.firstKm : CONFIG.families.first)}</strong>`;
  $("familyTwo").innerHTML = `<strong>${escapeHtml(currentLanguage === "km" ? CONFIG.families.secondKm : CONFIG.families.second)}</strong>`;
  setText("detailDate", currentLanguage === "km" ? CONFIG.date.displayKm : CONFIG.date.display);
  setText("detailTime", currentLanguage === "km" ? CONFIG.date.timeKm : CONFIG.date.time);
  setText("venueName", currentLanguage === "km" ? CONFIG.venue.nameKm : CONFIG.venue.name);
  setText("venueAddress", currentLanguage === "km" ? CONFIG.venue.addressKm : CONFIG.venue.address);
  setText("copyAddress", TEXT.copyAddress);
  setText("mapLink", TEXT.openMap);
  setText("galleryKicker", TEXT.galleryKicker);
  setText("galleryTitle", TEXT.galleryTitle);
  setText("rsvpKicker", TEXT.rsvpKicker);
  setText("rsvpTitle", TEXT.rsvpTitle);
  setText("rsvpIntro", TEXT.rsvpIntro);
  setText("nameLabel", TEXT.name);
  setText("emailLabel", TEXT.email);
  $("rsvpEmail").placeholder = TEXT.emailPlaceholder;
  setText("attendanceLabel", TEXT.attendance);
  setText("attendYes", TEXT.yes);
  setText("attendNo", TEXT.no);
  setText("guestCountLabel", TEXT.guestCount);
  setText("noteLabel", TEXT.note);
  if (rsvpResponse) {
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
  }
  setText("submitLabel", getRsvpButtonLabel(rsvpResponse));
  if (!$("rsvpFormLoadedAt").value) {
    $("rsvpFormLoadedAt").value = String(Math.floor(Date.now() / 1000));
  }
  setText("footerText", TEXT.footer.replace("{names}", coupleNames));
  setText("replayButton", TEXT.replay);
  setText("daysLabel", TEXT.days);
  setText("hoursLabel", TEXT.hours);
  setText("minutesLabel", TEXT.minutes);
  setText("secondsLabel", TEXT.seconds);
  $("heroImage").src = CONFIG.photos.hero;
  $("heroImage").alt = `${coupleNames} ${TEXT.galleryAlt}`;
  $("revealImage").src = CONFIG.photos.hero;
  $("revealImage").alt = `${coupleNames}`;
  $("mapLink").href = CONFIG.venue.mapUrl;
  $("rsvpName").placeholder = guest || TEXT.namePlaceholder;
  if (guest) {
    setText("guestPill", TEXT.guestReserved.replace("{guest}", guest));
    $("guestPill").classList.add("visible");
    $("rsvpName").value = guest;
  }
  $("guestCount").replaceChildren();
  for (let count = 1; count <= CONFIG.maxGuestCount; count++) {
    const option = document.createElement("option");
    option.value = String(count);
    const displayCount = formatNumber(count);
    option.textContent = `${displayCount} ${count === 1 ? TEXT.guest : TEXT.guests}`;
    $("guestCount").append(option);
  }
  $("timeline").innerHTML = CONFIG.schedule.map((item) =>
    `<li><span class="timeline-dot" aria-hidden="true"></span><span class="timeline-time">${escapeHtml(currentLanguage === "km" ? item.timeKm : item.time)}</span><span class="timeline-copy"><strong>${escapeHtml(currentLanguage === "km" ? item.titleKm : item.title)}</strong><span>${escapeHtml(currentLanguage === "km" ? item.detailKm : item.detail)}</span></span></li>`
  ).join("");
}
function setLanguage(language) {
  currentLanguage = copy[language] ? language : "en";
  TEXT = copy[currentLanguage];
  document.documentElement.lang = currentLanguage;
  initContent();
  updateCountdown();
  showGallery(galleryIndex);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function setupAmbient() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ambient = $("ambient");
  const romdoulFlower = `
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <g transform="translate(1.2 2)" fill="#e5aa3d">
            <path d="M24 3C18 7 11 17 15 26c2 4 5 6 9 8 4-2 7-4 9-8 4-9-3-19-9-23Z"/>
            <path d="M20 19C13 17 5 19 2 26c-3 7 3 13 11 15 7 1 13-3 16-9-4-4-7-8-9-13Z"/>
            <path d="M28 19c7-2 15 0 18 7 3 7-3 13-11 15-7 1-13-3-16-9 4-4 7-8 9-13Z"/>
          </g>
          <g stroke="#423a32" stroke-width="1.1" stroke-linejoin="round">
            <path d="M24 3C18 7 11 17 15 26c2 4 5 6 9 8 4-2 7-4 9-8 4-9-3-19-9-23Z" fill="#ffd47c"/>
            <path d="M20 19C13 17 5 19 2 26c-3 7 3 13 11 15 7 1 13-3 16-9-4-4-7-8-9-13Z" fill="#ffcf70"/>
            <path d="M28 19c7-2 15 0 18 7 3 7-3 13-11 15-7 1-13-3-16-9 4-4 7-8 9-13Z" fill="#ffd984"/>
          </g>
          <circle cx="24" cy="24" r="8.3" fill="#ffd47a" stroke="#423a32" stroke-width="1.2"/>
          <path d="M24 24v-8M23 25l-6 4M25 25l6 4" fill="none" stroke="#423a32" stroke-linecap="round" stroke-width="1.5"/>
        </svg>`;
  const isMobile = window.innerWidth < 600;
  const flowerCount = isMobile ? 9 : 12;
  for (let i = 0; i < flowerCount; i++) {
    const flower = document.createElement("span");
    flower.className = "romdoul";
    flower.setAttribute("aria-hidden", "true");
    flower.innerHTML = romdoulFlower;
    flower.style.setProperty("--left", `${Math.random() * 100}%`);
    flower.style.setProperty("--size", `${(isMobile ? 16 : 20) + Math.random() * (isMobile ? 12 : 16)}px`);
    flower.style.setProperty("--duration", `${14 + Math.random() * 14}s`);
    flower.style.setProperty("--delay", `${-Math.random() * 26}s`);
    ambient.append(flower);
  }
}
let opened = false;
function openInvitation() {
  if (opened) return;
  opened = true;
  $("envelope").classList.add("opened");
  $("envelope").setAttribute("aria-label", TEXT.envelopeOpened);
  window.setTimeout(() => {
    $("cover").classList.add("leaving");
    $("invitation").classList.add("visible");
    $("invitation").setAttribute("aria-hidden", "false");
    $("invitation").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 2100);
}
$("envelope").addEventListener("click", openInvitation);
$("envelope").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});
$("replayButton").addEventListener("click", () => {
  opened = false;
  $("cover").classList.remove("leaving");
  $("invitation").classList.remove("visible");
  $("invitation").setAttribute("aria-hidden", "true");
  $("envelope").classList.remove("opened");
  $("envelope").setAttribute("aria-label", TEXT.openAria);
  $("cover").scrollIntoView({ behavior: "smooth", block: "start" });
});

function updateCountdown() {
  const remaining = dateObject.getTime() - Date.now();
  if (remaining <= 0) {
    $("countdown").innerHTML = `<p class="rsvp-intro">${escapeHtml(TEXT.past)}</p>`;
    return;
  }
  const parts = [
    ["days", Math.floor(remaining / 86400000)],
    ["hours", Math.floor(remaining / 3600000) % 24],
    ["minutes", Math.floor(remaining / 60000) % 60],
    ["seconds", Math.floor(remaining / 1000) % 60]
  ];
  for (const [id, value] of parts) $(id).textContent = formatNumber(value, 2);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

let galleryIndex = 0;
function showGallery(index) {
  const photos = CONFIG.photos.gallery;
  if (!photos.length) return;
  galleryIndex = (index + photos.length) % photos.length;
  const image = $("galleryImage");
  image.style.opacity = "0";
  window.setTimeout(() => {
    image.src = photos[galleryIndex];
    image.alt = `${TEXT.galleryAlt} ${galleryIndex + 1}`;
    image.style.opacity = "1";
  }, 120);
  setText("galleryCount", `${formatNumber(galleryIndex + 1, 2)} / ${formatNumber(photos.length, 2)}`);
}
$("galleryPrev").addEventListener("click", () => showGallery(galleryIndex - 1));
$("galleryNext").addEventListener("click", () => showGallery(galleryIndex + 1));
showGallery(0);

let toastTimeout;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2400);
}
$("copyAddress").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentLanguage === "km" ? CONFIG.venue.addressKm : CONFIG.venue.address);
    showToast(TEXT.copied);
  } catch (error) {
    showToast(TEXT.copyError);
  }
});

function updateStatusElement(id, message, status) {
  const el = $(id);
  el.textContent = message;
  el.classList.remove("is-success", "is-error");
  if (status === "sent") el.classList.add("is-success");
  if (["error", "timeout", "needsServer", "needsActivation", "validation", "tooFast", "rateLimited"].includes(status)) {
    el.classList.add("is-error");
  }
}

function getRsvpStatusMessage(response) {
  if (response.status === "sending") return TEXT.sending;
  if (response.status === "sent") {
    const template = response.attendance === "yes" ? TEXT.success : TEXT.declineSuccess;
    return template.replace("{name}", response.name);
  }
  if (response.status === "needsActivation") return TEXT.needsActivation;
  if (response.status === "needsServer") return TEXT.needsServer;
  if (response.status === "timeout") return TEXT.sendTimeout;
  if (response.status === "tooFast") return TEXT.tooFast;
  if (response.status === "rateLimited") return TEXT.rateLimit;
  if (response.status === "error") {
    return response.detail || TEXT.sendError;
  }
  return TEXT.savedLocal.replace("{name}", response.name);
}
function getRsvpButtonLabel(response) {
  if (!response) return TEXT.submit;
  if (response.status === "sending") return TEXT.sending;
  if (response.status === "sent") return TEXT.replySent;
  return TEXT.submit;
}

let isSubmittingRsvp = false;
$("rsvpForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmittingRsvp) return;
  const form = event.currentTarget;
  const endpoint = form.getAttribute("action") || "send-note.php";
  const submitButton = form.querySelector("button[type=submit]");
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const attendance = String(formData.get("attendance") || "yes");
  const guestCount = String(formData.get("guestCount") || "1");
  const note = String(formData.get("note") || "").trim();
  const honeypot = String(formData.get("_gotcha") || formData.get("website") || "").trim();
  const loadedAt = Number(formData.get("form_loaded_at") || 0);

  if (!name || !email || !email.includes("@")) {
    rsvpResponse = { name, attendance, status: "error", detail: TEXT.sendError };
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
    return;
  }

  // Honeypot spam trap: silently appear successful without sending.
  if (honeypot) {
    rsvpResponse = { name, attendance, status: "sent" };
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
    submitButton.textContent = getRsvpButtonLabel(rsvpResponse);
    return;
  }

  // Minimum fill-time check (2 seconds).
  if (loadedAt > 0 && Math.floor(Date.now() / 1000) - loadedAt < 2) {
    rsvpResponse = { name, attendance, status: "tooFast" };
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
    return;
  }

  const isExternalEndpoint = /^https?:\/\//i.test(endpoint);
  if (!isExternalEndpoint && window.location.protocol === "file:") {
    rsvpResponse = { name, attendance, status: "needsServer" };
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
    submitButton.textContent = getRsvpButtonLabel(rsvpResponse);
    return;
  }

  isSubmittingRsvp = true;
  rsvpResponse = { name, attendance, status: "sending" };
  updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
  submitButton.textContent = getRsvpButtonLabel(rsvpResponse);
  submitButton.classList.add("is-sending");
  submitButton.disabled = true;

  const submitData = new FormData();
  if (isExternalEndpoint) {
    submitData.append("name", name);
    submitData.append("email", email);
    submitData.append("attendance", attendance === "yes" ? "Joyfully accepts" : "Regretfully declines");
    submitData.append("guests", attendance === "yes" ? guestCount : "0");
    submitData.append("note", note || "(No note written)");
    submitData.append("_subject", `Wedding Wish & RSVP from ${name}`);
    submitData.append("_gotcha", honeypot);
  } else {
    submitData.append("form_type", "rsvp");
    submitData.append("name", name);
    submitData.append("email", email);
    submitData.append("attendance", attendance);
    submitData.append("guestCount", guestCount);
    submitData.append("note", note);
    submitData.append("website", honeypot);
    submitData.append("form_loaded_at", String(formData.get("form_loaded_at") || ""));
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: submitData,
      signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && (result.ok === true || (isExternalEndpoint && !result.error && !result.errors))) {
      rsvpResponse = { name, attendance, status: "sent" };
      $("rsvpFormLoadedAt").value = String(Math.floor(Date.now() / 1000));
      try {
        localStorage.setItem("wedding-rsvp", JSON.stringify({
          name,
          email,
          attendance,
          guestCount,
          note,
          savedAt: new Date().toISOString()
        }));
      } catch (storageError) {
        // Ignore storage errors when disabled.
      }
      const nextParams = new URLSearchParams({ lang: currentLanguage });
      if (name) nextParams.set("name", name);
      window.location.href = `thank-you.html?${nextParams.toString()}`;
      return;
    } else if (result.code === "too_fast") {
      rsvpResponse = { name, attendance, status: "tooFast" };
    } else if (result.code === "rate_limited") {
      rsvpResponse = { name, attendance, status: "rateLimited" };
    } else {
      const apiError = Array.isArray(result.errors) && result.errors[0]?.message
        ? result.errors.map((item) => item.message).filter(Boolean).join(", ")
        : (result.error || "");
      console.error("Form submission error:", response.status, result);
      rsvpResponse = {
        name,
        attendance,
        status: "error",
        detail: apiError
          ? `${TEXT.sendError} (${apiError})`
          : `${TEXT.sendError} (HTTP ${response.status})`
      };
    }
  } catch (error) {
    console.error("Form submission failed:", error);
    if (error && error.name === "AbortError") {
      rsvpResponse = { name, attendance, status: "timeout" };
    } else {
      const errText = error && error.message ? ` (${error.message})` : "";
      rsvpResponse = { name, attendance, status: "error", detail: `${TEXT.sendError}${errText}` };
    }
  } finally {
    window.clearTimeout(timeoutId);
    isSubmittingRsvp = false;
    submitButton.disabled = false;
    submitButton.classList.remove("is-sending");
    updateStatusElement("formStatus", getRsvpStatusMessage(rsvpResponse), rsvpResponse.status);
    submitButton.textContent = getRsvpButtonLabel(rsvpResponse);
  }
});

let audioContext;
function chime() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    showToast(TEXT.audioUnsupported);
    return;
  }
  audioContext ||= new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  const now = audioContext.currentTime;
  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, now + index * .18);
    gain.gain.exponentialRampToValueAtTime(.06, now + index * .18 + .03);
    gain.gain.exponentialRampToValueAtTime(.0001, now + index * .18 + 1.1);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now + index * .18);
    oscillator.stop(now + index * .18 + 1.15);
  });
}
$("musicButton").addEventListener("click", () => {
  musicActive = !musicActive;
  if (musicActive && CONFIG.musicUrl) {
    const audio = new Audio(CONFIG.musicUrl);
    audio.loop = true;
    audio.play().catch(() => showToast(TEXT.musicError));
    $("musicButton")._audio = audio;
  } else if (musicActive) {
    chime();
  } else if ($("musicButton")._audio) {
    $("musicButton")._audio.pause();
  }
  $("musicButton").setAttribute("aria-pressed", String(musicActive));
  setText("musicLabel", musicActive ? TEXT.musicOn : TEXT.musicOff);
});

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
setLanguage(CONFIG.language);
setupAmbient();
