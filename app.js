const dormitories = [
  {
    name: "Sungei Tengah Lodge (ST Lodge)",
    operator: "TG 25 Pte Ltd",
    address: "500 Old Choa Chu Kang Road, Singapore 698924",
    region: "West",
    phone: "6891 2232",
    whatsapp: "88605172",
    email: "enquiry@stlodge.sg / leasing@sabnamgt.com",
    notes: "6-pax & 15-pax rooms • 10 blocks • Cooking allowed"
  },
  {
    name: "Westlite Woodlands Dormitory",
    operator: "Westlite Dormitory (Woodlands) Pte Ltd",
    address: "2 Woodlands Sector 2, Singapore 737723",
    region: "North",
    phone: "6250 6616",
    whatsapp: "84958722",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Blue Stars Dormitory",
    operator: "Minestone Corporation Pte Ltd",
    address: "3 Kian Teck Lane, Singapore 627844",
    region: "West",
    phone: "9666 7860 / 6799 2666",
    whatsapp: "88645561",
    email: "enquiry@mesgroup.com.sg"
  },
  {
    name: "CCK Dorm B",
    operator: "TS Three Pte Ltd",
    address: "11A Choa Chu Kang Grove, Singapore 688217",
    region: "West",
    phone: "6431 3970",
    whatsapp: "88605172",
    email: "leasing@cjenquiry.page / tshr@tsgrp.sg"
  },
  {
    name: "CDPL Tuas Dormitory",
    operator: "Capital Development (Tuas) Pte Ltd",
    address: "6 Tuas South Street 15, Singapore 636906",
    region: "West",
    phone: "6316 3882",
    whatsapp: "88429173",
    email: "elsalow@cdpl.com.sg"
  },
  {
    name: "Centurion - Lian Beng (Papan)",
    operator: "Centurion / Lian Beng (Papan) Pte Ltd",
    address: "5C Jalan Papan, Singapore 619420",
    region: "West",
    phone: "6255 1028",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Changi Lodge 2",
    operator: "S11 Capital Investments Pte Ltd",
    address: "70 Tanah Merah Coast Road, Singapore 498751",
    region: "East",
    phone: "6587 6200",
    whatsapp: "88605172",
    email: "enquiry@s11capital.com"
  },
  {
    name: "Coastal Dormitory",
    operator: "A ED1 Services Pte Ltd",
    address: "11A Tanah Merah Coast Road, Singapore 498718",
    region: "East",
    phone: "6431 3979",
    whatsapp: "88605172",
    email: "coastaldorm@huationg.com.sg"
  },
  {
    name: "Cochrane Lodge 1 & 2",
    operator: "Vobis Enterprise Pte Ltd",
    address: "51 Admiralty Road West, Singapore 757443",
    region: "North",
    phone: "6890 6333",
    whatsapp: "88605172",
    email: "marketing@vobis.com.sg"
  },
  {
    name: "Maritrans Dormitory (Kian Teck Hostel)",
    operator: "Maritrans",
    address: "3 Kian Teck Crescent, Singapore 628881",
    region: "West",
    phone: "",
    whatsapp: "84917423",
    email: ""
  },
  {
    name: "Homestay Lodge",
    operator: "Homestay Management Pte Ltd",
    address: "39 Kaki Bukit Avenue 3, Singapore 415920",
    region: "East",
    phone: "6741 9988",
    whatsapp: "88605172",
    email: "enquiry@homestaymgt.com.sg"
  },
  {
    name: "Avery Lodge Dormitory",
    operator: "Avery Lodge",
    address: "2D Jalan Papan, Singapore 619415",
    region: "West",
    phone: "6519 2930",
    whatsapp: "88605172",
    email: "leasing@sabnamgt.com"
  },
  {
    name: "Hulett Dormitory",
    operator: "Hulett Construction (S) Pte Ltd",
    address: "20 Senoko Drive, Singapore 758207",
    region: "North",
    phone: "6383 4925",
    whatsapp: "88605172",
    email: "limskydi@gmail.com"
  },
  {
    name: "Lingjack Dormitory (Zen Dormitory)",
    operator: "Zen Dormitory Pte Ltd",
    address: "1 Woodland Terrace, Lingjack Industrial Building, Singapore 738471",
    region: "North",
    phone: "+65 6430 3426",
    whatsapp: "84918067",
    email: "esther@lingjack.com / leasing@sabnamgt.com"
  },
  {
    name: "Jurong Penjuru Dormitory 1 & 2",
    operator: "Minestone Corporation Pte Ltd",
    address: "58 Penjuru Place, Singapore 608562",
    region: "West",
    phone: "9666 7860",
    whatsapp: "88605172",
    email: "enquiry@mesgroup.com.sg"
  },
  {
    name: "Tuas South Apartments",
    operator: "Tuas South",
    address: "69R Tuas South Ave 1, Singapore 639926",
    region: "West",
    phone: "",
    whatsapp: "88645561",
    email: ""
  },
  {
    name: "Kranji Lodge 1 Dormitory",
    operator: "Vobis Enterprise Pte Ltd",
    address: "12 Kranji Road, Singapore 739522",
    region: "North",
    phone: "6890 6333",
    whatsapp: "88605172",
    email: "marketing@vobis.com.sg"
  },
  {
    name: "North Coast Lodge",
    operator: "Draco Venture Pte Ltd",
    address: "51 North Coast Avenue, Singapore 756992",
    region: "North",
    phone: "9647 9316",
    whatsapp: "84918125",
    email: "bookings@dracoventure.com"
  },
  {
    name: "PPT Lodge 1A",
    operator: "T-Upp Pte Ltd",
    address: "8 Seletar North Link, Singapore 797455",
    region: "North",
    phone: "6556 3121",
    whatsapp: "84791930",
    email: "dormitory@teeup.com.sg"
  },
  {
    name: "PPT Lodge 1B (S11 Dormitory Punggol)",
    operator: "S11 Granuity Management Pte Ltd",
    address: "2 Seletar North Link, Singapore 797601",
    region: "North",
    phone: "6587 6200",
    whatsapp: "88605172",
    email: "enquiry@s11capital.com"
  },
  {
    name: "Prime Lodge",
    operator: "Prime Lodge (2021) Pte Ltd",
    address: "2A Penjuru Road, Singapore 609853",
    region: "West",
    phone: "6844 2868",
    whatsapp: "88605172",
    email: "Mhui5481@gmail.com"
  },
  {
    name: "Cassia @ Penjuru",
    operator: "F1 Recreation",
    address: "Penjuru Road, Singapore",
    region: "West",
    phone: "6566 1088",
    whatsapp: "88605172",
    email: "enquiries@f1-recreation.com.sg"
  },
  {
    name: "Shaw Lodge Dormitory",
    operator: "Hallton Investment Pte Ltd",
    address: "12 Shaw Road, Singapore 367951",
    region: "Central",
    phone: "6744 5577",
    whatsapp: "88605172",
    email: "jasmine@shawlodge.sg"
  },
  {
    name: "Space @ Tuas Apartment",
    operator: "TS Group Pte Ltd",
    address: "16 Tuas Avenue 1 #07-201, Singapore 639529",
    region: "West",
    phone: "6431 3970",
    whatsapp: "88605172",
    email: "tshr@tsgrp.sg"
  },
  {
    name: "The Leo Dormitory",
    operator: "Minestone Corporation Pte Ltd",
    address: "25 Kaki Bukit Road 3, Singapore 415815",
    region: "East",
    phone: "9666 7860",
    whatsapp: "88605172",
    email: "enquiry@mesgroup.com.sg"
  },
  {
    name: "Toh Guan Dormitory",
    operator: "Capital Development Pte Ltd",
    address: "19A Toh Guan Road East, Singapore 608567",
    region: "West",
    phone: "6896 7280",
    whatsapp: "84917423",
    email: "elsalow@cdpl.com.sg"
  },
  {
    name: "Tuas Seatown Dormitory (FCD)",
    operator: "D Wall Pte Ltd",
    address: "69H Tuas South Avenue 1, Singapore 637509",
    region: "West",
    phone: "6299 5903",
    whatsapp: "88605172",
    email: "Sabrinafong45@gmail.com"
  },
  {
    name: "Tuas South Dormitory",
    operator: "Nexus Point Investments Pte Ltd",
    address: "1 Tuas South Street 12, Singapore 636946",
    region: "West",
    phone: "6291 4082",
    whatsapp: "88611846",
    email: "dormitory@tadormitory.com.sg"
  },
  {
    name: "Tuas South Lodge",
    operator: "Arina International Housing Pte Ltd",
    address: "6B Tuas South Street 15, Singapore 638909",
    region: "West",
    phone: "6565 8481",
    whatsapp: "88605172",
    email: "Jcun41155@gmail.com"
  },
  {
    name: "Tuas View Dormitory",
    operator: "TS Management Services Pte Ltd",
    address: "70 Tuas South Avenue 1, Singapore 637285",
    region: "West",
    phone: "6252 6851 / 6334 1484",
    whatsapp: "88605172",
    email: "tshr@tsgrp.sg"
  },
  {
    name: "Westlite Toh Guan",
    operator: "Westlite Dormitory (Toh Guan) Pte Ltd",
    address: "18 Toh Guan Road East, Singapore 608591",
    region: "West",
    phone: "6316 3018",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Westlite Juniper",
    operator: "Westlite Juniper (Mandai) Pte Ltd",
    address: "23 Mandai Estate, Singapore 729937",
    region: "North",
    phone: "6740 5804",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Westlite Kranji Way",
    operator: "Westlite Dormitory (Woodlands) Pte Ltd",
    address: "18A Kranji Way, Singapore 739443",
    region: "North",
    phone: "6740 5804",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Westlite Mandai Dormitory",
    operator: "Lian Beng / Centurion (Dormitory) Pte Ltd",
    address: "34 Mandai Estate, Singapore 729940",
    region: "North",
    phone: "6368 1878",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Westlite Tuas Ave 2",
    operator: "Westlite Dormitory (Woodlands) Pte Ltd",
    address: "1A Tuas Avenue 2, Singapore 639467",
    region: "West",
    phone: "6740 5804",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Westlite Tukang Dormitory",
    operator: "Westlite Dormitory (Woodlands) Pte Ltd",
    address: "11A Jalan Tukang, Singapore 619267",
    region: "West",
    phone: "6740 5804",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "ST 9 Pte Ltd",
    operator: "ST 9 Pte Ltd",
    address: "7 Woodlands Industrial Park E1, Singapore 757730",
    region: "North",
    phone: "",
    whatsapp: "84183546",
    email: "Vabikocasano@gmail.com"
  },
  {
    name: "Tampines / UMC Dormitory",
    operator: "UMC Dormitory",
    address: "2 & 10 Tampines Place, Singapore 528821",
    region: "East",
    phone: "",
    whatsapp: "84918067",
    email: ""
  },
  {
    name: "Westlite Ubi",
    operator: "Centurion-Lian Beng (Ubi) Pte Ltd",
    address: "25 Ubi Avenue 3, Singapore 409821",
    region: "East",
    phone: "6745 3288",
    whatsapp: "88605172",
    email: "enquiry@westlite.com.sg"
  },
  {
    name: "Bulim Dormitory",
    operator: "Bulim Dormitory",
    address: "20A Bulim St, Singapore 648176",
    region: "West",
    phone: "",
    whatsapp: "84918125",
    email: ""
  }
];

