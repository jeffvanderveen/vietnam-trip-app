const days = [
  {
    day: 1,
    date: "Mon 11 May",
    base: "Ho Chi Minh City",
    title: "Arrival, cafes, Nguyen Hue, Landmark 81",
    vibe: "Hot, humid, easy first day",
    tags: ["easy", "food"],
    plan: [
      ["06:30", "Arrive SGN, transfer to Salute Saigon Hotel"],
      ["09:00", "Country House Cafe breakfast"],
      ["10:30", "Slow hotel reset or nearby wander"],
      ["11:25", "Oasis Cafe lunch and waterfall photos"],
      ["15:45", "Nguyen Hue, Cafe Apartments, Landmark 81 dinner"]
    ],
    must: ["Oasis Cafe waterfall", "Cafe Apartments balcony", "Landmark 81 skyline"],
    cuts: ["Cai To Chim Cafe", "Cafe Apartments if everyone is already settled"],
    food: ["Country House Cafe", "Oasis Cafe", "Landmark 81 dinner"]
  },
  {
    day: 2,
    date: "Tue 12 May",
    base: "Ho Chi Minh City",
    title: "Mekong Delta, Cu Chi, Pizza 4P's",
    vibe: "Long tour day",
    tags: ["must"],
    plan: [
      ["07:00", "Hotel breakfast"],
      ["07:30", "Tour pickup to Mekong Delta"],
      ["09:30", "Boat ride, coconut candy, village walk"],
      ["14:30", "Transfer to Cu Chi"],
      ["18:45", "Pizza 4P's Saigon dinner"]
    ],
    must: ["Palm-covered Mekong canals", "Rowboats in narrow waterways", "Cu Chi jungle tunnel entrance"],
    cuts: ["Tunnel crawl", "Shooting range", "Any post-dinner walking"],
    food: ["Included Mekong lunch", "Pizza 4P's Saigon"]
  },
  {
    day: 3,
    date: "Wed 13 May",
    base: "Ho Chi Minh City",
    title: "Cai To Chim, Pink Church, icons, spa",
    vibe: "City photo loop",
    tags: ["easy", "food"],
    plan: [
      ["08:30", "Hotel breakfast"],
      ["09:00", "Cai To Chim Cafe"],
      ["10:00", "Saigon Square Market"],
      ["11:15", "Tan Dinh Pink Church"],
      ["17:15", "Spa or nails, then dinner"]
    ],
    must: ["Tan Dinh Pink Church", "Cai To Chim interior", "Central Post Office symmetry"],
    cuts: ["Hop-on hop-off bus", "Extra icon stops", "Long dinner transfer"],
    food: ["Ola Hale", "Cuc Gach Quan", "Propaganda Bistro"]
  },
  {
    day: 4,
    date: "Thu 14 May",
    base: "Phu Quoc North",
    title: "Arrival, Grand World, free night shows",
    vibe: "Easy resort arrival",
    tags: ["easy", "must"],
    plan: [
      ["15:50", "Arrive Phu Quoc"],
      ["16:10", "Transfer to Wyndham Grand"],
      ["17:45", "Grand World explore and dinner"],
      ["21:00", "Lantern Ceremony"],
      ["21:30", "Charm of Venice show"]
    ],
    must: ["Grand World canals at blue hour", "Charm of Venice", "Lantern reflections"],
    cuts: ["22:45 laser show"],
    food: ["Canal-side restaurants", "Wyndham resort if tired"]
  },
  {
    day: 5,
    date: "Fri 15 May",
    base: "Phu Quoc North",
    title: "Vin Safari feeding day",
    vibe: "Animal day",
    tags: ["must"],
    plan: [
      ["07:30", "Wyndham breakfast"],
      ["09:20", "Zulu Dance outside gate"],
      ["10:00", "Animal Show"],
      ["10:30", "Main feeding block"],
      ["11:30", "Giraffe feeding and petting zoo"]
    ],
    must: ["Giraffe feeding", "Tiger feeding", "Flamingo lake"],
    cuts: ["Afternoon show", "Secondary feedings", "Grand World dinner"],
    food: ["Safari lunch", "Wyndham resort dinner"]
  },
  {
    day: 6,
    date: "Sat 16 May",
    base: "Phu Quoc North",
    title: "VinWonders show day and ONCE",
    vibe: "Big theme-park day",
    tags: ["must"],
    plan: [
      ["07:30", "Wyndham breakfast"],
      ["09:30", "Meet characters"],
      ["11:00", "Fish feeding show"],
      ["14:00", "Mermaid Show"],
      ["18:45", "ONCE show"]
    ],
    must: ["ONCE show fire and castle", "Mermaid show", "Aquarium tunnel"],
    cuts: ["Backup mermaid show", "Mini show time clashes", "Extra late wandering"],
    food: ["Dinner inside park before ONCE"]
  },
  {
    day: 7,
    date: "Sun 17 May",
    base: "Phu Quoc North",
    title: "Birthday resort day and photoshoot",
    vibe: "Relaxed celebration",
    tags: ["easy", "food"],
    plan: [
      ["08:30", "Breakfast"],
      ["09:45", "Urban Park"],
      ["13:00", "Pool and spa"],
      ["17:00", "Birthday photoshoot"],
      ["18:30", "Celebration dinner"]
    ],
    must: ["Birthday photos", "Resort pool", "Sunset portraits"],
    cuts: ["Urban Park if the pool wins", "Travel-heavy dinner"],
    food: ["Peak Cafe", "Resort beachfront", "OCSEN"]
  },
  {
    day: 8,
    date: "Mon 18 May",
    base: "South Phu Quoc",
    title: "Base change, Ho Quoc Pagoda, Sunset Town",
    vibe: "Sunset and balcony fireworks",
    tags: ["must"],
    plan: [
      ["08:30", "Final Wyndham breakfast"],
      ["10:30", "Transfer north to south"],
      ["15:00", "Ho Quoc Pagoda"],
      ["17:00", "Kiss Bridge sunset"],
      ["21:00", "Kiss of the Sea from balcony"]
    ],
    must: ["Kiss Bridge sunset", "Ho Quoc ocean view", "Balcony fireworks"],
    cuts: ["Pagoda", "Symphony live; watch both shows from balcony"],
    food: ["Sunset Town restaurants", "Light cafe dinner nearby"]
  },
  {
    day: 9,
    date: "Tue 19 May",
    base: "South Phu Quoc",
    title: "Island hopping, cable car, night market",
    vibe: "Water day and neon food night",
    tags: ["must", "food"],
    plan: [
      ["Morning", "Island tour and cable car"],
      ["16:00", "Hotel reset"],
      ["17:30", "Travel to Duong Dong"],
      ["18:10", "Night Market"],
      ["20:00", "Return"]
    ],
    must: ["Cable car aerial shot", "Turquoise beaches", "Night market neon food"],
    cuts: ["Night market if tired", "Shorten market to 45 minutes"],
    food: ["Grilled seafood", "BBQ skewers", "Fresh fruit dessert"]
  },
  {
    day: 10,
    date: "Wed 20 May",
    base: "Phu Quoc to Da Nang",
    title: "Cafe breakfast, beach, flight, Han River",
    vibe: "Travel day with a night river loop",
    tags: ["easy", "food"],
    plan: [
      ["08:30", "Runam or seaside cafe breakfast"],
      ["09:30", "Beach and relax"],
      ["16:30", "Flight to Da Nang"],
      ["19:40", "Love Bridge and Carp Dragon"],
      ["20:55", "Madame Lan dinner"]
    ],
    must: ["Love Bridge glow", "Dragon Bridge night shot", "Lantern-lit riverside dinner"],
    cuts: ["Walk between bridges; use Grab", "Full river loop"],
    food: ["Seaside cafe", "Madame Lan Restaurant"]
  },
  {
    day: 11,
    date: "Thu 21 May",
    base: "Da Nang",
    title: "Ba Na Hills and Golden Bridge",
    vibe: "Cool mountain showpiece",
    tags: ["must"],
    plan: [
      ["09:00", "Hotel breakfast"],
      ["10:15", "Drive to Ba Na Hills"],
      ["11:00", "Cable car ascent"],
      ["15:15", "Golden Bridge main slot"],
      ["18:00", "Cable car descent"]
    ],
    must: ["Golden Bridge", "Cable car above clouds", "French Village late afternoon"],
    cuts: ["Late wandering after Golden Bridge", "Extra zones", "Second visit"],
    food: ["Ba Na lunch", "Pizza 4P's recovery dinner"]
  },
  {
    day: 12,
    date: "Fri 22 May",
    base: "Hue day trip",
    title: "Heritage train, Imperial City, bun bo Hue",
    vibe: "One early-start exception",
    tags: ["must", "food"],
    plan: [
      ["06:40", "Quick hotel breakfast"],
      ["07:45", "Heritage train to Hue"],
      ["10:45", "Imperial City highlights"],
      ["12:30", "Bun Bo Hue Cam"],
      ["15:00", "Scenic return via Hai Van Pass"]
    ],
    must: ["Hai Van train views", "Imperial City symmetry", "Salt coffee"],
    cuts: ["Khai Dinh Tomb", "Thien Mu Pagoda", "Lagoon stop"],
    food: ["Bun Bo Hue Cam", "Ca Phe Muoi Origin", "Pizza 4P's"]
  },
  {
    day: 13,
    date: "Sat 23 May",
    base: "Da Nang",
    title: "Nia Coffee, Son Tra, Dragon Bridge fire",
    vibe: "Cafe, coast, night show",
    tags: ["must", "food"],
    plan: [
      ["09:00", "Hotel breakfast"],
      ["10:15", "Nia Coffee"],
      ["12:00", "Linh Ung Pagoda"],
      ["16:00", "Son Tra Marina sunset"],
      ["20:30", "Dragon Bridge fire show"]
    ],
    must: ["Son Tra Marina sunset", "Nia Coffee reflections", "Dragon Bridge fire"],
    cuts: ["Early Marina visit", "Viewpoint stops", "Helio Night Market"],
    food: ["Light lunch at Marina", "Helio Night Market dinner"]
  },
  {
    day: 14,
    date: "Sun 24 May",
    base: "Hoi An",
    title: "Coconut boats, lanterns, anniversary dinner",
    vibe: "Magic evening",
    tags: ["must", "food"],
    plan: [
      ["09:00", "Hotel breakfast"],
      ["10:30", "Transfer to Hoi An"],
      ["12:15", "Coconut boat experience"],
      ["18:00", "Lantern boat ride"],
      ["19:15", "Anniversary dinner"]
    ],
    must: ["Lantern boat reflections", "Yellow walls and bougainvillea", "Faifo rooftop"],
    cuts: ["Cafe stop", "Coconut boats", "Long evening walk"],
    food: ["Morning Glory", "Secret Garden", "Miss Ly Cafe"]
  },
  {
    day: 15,
    date: "Mon 25 May",
    base: "Hoi An to train",
    title: "Final Hoi An morning and overnight train",
    vibe: "Soft exit day",
    tags: ["easy", "food"],
    plan: [
      ["09:00", "Hotel breakfast"],
      ["10:15", "Faifo Coffee"],
      ["11:45", "Checkout"],
      ["15:30", "Transfer to Da Nang"],
      ["19:00", "Overnight train"]
    ],
    must: ["Faifo rooftop daytime shot", "Quiet Hoi An streets", "Riverside reflections"],
    cuts: ["Cafe", "Midday wandering", "Early dinner"],
    food: ["Riverside lunch", "Pizza 4P's before train", "Train snacks"]
  },
  {
    day: 16,
    date: "Tue 26 May",
    base: "Hanoi",
    title: "Arrival, 34 Tropical Cafe, Old Quarter",
    vibe: "Recover after train",
    tags: ["easy", "food"],
    plan: [
      ["06:00", "Arrive Hanoi train station"],
      ["07:00", "Drop bags and reset"],
      ["10:00", "34 Tropical Cafe"],
      ["15:45", "Old Quarter walk"],
      ["17:15", "Hoan Kiem Lake"]
    ],
    must: ["34 Tropical Cafe", "Old Quarter street scenes", "Hoan Kiem Lake reflections"],
    cuts: ["Deep Old Quarter walk", "Night walk"],
    food: ["Pho or bun lunch", "Easy nearby dinner"]
  },
  {
    day: 17,
    date: "Wed 27 May",
    base: "Ninh Binh from Hanoi",
    title: "Trang An, Hoa Lu, Mua Cave",
    vibe: "Premium scenic day",
    tags: ["must"],
    plan: [
      ["07:00", "Hotel breakfast"],
      ["07:30", "VIP limousine pickup"],
      ["10:15", "Hoa Lu Ancient Capital"],
      ["12:30", "Trang An boat ride"],
      ["14:45", "Mua Cave optional"]
    ],
    must: ["Trang An river and cliffs", "Cave framing shots", "Mua Cave viewpoint if done"],
    cuts: ["Mua Cave if hot or tired", "Optional Old Quarter walk after dinner"],
    food: ["Included lunch", "Easy dinner near hotel"]
  }
];

