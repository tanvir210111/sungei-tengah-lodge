"use client";

import { useState } from "react";
import { dormitories } from "./data/dormitories";

const REGIONS = [
  { key: "All", label: "All Regions" },
  { key: "West", label: "West (Tuas / Jurong / CCK)" },
  { key: "North", label: "North (Woodlands / Kranji / Mandai)" },
  { key: "East", label: "East (Changi / Tampines / Kaki Bukit)" },
  { key: "Central", label: "Central / Other" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("All");
  const [companyName, setCompanyName] = useState("");
  const [workerCount, setWorkerCount] = useState("");
  const [sector, setSector] = useState("Construction");
  const [preferredArea, setPreferredArea] = useState("Sungei Tengah / Choa Chu Kang");
  const [roomType, setRoomType] = useState("6-Pax Room");
  const [selectedDorm, setSelectedDorm] = useState(null);

  const query = searchQuery.trim().toLowerCase();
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

  function buildQuoteMessage() {
    const company = companyName.trim() || "N/A";
    const workers = workerCount.trim() || "N/A";
    return `Dormitory Bed Enquiry:\nCompany: ${company}\nWorkers Needed: ${workers}\nSector: ${sector}\nPreferred Area: ${preferredArea}\nRoom Preference: ${roomType}`;
  }

  function handleWhatsAppQuote(e) {
    e.preventDefault();
    const msg = encodeURIComponent(buildQuoteMessage());
    window.open(`https://wa.me/6588605172?text=${msg}`, "_blank", "noopener,noreferrer");
  }

  function handleEmailQuote() {
    const subject = encodeURIComponent("Worker Dormitory Bed Availability Enquiry");
    const body = encodeURIComponent(buildQuoteMessage());
    window.location.href = `mailto:leasing@sabnamgt.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span>📍 500 Old Choa Chu Kang Road, Singapore 698924</span>
            <span className="divider">•</span>
            <span>MOM &amp; FEDA Compliant Purpose-Built Dormitory</span>
          </div>
          <div className="topbar-right">
            <a href="tel:+6568912232">📞 +65 6891 2232</a>
            <a
              href="https://wa.me/6588605172?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20worker%20dormitory%20bed%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-wa"
            >
              WhatsApp Leasing: +65 8860 5172
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <div className="brand-mark">ST</div>
            <div className="brand-text">
              <strong>Sungei Tengah Lodge</strong>
              <span>Singapore Worker Housing &amp; Leasing</span>
            </div>
          </a>
          <nav className="nav-links" id="navLinks">
            <a href="#featured">Sungei Tengah Lodge</a>
            <a href="#directory">Dormitory Directory</a>
            <a href="#quote">Bulk Quote</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-cta">
            <a href="#quote" className="btn btn-primary btn-sm">
              Request Bed Quote
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="badge">Singapore&apos;s Largest Purpose-Built Dormitory</div>
            <h1>Fast, Compliant Worker Accommodation Across Singapore</h1>
            <p className="hero-sub">
              Direct leasing enquiries for <strong>Sungei Tengah Lodge (ST Lodge)</strong> — 6-pax &amp; 15-pax rooms
              available — plus instant access to 40+ verified Purpose-Built &amp; Factory-Converted Dormitories
              islandwide.
            </p>
            <div className="hero-actions">
              <a
                href="https://wa.me/6588605172?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%206-pax%20or%2015-pax%20rooms%20at%20Sungei%20Tengah%20Lodge."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp Leasing (+65 8860 5172)
              </a>
              <a href="#directory" className="btn btn-outline">
                Browse All Dormitories
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <strong>25,000+</strong>
                <span>Bed Capacity (ST Lodge)</span>
              </div>
              <div className="stat">
                <strong>10 Blocks</strong>
                <span>Purpose-Built Facilities</span>
              </div>
              <div className="stat">
                <strong>40+</strong>
                <span>Islandwide Dorm Listings</span>
              </div>
            </div>
          </div>

          {/* Quick Quote Card */}
          <div className="hero-card" id="quote">
            <h2>Request Bed Availability</h2>
            <p>For HR managers, contractors &amp; employers. Get an instant response via WhatsApp or Email.</p>
            <form id="quoteForm" className="quote-form" onSubmit={handleWhatsAppQuote}>
              <div className="form-group">
                <label htmlFor="companyName">Company Name *</label>
                <input
                  type="text"
                  id="companyName"
                  placeholder="e.g. ABC Construction Pte Ltd"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="workerCount">Number of Workers *</label>
                  <input
                    type="number"
                    id="workerCount"
                    min="1"
                    placeholder="e.g. 15"
                    value={workerCount}
                    onChange={(e) => setWorkerCount(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="sector">Industry Sector</label>
                  <select id="sector" value={sector} onChange={(e) => setSector(e.target.value)}>
                    <option value="Construction">Construction</option>
                    <option value="Marine Shipyard">Marine Shipyard</option>
                    <option value="Process / Oil & Gas">Process / Oil &amp; Gas</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Services / Logistics">Services / Logistics</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="preferredArea">Preferred Region</label>
                  <select
                    id="preferredArea"
                    value={preferredArea}
                    onChange={(e) => setPreferredArea(e.target.value)}
                  >
                    <option value="Sungei Tengah / Choa Chu Kang">Sungei Tengah / CCK</option>
                    <option value="Tuas / Jurong (West)">Tuas / Jurong (West)</option>
                    <option value="Woodlands / Kranji / Mandai (North)">Woodlands / Mandai (North)</option>
                    <option value="Changi / Tampines / Kaki Bukit (East)">Changi / Tampines (East)</option>
                    <option value="Central / MacPherson / Kallang">Central / Kallang</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="roomType">Room Preference</label>
                  <select id="roomType" value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                    <option value="6-Pax Room">6-Pax Room</option>
                    <option value="15-Pax Room">15-Pax Room</option>
                    <option value="12-Pax Room">12-Pax Room</option>
                    <option value="Any Available">Any Available</option>
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-whatsapp btn-full">
                  Send Enquiry via WhatsApp
                </button>
                <button
                  type="button"
                  id="emailQuoteBtn"
                  className="btn btn-secondary btn-full"
                  onClick={handleEmailQuote}
                >
                  Send via Email (leasing@sabnamgt.com)
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Flagship Dormitory */}
      <section className="section featured-section" id="featured">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Flagship Accommodation</span>
            <h2>Sungei Tengah Lodge (ST Lodge)</h2>
            <p>Located at 500 Old Choa Chu Kang Road, Singapore 698924 — managed by TG 25 Pte Ltd.</p>
          </div>

          <div className="featured-grid">
            <div className="featured-info">
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">🏢</div>
                  <div>
                    <h3>10 Residential Blocks</h3>
                    <p>Large-scale purpose-built housing designed for comfort, ventilation, and MOM compliance.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🍳</div>
                  <div>
                    <h3>Kitchen &amp; Cooking Allowed</h3>
                    <p>Dedicated cooking facilities alongside on-site canteens, minimarts, and supermarkets.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🏥</div>
                  <div>
                    <h3>Medical &amp; Recreation On-Site</h3>
                    <p>Equipped with on-site medical clinic support, cricket/soccer courts, and common areas.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🛏️</div>
                  <div>
                    <h3>Flexible Room Configurations</h3>
                    <p>6-pax and 15-pax rooms available for corporate leasing with online worker submission support.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="featured-contact-box">
              <h3>Direct Leasing &amp; Management Contacts</h3>
              <ul className="contact-details">
                <li>
                  <span>Address:</span> <strong>500 Old Choa Chu Kang Road, Singapore 698924</strong>
                </li>
                <li>
                  <span>Operator:</span> <strong>TG 25 Pte Ltd</strong>
                </li>
                <li>
                  <span>Office Tel:</span> <a href="tel:+6568912232">+65 6891 2232</a>
                </li>
                <li>
                  <span>WhatsApp (Leasing):</span>{" "}
                  <a href="https://wa.me/6588605172" target="_blank" rel="noopener noreferrer">
                    +65 8860 5172
                  </a>{" "}
                  /{" "}
                  <a href="https://wa.me/6588645561" target="_blank" rel="noopener noreferrer">
                    +65 8864 5561
                  </a>
                </li>
                <li>
                  <span>Emails:</span> <a href="mailto:leasing@sabnamgt.com">leasing@sabnamgt.com</a> &bull;{" "}
                  <a href="mailto:enquiry@stlodge.sg">enquiry@stlodge.sg</a> &bull;{" "}
                  <a href="mailto:leasing@cjenquiry.page">leasing@cjenquiry.page</a>
                </li>
              </ul>
              <a
                href="https://wa.me/6588605172?text=Hi%2C%20I%20am%20interested%20in%20leasing%20beds%20at%20Sungei%20Tengah%20Lodge."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-full"
              >
                Chat on WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Islandwide Directory */}
      <section className="section directory-section" id="directory">
        <div className="directory-bg-wrap" aria-hidden="true">
          <div className="directory-bg-sticky" />
        </div>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Islandwide Network</span>
            <h2>Singapore Foreign Worker Dormitory Directory</h2>
            <p>Search by dormitory name, road, postal code, or filter by region to contact leasing teams directly.</p>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar">
            <div className="search-box">
              <input
                type="text"
                id="searchInput"
                placeholder="Search dormitory, road, postal code, or operator (e.g. Tuas, Westlite, 636946)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="region-tabs" id="regionTabs">
              {REGIONS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  className={`tab${activeRegion === r.key ? " active" : ""}`}
                  onClick={() => setActiveRegion(r.key)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="results-meta">
            <span id="resultsCount">
              Showing {filtered.length} of {dormitories.length} dormitories
            </span>
          </div>

          <div className="dorm-grid" id="dormGrid">
            {filtered.length === 0 ? (
              <p style={{ color: "#64748b", gridColumn: "1/-1", textAlign: "center", padding: "32px 0" }}>
                No dormitories matched your search. Try another keyword or clear the region filter.
              </p>
            ) : (
              filtered.map((d) => {
                const waText = encodeURIComponent(
                  `Hi, I would like to enquire about bed availability at ${d.name} (${d.address}).`
                );
                const waLink = `https://wa.me/65${d.whatsapp}?text=${waText}`;
                const primaryPhone = d.phone ? d.phone.split("/")[0].trim().replace(/\s+/g, "") : "";
                return (
                  <article className="dorm-card" key={`${d.name}-${d.address}`}>
                    <div>
                      <div className="dorm-card-top">
                        <h3>{d.name}</h3>
                        <span className="region-pill">{d.region}</span>
                      </div>
                      <div className="dorm-operator">{d.operator}</div>
                      <div className="dorm-address">📍 {d.address}</div>
                      {d.notes ? (
                        <div className="dorm-address" style={{ color: "#0f766e", fontWeight: 500 }}>
                          ✓ {d.notes}
                        </div>
                      ) : null}
                    </div>

                    <div>
                      <div className="dorm-meta">
                        {d.phone ? <span>📞 Tel: {d.phone}</span> : null}
                        {d.email ? <span>✉️ {d.email}</span> : null}
                        <span>💬 WhatsApp: +65 {d.whatsapp}</span>
                      </div>
                      <div className="dorm-actions" style={{ marginTop: "12px" }}>
                        <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                          WhatsApp Enquiry
                        </a>
                        {primaryPhone ? (
                          <a href={`tel:+65${primaryPhone}`} className="btn btn-call">
                            Call
                          </a>
                        ) : null}
                      </div>
                      <div className="dorm-actions-secondary">
                        <button
                          type="button"
                          className="btn btn-sub"
                          onClick={() => setSelectedDorm(d)}
                        >
                          Details
                        </button>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${d.name}, ${d.address}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sub"
                        >
                          Location
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section" id="faq">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Is cooking allowed at Sungei Tengah Lodge?</h3>
              <p>
                Yes, designated kitchen and cooking facilities are available for residents, in addition to on-site
                canteens and minimarts.
              </p>
            </div>
            <div className="faq-item">
              <h3>Where is Sungei Tengah Lodge located?</h3>
              <p>
                It is located at 500 Old Choa Chu Kang Road, Singapore 698924 (Lim Chu Kang / West region), spanning 10
                residential blocks.
              </p>
            </div>
            <div className="faq-item">
              <h3>Who operates Sungei Tengah Lodge?</h3>
              <p>
                The dormitory is operated by TG 25 Pte Ltd and is recognized as Singapore&apos;s largest purpose-built
                foreign worker dormitory (PBD).
              </p>
            </div>
            <div className="faq-item">
              <h3>How do companies submit worker lists for bed leasing?</h3>
              <p>
                Employers can submit worker lists online or coordinate directly via the leasing WhatsApp (+65 8860 5172)
                or email (leasing@sabnamgt.com) without complicated paperwork.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>Sungei Tengah Lodge &amp; Singapore Dormitory Directory</strong>
            <p>500 Old Choa Chu Kang Road, Singapore 698924 &bull; Leasing: +65 8860 5172 &bull; Tel: +65 6891 2232</p>
          </div>
          <div className="footer-links">
            <a href="mailto:leasing@sabnamgt.com">leasing@sabnamgt.com</a>
            <a href="mailto:enquiry@stlodge.sg">enquiry@stlodge.sg</a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="mobile-sticky-bar">
        <a
          href="https://wa.me/6588605172?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20dormitory%20bed%20availability."
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          WhatsApp Leasing
        </a>
        <a href="tel:+6568912232" className="btn btn-secondary">
          Call +65 6891 2232
        </a>
      </div>

      {/* Dormitory Details Modal */}
      {selectedDorm ? (
        <div className="modal-backdrop" onClick={() => setSelectedDorm(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="region-pill">{selectedDorm.region}</span>
                <h3>{selectedDorm.name}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close details"
                onClick={() => setSelectedDorm(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-row">
                <span>Operator / Management</span>
                <strong>{selectedDorm.operator}</strong>
              </div>
              <div className="modal-row">
                <span>Address</span>
                <strong>{selectedDorm.address}</strong>
              </div>
              {selectedDorm.notes ? (
                <div className="modal-row">
                  <span>Highlights</span>
                  <strong style={{ color: "#0f766e" }}>{selectedDorm.notes}</strong>
                </div>
              ) : null}
              <div className="modal-row">
                <span>WhatsApp</span>
                <strong>+65 {selectedDorm.whatsapp}</strong>
              </div>
              {selectedDorm.phone ? (
                <div className="modal-row">
                  <span>Telephone</span>
                  <strong>{selectedDorm.phone}</strong>
                </div>
              ) : null}
              {selectedDorm.email ? (
                <div className="modal-row">
                  <span>Email</span>
                  <strong>{selectedDorm.email}</strong>
                </div>
              ) : null}
            </div>
            <div className="modal-footer">
              <a
                href={`https://wa.me/65${selectedDorm.whatsapp}?text=${encodeURIComponent(
                  `Hi, I would like to enquire about bed availability at ${selectedDorm.name} (${selectedDorm.address}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp Enquiry
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${selectedDorm.name}, ${selectedDorm.address}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