const dormGrid = document.getElementById("dormGrid");
const searchInput = document.getElementById("searchInput");
const regionTabs = document.getElementById("regionTabs");
const resultsCount = document.getElementById("resultsCount");
const quoteForm = document.getElementById("quoteForm");
const emailQuoteBtn = document.getElementById("emailQuoteBtn");

let activeRegion = "All";

function renderDormitories() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = dormitories.filter((d) => {
    const matchesRegion = activeRegion === "All" || d.region === activeRegion;
    const matchesQuery =
      !query ||
      d.name.toLowerCase().includes(query) ||
      d.address.toLowerCase().includes(query) ||
      d.operator.toLowerCase().includes(query) ||
      d.region.toLowerCase().includes(query);
    return matchesRegion && matchesQuery;
  });

  resultsCount.textContent = `Showing ${filtered.length} of ${dormitories.length} dormitories`;

  if (filtered.length === 0) {
    dormGrid.innerHTML = `<p style="color:#64748b;grid-column:1/-1;text-align:center;padding:32px 0;">No dormitories matched your search. Try another keyword or clear the region filter.</p>`;
    return;
  }

  dormGrid.innerHTML = filtered
    .map((d) => {
      const waText = encodeURIComponent(
        `Hi, I would like to enquire about bed availability at ${d.name} (${d.address}).`
      );
      const waLink = `https://wa.me/65${d.whatsapp}?text=${waText}`;
      const primaryPhone = d.phone ? d.phone.split("/")[0].trim().replace(/\s+/g, "") : "";
      return `
        <article class="dorm-card">
          <div>
            <div class="dorm-card-top">
              <h3>${d.name}</h3>
              <span class="region-pill">${d.region}</span>
            </div>
            <div class="dorm-operator">${d.operator}</div>
            <div class="dorm-address">📍 ${d.address}</div>
            ${d.notes ? `<div class="dorm-address" style="color:#0f766e;font-weight:500;">✓ ${d.notes}</div>` : ""}
          </div>

          <div>
            <div class="dorm-meta">
              ${d.phone ? `<span>📞 Tel: ${d.phone}</span>` : ""}
              ${d.email ? `<span>✉️ ${d.email}</span>` : ""}
              <span>💬 WhatsApp: +65 ${d.whatsapp}</span>
            </div>
            <div class="dorm-actions" style="margin-top:12px;">
              <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Enquiry</a>
              ${primaryPhone ? `<a href="tel:+65${primaryPhone}" class="btn btn-call">Call</a>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

searchInput.addEventListener("input", renderDormitories);

regionTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  activeRegion = btn.dataset.region;
  renderDormitories();
});

function buildQuoteMessage() {
  const company = document.getElementById("companyName").value.trim() || "N/A";
  const workers = document.getElementById("workerCount").value.trim() || "N/A";
  const sector = document.getElementById("sector").value;
  const area = document.getElementById("preferredArea").value;
  const room = document.getElementById("roomType").value;
  return `Dormitory Bed Enquiry:\nCompany: ${company}\nWorkers Needed: ${workers}\nSector: ${sector}\nPreferred Area: ${area}\nRoom Preference: ${room}`;
}

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = encodeURIComponent(buildQuoteMessage());
  window.open(`https://wa.me/6588605172?text=${msg}`, "_blank", "noopener");
});

emailQuoteBtn.addEventListener("click", () => {
  const subject = encodeURIComponent("Worker Dormitory Bed Availability Enquiry");
  const body = encodeURIComponent(buildQuoteMessage());
  window.location.href = `mailto:leasing@sabnamgt.com?subject=${subject}&body=${body}`;
});

renderDormitories();