const packing = [
  "Passports, tickets, travel insurance",
  "Small day bag with wipes, snacks, water",
  "Sun hats, sunscreen, mosquito repellent",
  "Power bank and charging cables",
  "Light rain layer or compact umbrella",
  "Swim gear and dry bag",
  "Train night bag: clothes, wipes, toothbrushes"
];

const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#searchInput");
const todayButton = document.querySelector("#todayButton");
const dialog = document.querySelector("#detailDialog");
const closeDialog = document.querySelector("#closeDialog");
const dialogDate = document.querySelector("#dialogDate");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogBody = document.querySelector("#dialogBody");
let activeFilter = "all";

const photoKeywords = [
  ["sgn", "vietnam,ho-chi-minh-city,travel"],
  ["airport", "vietnam,airport,travel"],
  ["hotel", "vietnam,boutique-hotel"],
  ["breakfast", "vietnam,cafe,breakfast"],
  ["coffee", "vietnam,coffee,cafe"],
  ["cafe", "vietnam,cafe"],
  ["oasis", "vietnam,tropical,cafe"],
  ["nguyen hue", "ho-chi-minh-city,walking-street"],
  ["landmark", "ho-chi-minh-city,skyline"],
  ["mekong", "mekong-delta,vietnam,boat"],
  ["boat", "vietnam,boat,river"],
  ["cu chi", "vietnam,jungle,tunnel"],
  ["pink church", "tan-dinh-church,vietnam"],
  ["market", "vietnam,night-market,food"],
  ["grand world", "phu-quoc,grand-world,canal"],
  ["lantern", "vietnam,lanterns,night"],
  ["safari", "safari,giraffe"],
  ["giraffe", "giraffe,safari"],
  ["tiger", "tiger,safari"],
  ["vinwonders", "theme-park,castle,night"],
  ["mermaid", "aquarium,mermaid"],
  ["once", "theme-park,fireworks"],
  ["birthday", "beach,birthday,sunset"],
  ["pool", "resort,pool,tropical"],
  ["pagoda", "vietnam,pagoda,ocean"],
  ["kiss bridge", "phu-quoc,kiss-bridge,sunset"],
  ["sunset town", "phu-quoc,sunset-town"],
  ["island", "phu-quoc,island,beach"],
  ["cable car", "vietnam,cable-car,ocean"],
  ["duong dong", "phu-quoc,night-market"],
  ["beach", "phu-quoc,beach"],
  ["flight", "airplane-window,sunset"],
  ["love bridge", "danang,love-bridge"],
  ["dragon bridge", "danang,dragon-bridge"],
  ["ba na", "ba-na-hills,golden-bridge"],
  ["golden bridge", "golden-bridge,vietnam"],
  ["heritage train", "hai-van-pass,train"],
  ["imperial city", "hue,imperial-city"],
  ["bun bo", "bun-bo-hue,vietnam-food"],
  ["salt", "vietnam,salt-coffee"],
  ["son tra", "danang,son-tra,marina"],
  ["linh ung", "danang,lady-buddha"],
  ["hoi an", "hoi-an,lanterns"],
  ["coconut", "hoi-an,coconut-boat"],
  ["faifo", "hoi-an,rooftop"],
  ["train", "vietnam,train"],
  ["hanoi", "hanoi,old-quarter"],
  ["old quarter", "hanoi,old-quarter"],
  ["hoan kiem", "hanoi,hoan-kiem-lake"],
  ["ninh binh", "ninh-binh,vietnam"],
  ["trang an", "trang-an,ninh-binh"],
  ["hoa lu", "hoa-lu,ninh-binh"],
  ["mua cave", "mua-cave,ninh-binh"]
];

function photoUrl(day, index, text) {
  const lower = text.toLowerCase();
  const match = photoKeywords.find(([needle]) => lower.includes(needle));
  const query = encodeURIComponent(match ? match[1] : `${day.base},vietnam,travel`);
  const lock = day.day * 100 + index;
  return `https://loremflickr.com/640/420/${query}?lock=${lock}`;
}

function tripDayForToday() {
  const start = new Date("2026-05-11T00:00:00");
  const now = new Date();
  const diff = Math.floor((now - start) / 86400000) + 1;
  return Math.min(Math.max(diff, 1), days.length);
}

function daySearchText(day) {
  return [
    day.date,
    day.base,
    day.title,
    day.vibe,
    day.tags.join(" "),
    day.plan.flat().join(" "),
    day.must.join(" "),
    day.cuts.join(" "),
    day.food.join(" ")
  ].join(" ").toLowerCase();
}

function renderCards() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = days.filter((day) => {
    const matchesFilter = activeFilter === "all" || day.tags.includes(activeFilter);
    const matchesSearch = !term || daySearchText(day).includes(term);
    return matchesFilter && matchesSearch;
  });

  cards.innerHTML = "";
  if (!filtered.length) {
    cards.innerHTML = `<p class="empty">No matches. Try "sunset", "cafe", "bridge", or "market".</p>`;
    return;
  }

  for (const day of filtered) {
    const card = document.createElement("article");
    card.className = "day-card";
    card.id = `day-${day.day}`;
    card.innerHTML = `
      <div class="card-top">
        <div class="date-badge"><span>${day.day}</span><small>${day.date.split(" ").slice(0, 2).join(" ")}</small></div>
        <div class="card-title">
          <h3>${day.title}</h3>
          <p class="meta"><span>${day.base}</span><span>${day.vibe}</span></p>
        </div>
      </div>
      <div class="mini-plan">
        ${day.plan.slice(0, 3).map(([time, text]) => `<p><time>${time}</time><span>${text}</span></p>`).join("")}
      </div>
      <div class="card-footer">
        <div class="tag-row">
          ${day.tags.map((tag) => `<span class="tag ${tag}">${tag}</span>`).join("")}
          <span class="tag">${day.must.length} photo hits</span>
        </div>
        <button class="open-button" type="button" data-day="${day.day}">Open</button>
      </div>
    `;
    cards.appendChild(card);
  }
}

function listItems(items) {
  return `<ul class="detail-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function checklistItems(day) {
  const key = `vietnam-day-${day.day}-checks`;
  const done = JSON.parse(localStorage.getItem(key) || "[]");
  const items = day.plan.map(([time, text], index) => ({ id: `${day.day}-${index}`, text: `${time} - ${text}` }));
  return `
    <div class="detail-section">
      <h3>Today checklist</h3>
      <div class="detail-list">
        ${items.map((item) => `
          <button class="check-row ${done.includes(item.id) ? "done" : ""}" type="button" data-check="${item.id}" data-key="${key}">
            <span class="box">✓</span>
            <span>${item.text}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function activityGallery(day) {
  return `
    <div class="activity-gallery">
      ${day.plan.map(([time, text], index) => `
        <article class="activity-tile">
          <img src="${photoUrl(day, index, text)}" alt="${text}" loading="lazy" />
          <div>
            <time>${time}</time>
            <p>${text}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function openDay(dayNumber) {
  const day = days.find((item) => item.day === dayNumber);
  if (!day) return;
  dialogDate.textContent = `Day ${day.day} · ${day.date} · ${day.base}`;
  dialogTitle.textContent = day.title;
  dialogBody.innerHTML = `
    ${checklistItems(day)}
    <div class="detail-section"><h3>Full flow</h3>${activityGallery(day)}</div>
    <div class="detail-section"><h3>Photo hits</h3>${listItems(day.must)}</div>
    <div class="detail-section"><h3>If tired, cut</h3>${listItems(day.cuts)}</div>
    <div class="detail-section"><h3>Food</h3>${listItems(day.food)}</div>
  `;
  dialog.showModal();
}

function openTool(type) {
  dialogDate.textContent = "Quick tool";
  if (type === "packing") {
    dialogTitle.textContent = "Packing";
    dialogBody.innerHTML = `
      <div class="detail-section">
        <h3>Trip essentials</h3>
        <div class="detail-list">
          ${packing.map((item, index) => {
            const key = "vietnam-packing-checks";
            const done = JSON.parse(localStorage.getItem(key) || "[]");
            return `<button class="check-row ${done.includes(String(index)) ? "done" : ""}" type="button" data-check="${index}" data-key="${key}"><span class="box">✓</span><span>${item}</span></button>`;
          }).join("")}
        </div>
      </div>
    `;
  }
  if (type === "cuts") {
    dialogTitle.textContent = "Tired cuts";
    dialogBody.innerHTML = `<div class="detail-section"><h3>Fastest ways to save energy</h3>${listItems(days.map((day) => `<strong>Day ${day.day}</strong> ${day.cuts[0]}`))}</div>`;
  }
  if (type === "shots") {
    dialogTitle.textContent = "Photo hits";
    dialogBody.innerHTML = `
      <div class="photo-grid">
        ${days.map((day, index) => `
          <figure class="photo-card">
            <img src="${photoUrl(day, index, day.must[0])}" alt="${day.must[0]}" loading="lazy" />
            <figcaption><strong>Day ${day.day}</strong>${day.must[0]}</figcaption>
          </figure>
        `).join("")}
      </div>
    `;
  }
  if (type === "share") {
    dialogTitle.textContent = "Share with your wife";
    const shareUrl = location.href;
    dialogBody.innerHTML = `
      <div class="detail-section">
        <h3>Best options</h3>
        <ul class="detail-list">
          <li>Use the Share button below if your browser supports it.</li>
          <li>Send the zip file from your Downloads folder for the complete app package.</li>
          <li>If you host the folder anywhere, send her the hosted link.</li>
        </ul>
      </div>
      <button class="share-action" type="button" id="nativeShare">Share this app</button>
      <p class="share-url">${shareUrl}</p>
    `;
    setTimeout(() => {
      document.querySelector("#nativeShare")?.addEventListener("click", async () => {
        if (navigator.share) {
          await navigator.share({ title: "Vietnam Trip", text: "Our Vietnam trip app", url: shareUrl });
        } else {
          await navigator.clipboard?.writeText(shareUrl);
          document.querySelector("#nativeShare").textContent = "Link copied";
        }
      });
    });
  }
  dialog.showModal();
}

document.addEventListener("click", (event) => {
  const open = event.target.closest("[data-day]");
  if (open) openDay(Number(open.dataset.day));

  const check = event.target.closest("[data-check]");
  if (check) {
    const key = check.dataset.key;
    const id = check.dataset.check;
    const done = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    if (done.has(id)) done.delete(id);
    else done.add(id);
    localStorage.setItem(key, JSON.stringify([...done]));
    check.classList.toggle("done");
  }
});

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderCards();
  });
});

searchInput.addEventListener("input", renderCards);
todayButton.addEventListener("click", () => {
  const day = tripDayForToday();
  activeFilter = "all";
  searchInput.value = "";
  document.querySelectorAll(".segment").forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  renderCards();
  document.querySelector(`#day-${day}`)?.scrollIntoView({ block: "start" });
});
closeDialog.addEventListener("click", () => dialog.close());
document.querySelector("#packedButton").addEventListener("click", () => openTool("packing"));
document.querySelector("#cutsButton").addEventListener("click", () => openTool("cuts"));
document.querySelector("#shotsButton").addEventListener("click", () => openTool("shots"));
document.querySelector("#shareButton").addEventListener("click", () => openTool("share"));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

renderCards();
