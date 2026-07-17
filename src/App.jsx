import React, { useEffect, useRef, useState } from "react";

/* =========================================================================
   ZUBEDA — Fabrics & Stitching — Dual-Model Apparel & Fabric E-Commerce
   Single-file React 19 build. No external UI libraries, no image hosts —
   every visual is hand-built from CSS/SVG so the file works the moment you
   paste it into a fresh Vite/CRA app. Swap the <Swatch> patterns for real
   product photography whenever you have it (see the SWAP-IN NOTE near the
   Swatch component).
   ========================================================================= */

/* -------------------------------------------------------------------------
   ICONS — one small sprite component instead of a dependency
   ------------------------------------------------------------------------- */
function Icon({ name, size = 20, className = "", strokeWidth = 1.5 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: `zb-icon ${className}`,
  };
  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.2" y2="16.2" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4.5 20c1.6-3.8 4.3-5.5 7.5-5.5s5.9 1.7 7.5 5.5" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20 8H6" />
          <circle cx="9.5" cy="20" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="17" cy="20" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <line x1="3.5" y1="6.5" x2="20.5" y2="6.5" />
          <line x1="3.5" y1="12" x2="20.5" y2="12" />
          <line x1="3.5" y1="17.5" x2="20.5" y2="17.5" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...common}>
          <line x1="4" y1="12" x2="19" y2="12" />
          <polyline points="13 6 19 12 13 18" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...common}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <polyline points="4 12.5 9.5 18 20 6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M6 3h3l1.5 4.5L8.5 9.5a12 12 0 0 0 6 6l2-2L21 15v3a2 2 0 0 1-2.2 2C10.6 19.4 4.6 13.4 4 6.2A2 2 0 0 1 6 3Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
          <polyline points="4 6.5 12 13 20 6.5" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.2" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14 21v-7h2.4l.4-3H14V9c0-.9.3-1.5 1.7-1.5H17V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H8v3h2.6v7Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common} strokeWidth="1.3">
          <path d="M7 17.5 4.5 20l1-3.6A8 8 0 1 1 12 20a8 8 0 0 1-3.9-1Z" />
          <path d="M8.7 9.4c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .5.4.2.5.6 1.6.6 1.7.1.1.1.3 0 .4-.1.2-.2.3-.3.5-.2.1-.3.3-.1.6.2.4.9 1.4 2 2.2 1.3 1 1.6.9 1.9.9.2 0 .5-.3.7-.6.1-.3.3-.3.5-.2l1.6.8c.2.1.3.2.3.4 0 .6-.6 1.6-1.6 1.8-1.3.3-2.7 0-4.9-1.9-2-1.7-2.9-3.3-3-3.6-.1-.3-.7-1.2-.7-2.3s.6-1.6.8-1.8Z" fill="currentColor" />
        </svg>
      );
    case "scissors":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="6.5" cy="17.5" r="2.2" />
          <line x1="8.2" y1="8" x2="20" y2="19" />
          <line x1="20" y1="5" x2="8.2" y2="16" />
        </svg>
      );
    case "thread":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M8 12c0-2 1.5-3 4-3s4 1 4 3-1.5 3-4 3-4 1-4 3 1.5 3 4 3" strokeWidth="1" />
        </svg>
      );
    case "ruler":
      return (
        <svg {...common}>
          <rect x="3.5" y="9" width="17" height="6" rx="1" />
          <line x1="7" y1="9" x2="7" y2="12" />
          <line x1="10.5" y1="9" x2="10.5" y2="12" />
          <line x1="14" y1="9" x2="14" y2="12" />
          <line x1="17.5" y1="9" x2="17.5" y2="12" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 5.6L19.5 10l-5.7 1.4L12 17l-1.8-5.6L4.5 10l5.7-1.4Z" />
        </svg>
      );
    case "shirt":
      return (
        <svg {...common}>
          <path d="M8 4 4 7l2 3 2-1.2V20h8V8.8L18 10l2-3-4-3-2 2h-4Z" />
        </svg>
      );
    case "ribbon":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4.5" />
          <path d="M9 12 6.5 20 12 17l5.5 3L15 12" />
        </svg>
      );
    case "gem":
      return (
        <svg {...common}>
          <path d="M6 4h12l3 5-9 11L3 9Z" />
          <path d="M3 9h18M9 4l3 5 3-5M12 9l-3 11M12 9l3 11" strokeWidth="1" />
        </svg>
      );
    case "upload":
      return (
        <svg {...common}>
          <path d="M12 16V5" />
          <polyline points="7.5 9.5 12 5 16.5 9.5" />
          <path d="M4.5 16.5V18a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.5" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M12 3.5 14.6 9l6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.4 9.9l6-.9Z" />
        </svg>
      );
    case "swatch":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="16" rx="1.4" />
          <path d="M14 5.5 19 9l-6 10-3-2Z" />
        </svg>
      );
    case "form":
      return (
        <svg {...common}>
          <rect x="5" y="3.5" width="14" height="17" rx="1.4" />
          <line x1="8" y1="8" x2="16" y2="8" />
          <line x1="8" y1="12" x2="16" y2="12" />
          <line x1="8" y1="16" x2="13" y2="16" />
        </svg>
      );
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------
   SWATCH — real photography, sourced from Wikimedia Commons (public-domain /
   Creative-Commons licensed textile, embroidery and clothing photographs —
   free to use, no image-host account needed). Each pattern key below maps
   to one Commons file, loaded through Commons' stable Special:FilePath
   redirect. If a photo ever fails to load, the card quietly falls back to
   the hand-built gradient underneath it, so the layout never breaks.
   SWAP-IN NOTE: once you have your own product photography, just point
   IMAGE_FILES[pattern] at your own image URL (or swap the <img src> below)
   — sizing, radius and hover treatment are already set up for it.
   ------------------------------------------------------------------------- */
const COMMONS_FILES = {
  "hero-a": "A bride in punjab.jpg",
  "hero-b": "Kota sari with gota patti by ashish 01.JPG",
  "hero-c": "Patiala Phulkari.jpg",
  "stitched-a": "Casual wear (9867612).jpg",
  "stitched-b": "Casual wear (9867836).jpg",
  "shawl-a": "Pure-pashmina-embroidered-shawl.jpg",
  "shawl-b": "Sari, Varanasi, Uttar Pradesh, India, 1960s, silk, gold thread, satin - Textile Museum of Canada - DSC00943.JPG",
  chunri: "Bandhani Dupatta (7034542551).jpg",
  mukesh: "Kamdani.jpg",
  "gotta-a": "HAND EMBROIDERY.jpg",
  "gotta-b": "Heritage In Every Stich.jpg",
  tussar: "Tussore Sarees - Phulia 2016-11-12 1893.JPG",
  shamoz: "Banarasi Silk Saree.jpg",
  satin: "Konia, brocade sari.jpg",
  chiffon: "Indian Textile Details..jpg",
  crinkle: "Rayastán, textiles (2002) 04.jpg",
  crafts: "A woman tailoring in a local boutique 01.jpg",
  premium: "Shawls and bedcovers in the Salar Junge Museum 01.jpg",
};

function commonsUrl(filename, width = 900) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;
}

function Swatch({ pattern, icon, label }) {
  const file = COMMONS_FILES[pattern];
  return (
    <div className={`zb-swatch zb-swatch--${pattern}`}>
      {file && (
        <img
          className="zb-swatch__photo"
          src={commonsUrl(file)}
          alt={label || pattern}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
      <span className="zb-swatch__sheen" />
      {icon && (
        <span className="zb-swatch__icon">
          <Icon name={icon} size={18} />
        </span>
      )}
      {label && <span className="zb-swatch__label">{label}</span>}
    </div>
  );
}

function StitchDivider({ tone = "gold" }) {
  return (
    <div className={`zb-stitch zb-stitch--${tone}`} aria-hidden="true">
      <svg viewBox="0 0 400 12" preserveAspectRatio="none">
        <line x1="0" y1="6" x2="400" y2="6" strokeDasharray="10 9" strokeWidth="1.4" stroke="currentColor" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------
   REVEAL — light scroll-in animation, respects reduced-motion via CSS
   ------------------------------------------------------------------------- */
function Reveal({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------
   DATA
   ------------------------------------------------------------------------- */
const NAV_LINKS = [
  { label: "Home", page: "home" },
  {
    label: "Ready-to-Wear",
    page: "shop",
    filter: "Stitched Suits",
    children: ["Seasonal Editions", "Best Sellers", "New This Week"],
  },
  { label: "Unstitched Suits", page: "shop", filter: "Unstitched" },
  { label: "Shawls & Dupattas", page: "shop", filter: "Shawls" },
  {
    label: "Fabrics",
    page: "shop",
    filter: "Fabrics",
    children: ["Tussar Silk", "Shamoz Silk", "Satin Silk", "Chiffon", "Crinkle"],
  },
  { label: "Services", page: "custom-stitching" },
  { label: "About Us", page: "about" },
  { label: "Contact", page: "about" },
];

const PRODUCTS = [
  { id: "p1", name: "Zari-Trim Stitched Kurta", category: "Stitched Suits", price: 68, pattern: "stitched-a", icon: "shirt", unstitched: false },
  { id: "p2", name: "Hand-Embroidered Lawn Set", category: "Unstitched", price: 74, pattern: "stitched-b", icon: "shirt", unstitched: true },
  { id: "p3", name: "Pashmina Woven Shawl", category: "Shawls", price: 54, pattern: "shawl-a", icon: "ribbon", unstitched: false },
  { id: "p4", name: "Block-Print Silk Dupatta", category: "Shawls", price: 46, pattern: "shawl-b", icon: "ribbon", unstitched: false },
  { id: "p5", name: "Hand-Tied Chunri Dupatta", category: "Chunri & Mukesh", price: 58, pattern: "chunri", icon: "gem", unstitched: false },
  { id: "p6", name: "Mukesh Embroidered Net Veil", category: "Chunri & Mukesh", price: 64, pattern: "mukesh", icon: "gem", unstitched: false },
  { id: "p7", name: "Gotta Patti Bridal Border Suit", category: "Gotta Work", price: 92, pattern: "gotta-a", icon: "spark", unstitched: true },
  { id: "p8", name: "Gotta Work Festive Kurta", category: "Gotta Work", price: 89, pattern: "gotta-b", icon: "spark", unstitched: false },
];

const FABRICS = [
  { id: "f1", name: "Tussar Silk", price: 18, pattern: "tussar", note: "Textured, warm-toned, hand-loomed." },
  { id: "f2", name: "Shamoz Silk", price: 22, pattern: "shamoz", note: "Soft drape, subtle satin sheen." },
  { id: "f3", name: "Satin Silk", price: 16, pattern: "satin", note: "High-gloss finish, holds structure." },
  { id: "f4", name: "Chiffon", price: 12, pattern: "chiffon", note: "Sheer, lightweight, floats beautifully." },
  { id: "f5", name: "Crinkle", price: 14, pattern: "crinkle", note: "Textured crimp, wrinkle-forgiving." },
];

/* Quick-shop category cards for the "Raw Material Fabrics" home section,
   matching the four category tiles in the wireframe (Stitched Suits,
   Shawls, Chunri & Mukesh, Gotta Work — each shown "starting at" a price). */
const QUICK_CATEGORIES = [
  { id: "qc1", title: "Stitched Suits", from: 100, pattern: "stitched-a", icon: "shirt", filter: "Stitched Suits" },
  { id: "qc2", title: "Shawls", from: 150, pattern: "shawl-a", icon: "ribbon", filter: "Shawls" },
  { id: "qc3", title: "Chunri & Mukesh", from: 100, pattern: "chunri", icon: "gem", filter: "Chunri & Mukesh" },
  { id: "qc4", title: "Gotta Work", from: 100, pattern: "gotta-a", icon: "spark", filter: "Gotta Work" },
];

const CUSTOM_STEPS = [
  { title: "Choose Fabric", desc: "Pick an unstitched suit from the shop, or a raw fabric by the yard.", icon: "swatch" },
  { title: "Select Style", desc: "A-Line, Straight Shirt, Shalwar or Trouser — whatever the piece calls for.", icon: "scissors" },
  { title: "Submit Measurements", desc: "Standard S–XL, or open the custom fields for an exact fit.", icon: "form" },
];

const ALTERATION_STEPS = [
  { title: "Send Garment", desc: "Drop it at the atelier or arrange a pickup with our team.", icon: "upload" },
  { title: "Specify Changes", desc: "Describe what needs altering and attach a reference photo if it helps.", icon: "ruler" },
  { title: "Delivery", desc: "Pressed, finished and delivered back to you, with tracking.", icon: "check" },
];

const VALUE_PILLARS = [
  { label: "Ready Wear", icon: "shirt" },
  { label: "Raw Fabrics", icon: "thread" },
  { label: "Custom Stitching", icon: "scissors" },
  { label: "Alterations", icon: "ruler" },
];

/* -------------------------------------------------------------------------
   SMALL SHARED PIECES
   ------------------------------------------------------------------------- */
function Eyebrow({ children }) {
  return <p className="zb-eyebrow">{children}</p>;
}

function Button({ children, variant = "primary", as: Tag = "button", ...rest }) {
  return (
    <Tag className={`zb-btn zb-btn--${variant}`} {...rest}>
      {children}
    </Tag>
  );
}

function StitchingAddOn({ productId }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("standard");
  const [size, setSize] = useState("M");
  return (
    <div className="zb-addon">
      <label className="zb-addon__toggle">
        <input type="checkbox" checked={open} onChange={() => setOpen((o) => !o)} />
        <span>Add Custom Stitching by Zubeda</span>
      </label>
      {open && (
        <div className="zb-addon__panel">
          <div className="zb-addon__mode">
            <button
              type="button"
              className={mode === "standard" ? "is-active" : ""}
              onClick={() => setMode("standard")}
            >
              Standard size
            </button>
            <button
              type="button"
              className={mode === "custom" ? "is-active" : ""}
              onClick={() => setMode("custom")}
            >
              Custom measurements
            </button>
          </div>
          {mode === "standard" ? (
            <div className="zb-addon__sizes">
              {["S", "M", "L", "XL"].map((s) => (
                <button
                  key={s}
                  type="button"
                  className={size === s ? "is-active" : ""}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <div className="zb-addon__fields">
              {["Chest", "Waist", "Hips", "Length", "Sleeves", "Shoulder"].map((f) => (
                <label key={f}>
                  {f}
                  <input type="number" min="0" step="0.5" placeholder="in" aria-label={`${f} in inches for ${productId}`} />
                </label>
              ))}
            </div>
          )}
          <p className="zb-addon__note">+ $16 fixed tailoring fee, added at checkout.</p>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <Reveal as="article" className="zb-card">
      <div className="zb-card__media">
        <Swatch pattern={product.pattern} icon={product.icon} />
        {product.unstitched && <span className="zb-tag">Unstitched</span>}
      </div>
      <div className="zb-card__body">
        <div className="zb-card__row zb-card__row--top">
          <h3>{product.category}</h3>
          <button type="button" className="zb-iconbtn" onClick={() => onAdd(product.name)} aria-label={`Add ${product.name} to bag`}>
            <Icon name="cart" size={17} />
          </button>
        </div>
        <p className="zb-card__name">{product.name}</p>
        <div className="zb-card__row">
          <span className="zb-price">${product.price}</span>
        </div>
        {product.unstitched && <StitchingAddOn productId={product.id} />}
      </div>
    </Reveal>
  );
}

function FabricCard({ fabric }) {
  const [yards, setYards] = useState(1);
  return (
    <Reveal as="article" className="zb-card zb-card--fabric">
      <div className="zb-card__media">
        <Swatch pattern={fabric.pattern} />
      </div>
      <div className="zb-card__body">
        <h3>{fabric.name}</h3>
        <p className="zb-card__note">{fabric.note}</p>
        <div className="zb-card__row">
          <span className="zb-price">${fabric.price}/yd</span>
        </div>
        <div className="zb-yard">
          <span>Yards</span>
          <div className="zb-yard__stepper">
            <button type="button" onClick={() => setYards((y) => Math.max(1, y - 0.5))} aria-label="Decrease yards">
              –
            </button>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={yards}
              onChange={(e) => setYards(Math.max(0.5, Number(e.target.value) || 0.5))}
              aria-label={`Yards of ${fabric.name}`}
            />
            <button type="button" onClick={() => setYards((y) => y + 0.5)} aria-label="Increase yards">
              +
            </button>
          </div>
          <span className="zb-yard__total">${(yards * fabric.price).toFixed(2)}</span>
        </div>
      </div>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------
   HEADER — two-row header (brand/utility row, then a full-width nav row)
   ------------------------------------------------------------------------- */
function Header({ page, goTo, cartCount }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (link) => {
    goTo(link.page, link.filter);
    setDrawerOpen(false);
  };

  return (
    <>
      <div className="zb-announce">
        Complimentary design consultation on every custom stitching order this month.
      </div>
      <header className="zb-header">
        <div className="zb-header__top">
          <button className="zb-burger" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={22} />
          </button>

          <a
            className="zb-logo"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              goTo("home");
            }}
          >
            <span className="zb-logo__mark">Zubeda</span>
            <span className="zb-logo__tag">Fabrics &amp; Stitching</span>
          </a>

          <div className="zb-header__actions">
            <button type="button" className="zb-iconbtn" aria-label="Search">
              <Icon name="search" size={19} />
            </button>
            <button type="button" className="zb-iconbtn" aria-label="Account">
              <Icon name="user" size={19} />
            </button>
            <button type="button" className="zb-iconbtn zb-iconbtn--cart" aria-label="Cart">
              <Icon name="cart" size={19} />
              {cartCount > 0 && <span className="zb-cartcount">{cartCount}</span>}
            </button>
            <Button variant="primary" onClick={() => goTo("custom-stitching")}>
              Request Quote
            </Button>
          </div>
        </div>

        <nav className="zb-nav" aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label} className={link.children ? "has-children" : ""}>
                <button
                  type="button"
                  className={page === link.page ? "is-active" : ""}
                  onClick={() => handleNav(link)}
                >
                  {link.label}
                  {link.children && <Icon name="chevron-down" size={13} />}
                </button>
                {link.children && (
                  <ul className="zb-dropdown">
                    {link.children.map((c) => (
                      <li key={c}>
                        <button type="button" onClick={() => handleNav(link)}>
                          {c}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className={`zb-drawer ${drawerOpen ? "is-open" : ""}`}>
        <div className="zb-drawer__panel">
          <div className="zb-drawer__head">
            <span className="zb-logo__mark">Zubeda</span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="zb-iconbtn">
              <Icon name="close" size={20} />
            </button>
          </div>
          <ul className="zb-drawer__list">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <li key={link.label}>
                  <details>
                    <summary>{link.label}</summary>
                    <ul>
                      {link.children.map((c) => (
                        <li key={c}>
                          <button type="button" onClick={() => handleNav(link)}>
                            {c}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={link.label}>
                  <button type="button" onClick={() => handleNav(link)}>
                    {link.label}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>
        <div className="zb-drawer__scrim" onClick={() => setDrawerOpen(false)} />
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------
   HOME PAGE
   ------------------------------------------------------------------------- */
function HomePage({ goTo, onAdd }) {
  return (
    <>
      <section className="zb-hero">
        <div className="zb-hero__main">
          <Swatch pattern="hero-a" />
          <span className="zb-hero__badge">Traditional Elegance</span>
          <div className="zb-hero__copy">
            <h1>
              Stitched, Unstitched
              <br />&amp; Raw Fabrics
            </h1>
            <div className="zb-hero__actions">
              <Button variant="primary" onClick={() => goTo("shop")}>
                Shop Now
              </Button>
              <Button variant="ghost" onClick={() => goTo("custom-stitching")}>
                Custom Stitching
              </Button>
            </div>
          </div>
        </div>
        <div className="zb-hero__stack">
          <div className="zb-swatch zb-swatch--hero-b">
            <span className="zb-swatch__sheen" />
          </div>
          <div className="zb-swatch zb-swatch--hero-c">
            <span className="zb-swatch__sheen" />
          </div>
        </div>
      </section>

      <StitchDivider tone="gold" />

      <Reveal as="section" className="zb-pillars">
        {VALUE_PILLARS.map((p) => (
          <div className="zb-pillar" key={p.label}>
            <Icon name={p.icon} size={22} />
            <span>{p.label}</span>
          </div>
        ))}
      </Reveal>

      <Reveal as="section" className="zb-section" id="collections">
        <div className="zb-section__head">
          <h2>Our Signature Collections</h2>
          <p className="zb-section__lead">
            Stitched suits, shawls, and the traditional handcraft Zubeda is known for —
            Chunri, Mukesh and Gotta work, made to order.
          </p>
        </div>
        <div className="zb-grid">
          {PRODUCTS.map((p) => (
            <ProductCard product={p} key={p.id} onAdd={onAdd} />
          ))}
        </div>
        <div className="zb-section__foot">
          <Button variant="outline" onClick={() => goTo("shop")}>
            View full shop
          </Button>
        </div>
      </Reveal>

      <StitchDivider tone="gold" />

      <Reveal as="section" className="zb-section zb-quickshop">
        <div className="zb-quickshop__grid">
          {QUICK_CATEGORIES.map((c) => (
            <button key={c.id} className="zb-quickcard" onClick={() => goTo("shop", c.filter)}>
              <Swatch pattern={c.pattern} icon={c.icon} />
              <div className="zb-quickcard__body">
                <h3>{c.title}</h3>
                <span className="zb-price">${c.from}</span>
              </div>
            </button>
          ))}
        </div>
        <aside className="zb-fabricside">
          <Eyebrow>Raw Material Fabrics</Eyebrow>
          <h3>Raw Material Fabrics</h3>
          <ul>
            {FABRICS.map((f) => (
              <li key={f.id}>{f.name}</li>
            ))}
          </ul>
          <Button variant="primary" onClick={() => goTo("shop", "Fabrics")}>
            Shop Fabrics by Yard
          </Button>
        </aside>
      </Reveal>

      <Reveal as="section" className="zb-section zb-section--dark">
        <div className="zb-section__head">
          <h2>Our Specialty Services</h2>
          <p className="zb-section__lead">
            Two ways to make it yours — stitched from scratch, or altered to fit what you
            already own.
          </p>
        </div>
        <div className="zb-services">
          <div className="zb-servicecard">
            <h3>Custom Stitching</h3>
            <div className="zb-servicecard__icons">
              {CUSTOM_STEPS.map((s) => (
                <div key={s.title} className="zb-servicecard__iconitem">
                  <Icon name={s.icon} size={22} />
                  <span>{s.title}</span>
                </div>
              ))}
            </div>
            <ol>
              {CUSTOM_STEPS.map((s, i) => (
                <li key={s.title}>
                  <span>{i + 1}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button variant="primary" onClick={() => goTo("custom-stitching")}>
              Shop Now
            </Button>
          </div>
          <div className="zb-servicecard">
            <h3>Alteration Service</h3>
            <div className="zb-servicecard__icons">
              {ALTERATION_STEPS.map((s) => (
                <div key={s.title} className="zb-servicecard__iconitem">
                  <Icon name={s.icon} size={22} />
                  <span>{s.title}</span>
                </div>
              ))}
            </div>
            <ol>
              {ALTERATION_STEPS.map((s, i) => (
                <li key={s.title}>
                  <span>{i + 1}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button variant="primary" onClick={() => goTo("custom-stitching")}>
              Shop Now
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="zb-section zb-story">
        <div className="zb-story__media">
          <Swatch pattern="crafts" />
        </div>
        <div className="zb-story__text">
          <Eyebrow>From the atelier</Eyebrow>
          <h2>Heritage crafts, made for how you actually dress today</h2>
          <p>
            Zubeda began as a small fabric counter before it became a full atelier.
            The Mukesh and Gotta work you see here is still done by hand, by artisans we've
            worked with for years — it's just paired now with a fit process built for people
            ordering from their phones instead of visiting in person.
          </p>
          <button className="zb-textlink" onClick={() => goTo("about")}>
            Read our story <Icon name="arrow-right" size={15} />
          </button>
        </div>
      </Reveal>
    </>
  );
}

/* -------------------------------------------------------------------------
   SHOP PAGE
   ------------------------------------------------------------------------- */
function ShopPage({ initialFilter, onAdd }) {
  const categories = ["All", "Stitched Suits", "Unstitched", "Shawls", "Chunri & Mukesh", "Gotta Work"];
  const [tab, setTab] = useState("apparel");
  const [filter, setFilter] = useState(initialFilter && categories.includes(initialFilter) ? initialFilter : "All");

  useEffect(() => {
    if (initialFilter === "Fabrics") setTab("fabrics");
    else if (initialFilter) {
      setTab("apparel");
      setFilter(categories.includes(initialFilter) ? initialFilter : "All");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFilter]);

  const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section className="zb-section zb-shop">
      <div className="zb-section__head">
        <Eyebrow>The Inventory Hub</Eyebrow>
        <h2>Shop the full collection</h2>
        <p className="zb-section__lead">
          Two branches, one checkout: finished apparel and craft-work, or raw fabric sold by
          the yard for anyone cutting and designing their own.
        </p>
      </div>

      <div className="zb-tabs" role="tablist">
        <button role="tab" className={tab === "apparel" ? "is-active" : ""} onClick={() => setTab("apparel")}>
          Finished Apparel &amp; Collections
        </button>
        <button role="tab" className={tab === "fabrics" ? "is-active" : ""} onClick={() => setTab("fabrics")}>
          Raw Material &amp; Fabrics
        </button>
      </div>

      {tab === "apparel" ? (
        <>
          <div className="zb-filters">
            {categories.map((c) => (
              <button key={c} className={filter === c ? "is-active" : ""} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="zb-grid">
            {filtered.map((p) => (
              <ProductCard product={p} key={p.id} onAdd={onAdd} />
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="zb-shop__note">
            Fabrics are sold <strong>per yard</strong> — set the length you need on each card.
          </p>
          <div className="zb-grid zb-grid--fabric">
            {FABRICS.map((f) => (
              <FabricCard fabric={f} key={f.id} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------
   CUSTOM STITCHING & ALTERATION PAGE
   ------------------------------------------------------------------------- */
function CustomStitchingPage() {
  const [sizeMode, setSizeMode] = useState("standard");
  const [size, setSize] = useState("M");
  const [style, setStyle] = useState("A-Line");
  const [submitted, setSubmitted] = useState(false);

  const [altStyle, setAltStyle] = useState("Kurta");
  const [altNote, setAltNote] = useState("");
  const [altSubmitted, setAltSubmitted] = useState(false);

  return (
    <>
      <section className="zb-section zb-bespoke-hero">
        <Eyebrow>Bespoke UX</Eyebrow>
        <h2>Custom Stitching &amp; Alteration</h2>
        <p className="zb-section__lead">
          Remote bespoke tailoring, built for people ordering fabric or garments without
          ever stepping into the atelier.
        </p>
        <div className="zb-journey">
          {CUSTOM_STEPS.map((s, i) => (
            <div key={s.title} className="zb-journey__step">
              <span className="zb-journey__num">{i + 1}</span>
              <div>
                <strong>{s.title}</strong>
                <p>{s.desc}</p>
              </div>
              {i < CUSTOM_STEPS.length - 1 && <Icon name="arrow-right" size={16} className="zb-journey__arrow" />}
            </div>
          ))}
        </div>
      </section>

      <Reveal as="section" className="zb-section zb-section--soft zb-form-wrap">
        <div className="zb-formcard">
          <h3>Measurement Interface</h3>
          <p>Pick a standard size, or open custom fields for an exact fit.</p>

          <div className="zb-addon__mode zb-formcard__mode">
            <button className={sizeMode === "standard" ? "is-active" : ""} onClick={() => setSizeMode("standard")}>
              Standard Size
            </button>
            <button className={sizeMode === "custom" ? "is-active" : ""} onClick={() => setSizeMode("custom")}>
              Custom Measurements
            </button>
          </div>

          <label className="zb-formcard__label">
            Style silhouette
            <select value={style} onChange={(e) => setStyle(e.target.value)}>
              {["A-Line", "Straight Shirt", "Shalwar", "Trouser"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          {sizeMode === "standard" ? (
            <div className="zb-addon__sizes zb-formcard__sizes">
              {["S", "M", "L", "XL"].map((s) => (
                <button key={s} className={size === s ? "is-active" : ""} onClick={() => setSize(s)} type="button">
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <div className="zb-addon__fields zb-formcard__fields">
              {["Chest", "Waist", "Hips", "Length", "Sleeves", "Shoulder"].map((f) => (
                <label key={f}>
                  {f}
                  <input type="number" min="0" step="0.5" placeholder="in" />
                </label>
              ))}
            </div>
          )}

          <Button
            variant="primary"
            onClick={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            Submit Measurements
          </Button>
          {submitted && (
            <p className="zb-formcard__success">
              <Icon name="check" size={15} /> Measurements received — we'll confirm fabric and fit by WhatsApp.
            </p>
          )}
        </div>

        <div className="zb-formcard">
          <h3>Alteration Intake</h3>
          <p>Tell us what needs changing — we'll quote before any work begins.</p>

          <label className="zb-formcard__label">
            Garment style
            <select value={altStyle} onChange={(e) => setAltStyle(e.target.value)}>
              {["Kurta", "Shalwar Kameez", "Shawl / Dupatta", "Bridal Wear", "Other"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="zb-formcard__label">
            What needs altering?
            <textarea
              rows={4}
              value={altNote}
              onChange={(e) => setAltNote(e.target.value)}
              placeholder="e.g. Take in the waist by 1.5 inches, shorten sleeves by 2 inches"
            />
          </label>

          <label className="zb-formcard__label">
            Pickup date
            <input type="date" />
          </label>

          <button type="button" className="zb-upload">
            <Icon name="upload" size={17} /> Upload reference photo (optional)
          </button>

          <Button
            variant="primary"
            onClick={(e) => {
              e.preventDefault();
              setAltSubmitted(true);
            }}
          >
            Request Quote
          </Button>
          {altSubmitted && (
            <p className="zb-formcard__success">
              <Icon name="check" size={15} /> Request sent — expect a quote within one business day.
            </p>
          )}
        </div>
      </Reveal>
    </>
  );
}

/* -------------------------------------------------------------------------
   ABOUT & CONTACT PAGE
   ------------------------------------------------------------------------- */
function AboutPage() {
  return (
    <>
      <Reveal as="section" className="zb-section zb-story">
        <div className="zb-story__media">
          <Swatch pattern="premium" />
        </div>
        <div className="zb-story__text">
          <Eyebrow>Brand Story</Eyebrow>
          <h2>Preserving artisanal heritage, one order at a time</h2>
          <p>
            Zubeda works with the same Chunri, Mukesh and Gotta artisans who supplied
            our very first fabric counter. As the shelves grew into raw silks, chiffons and
            crinkles sold by the yard, and then into a full custom-stitching and alteration
            service, the goal stayed the same: keep the handcraft intact, and make it easy
            to order — for a boutique curator sourcing silk by the yard, or a bride who
            needs one Gotta-work piece altered by Friday.
          </p>
        </div>
      </Reveal>

      <StitchDivider tone="gold" />

      <Reveal as="section" className="zb-section zb-contact">
        <div className="zb-contact__info">
          <Eyebrow>Contact Us</Eyebrow>
          <h2>Talk to the atelier</h2>
          <ul className="zb-contact__list">
            <li>
              <Icon name="phone" size={18} /> +92 913 788 7124
            </li>
            <li>
              <Icon name="mail" size={18} /> hello@zubeda.com
            </li>
            <li>
              <Icon name="pin" size={18} /> Liberty Market, Gulberg III, Lahore, Pakistan
            </li>
          </ul>
          <p className="zb-contact__hours">Mon – Sat, 11 AM – 8 PM · Closed Sundays</p>
          <div className="zb-social">
            <a href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              <Icon name="instagram" size={19} />
            </a>
            <a href="#" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
              <Icon name="facebook" size={19} />
            </a>
            <a href="#" aria-label="WhatsApp" onClick={(e) => e.preventDefault()}>
              <Icon name="whatsapp" size={19} />
            </a>
          </div>
        </div>
        <div className="zb-contact__map" role="img" aria-label="Map showing Zubeda's Lahore location">
          <iframe
            title="Zubeda location"
            src="https://www.google.com/maps?q=Liberty+Market+Gulberg+Lahore&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </>
  );
}

/* -------------------------------------------------------------------------
   FOOTER
   ------------------------------------------------------------------------- */
function Footer({ goTo }) {
  return (
    <footer className="zb-footer">
      <div className="zb-footer__grid">
        <div className="zb-footer__brand">
          <span className="zb-logo__mark">Zubeda</span>
          <p>Stitched, unstitched, and raw fabrics — tailored around you.</p>
          <div className="zb-social">
            <a href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              <Icon name="instagram" size={18} />
            </a>
            <a href="#" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
              <Icon name="facebook" size={18} />
            </a>
          </div>
        </div>
        <div>
          <h4>Product</h4>
          <ul>
            <li>
              <button onClick={() => goTo("home")}>Home</button>
            </li>
            <li>
              <button onClick={() => goTo("shop", "Stitched Suits")}>Ready-to-Wear</button>
            </li>
            <li>
              <button onClick={() => goTo("shop", "Fabrics")}>Fabrics by the Yard</button>
            </li>
          </ul>
        </div>
        <div>
          <h4>Links</h4>
          <ul>
            <li>
              <button onClick={() => goTo("custom-stitching")}>Custom Stitching</button>
            </li>
            <li>
              <button onClick={() => goTo("custom-stitching")}>Alterations</button>
            </li>
            <li>
              <button onClick={() => goTo("about")}>About Us</button>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>
              <Icon name="phone" size={15} /> +92 913 788 7124
            </li>
            <li>
              <Icon name="mail" size={15} /> hello@zubeda.com
            </li>
            <li>
              <Icon name="pin" size={15} /> Gulberg III, Lahore
            </li>
          </ul>
        </div>
      </div>
      <div className="zb-footer__bottom">
        <span>© {new Date().getFullYear()} Zubeda. All rights reserved.</span>
        <span>Made with care, thread by thread.</span>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------
   APP
   ------------------------------------------------------------------------- */
export default function App() {
  const [page, setPage] = useState("home");
  const [shopFilter, setShopFilter] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");

  const goTo = (nextPage, filter = null) => {
    setPage(nextPage);
    setShopFilter(filter);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAdd = (name) => {
    setCartCount((c) => c + 1);
    setToast(`Added "${name}" to your bag`);
    window.clearTimeout(handleAdd._t);
    handleAdd._t = window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <div className="zb-root" id="top">
      <style>{CSS}</style>

      <Header page={page} goTo={goTo} cartCount={cartCount} />

      <main>
        {page === "home" && <HomePage goTo={goTo} onAdd={handleAdd} />}
        {page === "shop" && <ShopPage initialFilter={shopFilter} onAdd={handleAdd} />}
        {page === "custom-stitching" && <CustomStitchingPage />}
        {page === "about" && <AboutPage />}
      </main>

      <Footer goTo={goTo} />

      <a
        className="zb-whatsapp"
        href="https://wa.me/923000000000"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp for a design consultation"
      >
        <Icon name="whatsapp" size={24} />
        <span>Design Consultation</span>
      </a>

      <div className={`zb-toast ${toast ? "is-visible" : ""}`} role="status" aria-live="polite">
        <Icon name="check" size={15} /> {toast}
      </div>
    </div>
  );
}

/* =========================================================================
   CSS — self-contained, no Tailwind required
   Palette pulled from brand board: #8E793E (deep gold), #AD974F (light
   gold), #231F20 (charcoal ink), #EAEAEA (soft grey) — set on a white base.
   ========================================================================= */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Jost:wght@300;400;500;600&display=swap');

.zb-root{
  --bg:#ffffff; --bg-alt:#eaeaea; --panel:#ffffff;
  --ink:#231f20; --ink-soft:#645f57;
  --line:#e2ded7;
  --gold-deep:#8e793e; --gold:#ad974f; --gold-soft:#f2ead6;
  --ink-2:#3a332c;
  --radius:3px;
  --shadow:0 14px 34px rgba(35,31,32,0.10);
  --font-d:'Cormorant Garamond', Georgia, serif;
  --font-b:'Jost','Helvetica Neue',Arial,sans-serif;
  background:var(--bg); color:var(--ink); font-family:var(--font-b);
  font-weight:300; -webkit-font-smoothing:antialiased; scroll-behavior:smooth;
  overflow-x:hidden;
}
.zb-root *{ box-sizing:border-box; }
.zb-root h1,.zb-root h2,.zb-root h3{ font-family:var(--font-d); font-weight:600; color:var(--ink); margin:0 0 .4em; letter-spacing:.01em; }
.zb-root p{ margin:0 0 1em; color:var(--ink-soft); line-height:1.7; font-weight:300; }
.zb-root ul{ list-style:none; margin:0; padding:0; }
.zb-root button{ font-family:var(--font-b); cursor:pointer; background:none; border:none; color:inherit; }
.zb-root a{ color:inherit; text-decoration:none; }
.zb-root input,.zb-root select,.zb-root textarea{ font-family:var(--font-b); font-size:.92rem; }
.zb-icon{ display:block; flex-shrink:0; }

/* ---- layout helpers ---- */
.zb-section{ max-width:1180px; margin:0 auto; padding:76px 24px; }
.zb-section--soft{ background:var(--bg-alt); max-width:none; padding-left:0; padding-right:0; }
.zb-section--soft > *{ max-width:1180px; margin-left:auto; margin-right:auto; padding-left:24px; padding-right:24px; }
.zb-section--dark{ background:var(--ink); max-width:none; padding-left:0; padding-right:0; color:#f6f3ec; }
.zb-section--dark > *{ max-width:1180px; margin-left:auto; margin-right:auto; padding-left:24px; padding-right:24px; }
.zb-section--dark h2,.zb-section--dark h3,.zb-section--dark strong{ color:#f8f6ef; }
.zb-section--dark p{ color:#c9c2b4; }
.zb-section__head{ max-width:640px; margin-bottom:40px; text-align:center; margin-left:auto; margin-right:auto; }
.zb-section--dark .zb-section__head{ max-width:640px; }
.zb-section__head h2{ font-size:clamp(1.7rem,3vw,2.4rem); }
.zb-section__lead{ font-size:1.02rem; }
.zb-section__foot{ display:flex; justify-content:center; margin-top:42px; }
.zb-eyebrow{ font-family:var(--font-b); text-transform:uppercase; letter-spacing:.18em; font-size:.72rem; color:var(--gold-deep); font-weight:500; margin:0 0 .8em; }
.zb-section--dark .zb-eyebrow{ color:var(--gold); }

/* ---- reveal animation ---- */
.reveal{ opacity:0; transform:translateY(26px); transition:opacity .7s ease, transform .7s ease; }
.reveal.is-visible{ opacity:1; transform:none; }
@media (prefers-reduced-motion: reduce){ .reveal{ opacity:1; transform:none; transition:none; } }

/* ---- buttons ---- */
.zb-btn{ font-size:.8rem; letter-spacing:.06em; text-transform:uppercase; padding:14px 26px; border-radius:var(--radius); font-weight:500; transition:all .25s ease; display:inline-flex; align-items:center; gap:8px; white-space:nowrap; }
.zb-btn--primary{ background:var(--ink); color:#fff; }
.zb-btn--primary:hover{ background:var(--gold-deep); transform:translateY(-1px); }
.zb-btn--outline{ background:transparent; color:var(--ink); border:1px solid var(--ink); }
.zb-btn--outline:hover{ background:var(--ink); color:#fff; }
.zb-btn--ghost{ background:#fff; color:var(--ink); border:1px solid #fff; }
.zb-btn--ghost:hover{ background:transparent; color:#fff; }
.zb-section--dark .zb-btn--outline{ color:#f4efe4; border-color:#8b8071; }
.zb-textlink{ display:inline-flex; align-items:center; gap:6px; color:var(--gold-deep); font-weight:500; font-size:.92rem; border-bottom:1px solid transparent; }
.zb-textlink:hover{ border-color:var(--gold-deep); }
.zb-iconbtn{ width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center; border-radius:50%; position:relative; transition:background .2s ease; }
.zb-iconbtn:hover{ background:var(--bg-alt); }
.zb-cartcount{ position:absolute; top:-2px; right:-2px; background:var(--gold-deep); color:#fff; font-size:.62rem; width:16px; height:16px; border-radius:50%; display:flex; align-items:center; justify-content:center; }
:focus-visible{ outline:2px solid var(--gold); outline-offset:2px; }

/* ---- announcement + header ---- */
.zb-announce{ background:var(--ink); color:var(--gold-soft); text-align:center; font-size:.74rem; letter-spacing:.06em; padding:8px 16px; text-transform:uppercase; }
.zb-header{ position:sticky; top:0; z-index:40; background:rgba(255,255,255,.94); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.zb-header__top{ max-width:1280px; margin:0 auto; padding:16px 24px; display:flex; align-items:center; gap:22px; }
.zb-logo{ display:flex; flex-direction:column; line-height:1; margin-right:auto; }
.zb-logo__mark{ font-family:var(--font-d); font-size:1.6rem; font-weight:700; color:var(--gold-deep); }
.zb-logo__tag{ font-size:.62rem; letter-spacing:.18em; text-transform:uppercase; color:var(--ink-soft); margin-top:3px; }
.zb-burger{ display:none; }
.zb-header__actions{ display:flex; align-items:center; gap:6px; }
.zb-header__actions .zb-btn{ margin-left:10px; }
.zb-nav{ border-top:1px solid var(--line); background:#fff; }
.zb-nav ul{ max-width:1280px; margin:0 auto; padding:0 24px; display:flex; gap:26px; justify-content:center; flex-wrap:wrap; }
.zb-nav li{ position:relative; }
.zb-nav button{ font-size:.82rem; letter-spacing:.02em; padding:12px 2px; display:flex; align-items:center; gap:4px; color:var(--ink); border-bottom:2px solid transparent; transition:border-color .2s, color .2s; }
.zb-nav button:hover, .zb-nav button.is-active{ color:var(--gold-deep); border-color:var(--gold-deep); }
.zb-dropdown{ position:absolute; top:100%; left:-10px; background:var(--panel); box-shadow:var(--shadow); border:1px solid var(--line); border-radius:var(--radius); padding:8px; min-width:190px; opacity:0; visibility:hidden; transform:translateY(6px); transition:all .18s ease; z-index:5; }
.zb-nav li.has-children:hover .zb-dropdown, .zb-nav li.has-children:focus-within .zb-dropdown{ opacity:1; visibility:visible; transform:none; }
.zb-dropdown button{ display:block; width:100%; text-align:left; padding:8px 10px; font-size:.8rem; border-radius:2px; border:none; }
.zb-dropdown button:hover{ background:var(--bg-alt); }

/* ---- mobile drawer ---- */
.zb-drawer{ position:fixed; inset:0; z-index:60; visibility:hidden; }
.zb-drawer.is-open{ visibility:visible; }
.zb-drawer__scrim{ position:absolute; inset:0; background:rgba(20,17,14,.4); opacity:0; transition:opacity .25s ease; }
.zb-drawer.is-open .zb-drawer__scrim{ opacity:1; }
.zb-drawer__panel{ position:absolute; top:0; left:0; bottom:0; width:82%; max-width:340px; background:var(--panel); transform:translateX(-100%); transition:transform .3s ease; padding:22px; overflow-y:auto; }
.zb-drawer.is-open .zb-drawer__panel{ transform:translateX(0); }
.zb-drawer__head{ display:flex; justify-content:space-between; align-items:center; margin-bottom:26px; }
.zb-drawer__list > li{ border-bottom:1px solid var(--line); }
.zb-drawer__list > li > button{ width:100%; text-align:left; padding:14px 2px; font-size:.95rem; }
.zb-drawer__list details summary{ padding:14px 2px; font-size:.95rem; cursor:pointer; list-style:none; }
.zb-drawer__list details summary::-webkit-details-marker{ display:none; }
.zb-drawer__list details ul{ padding-bottom:10px; }
.zb-drawer__list details button{ padding:8px 2px 8px 14px; font-size:.85rem; color:var(--ink-soft); display:block; width:100%; text-align:left; }

/* ---- stitch divider (signature motif) ---- */
.zb-stitch{ max-width:1180px; margin:0 auto; padding:0 24px; color:var(--gold); }
.zb-stitch svg{ width:100%; height:12px; display:block; }

/* ---- hero (matches wireframe: big image w/ overlay text + badge, two stacked side images) ---- */
.zb-hero{ max-width:1280px; margin:0 auto; padding:40px 24px 0; display:grid; grid-template-columns:1.6fr 1fr; gap:14px; height:460px; }
.zb-hero__main{ position:relative; border-radius:var(--radius); overflow:hidden; }
.zb-hero__main .zb-swatch{ position:absolute; inset:0; border-radius:0; }
.zb-hero__badge{ position:absolute; left:0; bottom:0; background:#fff; color:var(--ink); font-family:var(--font-b); font-size:.78rem; letter-spacing:.04em; padding:12px 22px; z-index:3; font-weight:500; }
.zb-hero__copy{ position:absolute; inset:0; z-index:3; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:24px; }
.zb-hero__copy h1{ color:#fff; font-size:clamp(1.9rem,3.6vw,2.9rem); line-height:1.14; text-shadow:0 2px 18px rgba(0,0,0,.35); }
.zb-hero__actions{ display:flex; gap:14px; margin-top:10px; flex-wrap:wrap; justify-content:center; }
.zb-hero__stack{ display:grid; grid-template-rows:1fr 1fr; gap:14px; height:100%; }
.zb-hero__stack .zb-swatch{ height:100%; }

/* ---- pillars ---- */
.zb-pillars{ max-width:1000px; margin:14px auto 0; padding:30px 24px; display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }
.zb-pillar{ display:flex; flex-direction:column; align-items:center; gap:10px; text-align:center; color:var(--gold-deep); padding:18px 10px; border:1px solid var(--line); border-radius:var(--radius); background:var(--panel); }
.zb-pillar span{ font-family:var(--font-b); font-size:.78rem; letter-spacing:.05em; text-transform:uppercase; color:var(--ink); }

/* ---- product grid / cards ---- */
.zb-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:22px; }
.zb-grid--fabric{ grid-template-columns:repeat(3,1fr); }
.zb-card{ background:var(--panel); border:1px solid var(--line); border-radius:var(--radius); overflow:hidden; display:flex; flex-direction:column; transition:transform .25s ease, box-shadow .25s ease; }
.zb-card:hover{ transform:translateY(-4px); box-shadow:var(--shadow); }
.zb-card__media{ position:relative; }
.zb-card__media .zb-swatch{ height:210px; border-radius:0; }
.zb-tag{ position:absolute; top:10px; left:10px; background:var(--ink); color:#fff; font-size:.62rem; letter-spacing:.07em; text-transform:uppercase; padding:4px 9px; border-radius:2px; }
.zb-card__body{ padding:16px 16px 18px; display:flex; flex-direction:column; gap:4px; }
.zb-card__row{ display:flex; align-items:center; justify-content:space-between; margin-top:2px; }
.zb-card__row--top h3{ font-size:1rem; margin:0; }
.zb-card__name{ font-size:.78rem; color:var(--ink-soft); margin:0 0 6px; }
.zb-card__note{ font-size:.82rem; margin-bottom:8px; }
.zb-price{ font-family:var(--font-d); font-size:1.15rem; font-weight:600; color:var(--gold-deep); }

/* ---- stitching add-on ---- */
.zb-addon{ margin-top:12px; border-top:1px dashed var(--line); padding-top:10px; }
.zb-addon__toggle{ display:flex; align-items:center; gap:8px; font-size:.8rem; color:var(--ink); cursor:pointer; }
.zb-addon__panel{ margin-top:10px; background:var(--bg-alt); border-radius:2px; padding:12px; }
.zb-addon__mode{ display:flex; gap:6px; margin-bottom:10px; }
.zb-addon__mode button{ flex:1; font-size:.72rem; padding:7px 6px; border:1px solid var(--line); border-radius:2px; background:#fff; text-transform:uppercase; letter-spacing:.03em; }
.zb-addon__mode button.is-active{ background:var(--ink); color:#fff; border-color:var(--ink); }
.zb-addon__sizes{ display:flex; gap:6px; }
.zb-addon__sizes button{ width:36px; height:32px; border:1px solid var(--line); background:#fff; border-radius:2px; font-size:.78rem; }
.zb-addon__sizes button.is-active{ background:var(--ink); color:#fff; border-color:var(--ink); }
.zb-addon__fields{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.zb-addon__fields label{ font-size:.68rem; color:var(--ink-soft); display:flex; flex-direction:column; gap:3px; }
.zb-addon__fields input{ border:1px solid var(--line); border-radius:2px; padding:6px 8px; }
.zb-addon__note{ font-size:.72rem; margin:8px 0 0; color:var(--ink-soft); }

/* ---- quick-shop / raw material fabrics section (matches wireframe row 2) ---- */
.zb-quickshop{ display:grid; grid-template-columns:2.1fr 1fr; gap:22px; align-items:stretch; }
.zb-quickshop__grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
.zb-quickcard{ text-align:left; border:1px solid var(--line); border-radius:var(--radius); overflow:hidden; background:var(--panel); transition:transform .25s ease, box-shadow .25s ease; display:flex; flex-direction:column; }
.zb-quickcard:hover{ transform:translateY(-4px); box-shadow:var(--shadow); }
.zb-quickcard .zb-swatch{ height:260px; border-radius:0; }
.zb-quickcard__body{ padding:14px 16px 18px; display:flex; align-items:center; justify-content:space-between; }
.zb-quickcard__body h3{ font-size:.98rem; margin:0; }
.zb-fabricside{ background:var(--ink); color:#f4efe4; border-radius:var(--radius); padding:28px 24px; display:flex; flex-direction:column; }
.zb-fabricside h3{ color:#fff; font-size:1.4rem; margin:2px 0 6px; }
.zb-fabricside ul{ margin:14px 0 22px; display:flex; flex-direction:column; gap:9px; }
.zb-fabricside li{ font-size:.88rem; padding-bottom:9px; border-bottom:1px solid #3a332c; color:#e9e2d3; }
.zb-fabricside .zb-btn{ margin-top:auto; }

/* ---- yard stepper ---- */
.zb-yard{ margin-top:10px; display:flex; align-items:center; gap:10px; font-size:.75rem; color:var(--ink-soft); }
.zb-yard__stepper{ display:flex; align-items:center; border:1px solid var(--line); border-radius:2px; overflow:hidden; }
.zb-yard__stepper button{ width:26px; height:28px; background:var(--bg-alt); }
.zb-yard__stepper input{ width:44px; border:none; text-align:center; padding:4px 0; }
.zb-yard__total{ margin-left:auto; font-weight:600; color:var(--gold-deep); }

/* ---- services ---- */
.zb-services{ display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.zb-servicecard{ border:1px solid #3a332c; border-radius:var(--radius); padding:30px 26px; background:#2c2724; text-align:center; }
.zb-servicecard h3{ margin:0 0 20px; font-size:1.5rem; }
.zb-servicecard__icons{ display:flex; justify-content:center; gap:24px; margin-bottom:24px; color:var(--gold); }
.zb-servicecard__iconitem{ display:flex; flex-direction:column; align-items:center; gap:8px; font-size:.7rem; letter-spacing:.02em; color:#e9e2d3; max-width:80px; }
.zb-servicecard ol{ display:flex; flex-direction:column; gap:16px; margin-bottom:22px; text-align:left; }
.zb-servicecard li{ display:flex; gap:14px; align-items:flex-start; }
.zb-servicecard li span{ width:26px; height:26px; flex-shrink:0; border-radius:50%; background:var(--gold); color:#231f20; font-size:.78rem; font-weight:600; display:flex; align-items:center; justify-content:center; }
.zb-servicecard li strong{ display:block; font-size:.92rem; margin-bottom:2px; font-family:var(--font-b); font-weight:500; }
.zb-servicecard li p{ font-size:.82rem; margin:0; }
.zb-servicecard .zb-btn{ margin:0 auto; }

/* ---- story / about ---- */
.zb-story{ display:grid; grid-template-columns:1fr 1fr; gap:50px; align-items:center; }
.zb-story__media .zb-swatch{ height:340px; border-radius:var(--radius); }
.zb-story__text h2{ font-size:clamp(1.5rem,2.6vw,2rem); }

/* ---- contact ---- */
.zb-contact{ display:grid; grid-template-columns:1fr 1fr; gap:50px; align-items:center; }
.zb-contact__list{ display:flex; flex-direction:column; gap:14px; margin:18px 0; }
.zb-contact__list li{ display:flex; align-items:center; gap:10px; font-size:.92rem; }
.zb-contact__hours{ font-size:.85rem; }
.zb-social{ display:flex; gap:10px; margin-top:6px; }
.zb-social a{ width:36px; height:36px; border:1px solid var(--line); border-radius:50%; display:flex; align-items:center; justify-content:center; transition:background .2s; }
.zb-social a:hover{ background:var(--bg-alt); }
.zb-contact__map{ border-radius:var(--radius); overflow:hidden; border:1px solid var(--line); height:320px; }
.zb-contact__map iframe{ width:100%; height:100%; border:0; }

/* ---- shop page ---- */
.zb-tabs{ display:flex; gap:10px; border-bottom:1px solid var(--line); margin-bottom:24px; justify-content:center; }
.zb-tabs button{ padding:12px 4px; font-size:.85rem; letter-spacing:.02em; border-bottom:2px solid transparent; color:var(--ink-soft); }
.zb-tabs button.is-active{ color:var(--gold-deep); border-color:var(--gold-deep); }
.zb-filters{ display:flex; flex-wrap:wrap; gap:8px; margin-bottom:26px; justify-content:center; }
.zb-filters button{ padding:8px 16px; border:1px solid var(--line); border-radius:20px; font-size:.78rem; color:var(--ink-soft); }
.zb-filters button.is-active{ background:var(--ink); color:#fff; border-color:var(--ink); }
.zb-shop__note{ font-size:.85rem; margin-bottom:20px; text-align:center; }

/* ---- bespoke page ---- */
.zb-bespoke-hero{ text-align:center; max-width:900px; }
.zb-bespoke-hero .zb-section__lead{ margin:0 auto 40px; }
.zb-journey{ display:flex; align-items:flex-start; justify-content:center; gap:14px; flex-wrap:wrap; text-align:left; }
.zb-journey__step{ display:flex; align-items:flex-start; gap:10px; max-width:230px; }
.zb-journey__num{ width:28px; height:28px; border-radius:50%; background:var(--gold-deep); color:#fff; font-size:.8rem; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.zb-journey__step strong{ display:block; font-size:.92rem; margin-bottom:3px; }
.zb-journey__step p{ font-size:.8rem; margin:0; }
.zb-journey__arrow{ margin-top:6px; color:var(--gold); align-self:center; }

.zb-form-wrap{ display:grid; grid-template-columns:1fr 1fr; gap:24px; }
.zb-formcard{ background:var(--panel); border:1px solid var(--line); border-radius:var(--radius); padding:28px; display:flex; flex-direction:column; gap:6px; }
.zb-formcard h3{ font-size:1.3rem; margin-bottom:2px; }
.zb-formcard__mode{ margin:14px 0 4px; }
.zb-formcard__label{ display:flex; flex-direction:column; gap:6px; font-size:.78rem; color:var(--ink-soft); margin-top:14px; text-transform:uppercase; letter-spacing:.04em; }
.zb-formcard__label select, .zb-formcard__label textarea, .zb-formcard__label input{ text-transform:none; letter-spacing:normal; border:1px solid var(--line); border-radius:2px; padding:10px 12px; color:var(--ink); }
.zb-formcard__sizes{ margin-top:6px; }
.zb-formcard__fields{ margin-top:6px; }
.zb-upload{ display:flex; align-items:center; gap:8px; border:1px dashed var(--line); border-radius:2px; padding:12px; font-size:.82rem; color:var(--ink-soft); margin-top:16px; justify-content:center; }
.zb-upload:hover{ border-color:var(--gold-deep); color:var(--gold-deep); }
.zb-formcard .zb-btn{ margin-top:20px; align-self:flex-start; }
.zb-formcard__success{ display:flex; align-items:center; gap:6px; font-size:.8rem; color:var(--gold-deep); margin-top:10px; }

/* ---- footer ---- */
.zb-footer{ background:var(--ink); color:#c9c2b4; padding:60px 24px 0; }
.zb-footer__grid{ max-width:1180px; margin:0 auto; display:grid; grid-template-columns:1.4fr 1fr 1fr 1fr; gap:36px; padding-bottom:44px; border-bottom:1px solid #3a332c; }
.zb-footer h4{ color:#f4efe4; font-family:var(--font-b); font-size:.78rem; letter-spacing:.1em; text-transform:uppercase; font-weight:500; margin-bottom:16px; }
.zb-footer ul{ display:flex; flex-direction:column; gap:11px; font-size:.85rem; }
.zb-footer li{ display:flex; align-items:center; gap:8px; }
.zb-footer__brand .zb-logo__mark{ color:#f4efe4; }
.zb-footer__brand p{ font-size:.85rem; margin:10px 0 16px; max-width:230px; }
.zb-footer__brand .zb-social a{ border-color:#3a332c; }
.zb-footer__bottom{ max-width:1180px; margin:0 auto; padding:20px 0; display:flex; justify-content:space-between; font-size:.74rem; flex-wrap:wrap; gap:8px; }

/* ---- swatches (real photography over a palette-matched gradient fallback) ---- */
.zb-swatch{ position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; overflow:hidden; border-radius:var(--radius); color:#fff; text-align:center; }
.zb-swatch__photo{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center; z-index:0; transition:transform .6s ease; }
.zb-card:hover .zb-swatch__photo, .zb-quickcard:hover .zb-swatch__photo, .zb-catcard:hover .zb-swatch__photo{ transform:scale(1.05); }
.zb-swatch::before{ content:""; position:absolute; inset:0; z-index:1; background:linear-gradient(180deg, rgba(35,31,32,.05) 0%, rgba(35,31,32,.12) 60%, rgba(35,31,32,.45) 100%); pointer-events:none; }
.zb-swatch__label{ font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; padding:0 14px; position:relative; z-index:2; opacity:.96; text-shadow:0 1px 6px rgba(0,0,0,.5); }
.zb-swatch__icon{ position:absolute; top:12px; right:12px; z-index:2; opacity:.95; background:rgba(35,31,32,.55); backdrop-filter:blur(2px); border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; }
.zb-swatch__sheen{ position:absolute; inset:-40%; z-index:1; background:linear-gradient(115deg, transparent 40%, rgba(255,255,255,.16) 50%, transparent 60%); transform:translateX(-40%); transition:transform .8s ease; pointer-events:none; }
.zb-card:hover .zb-swatch__sheen, .zb-quickcard:hover .zb-swatch__sheen{ transform:translateX(40%); }

.zb-swatch--stitched-a{ background:repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 2px, transparent 2px 14px), linear-gradient(160deg,#8e793e,#4f4322); }
.zb-swatch--stitched-b{ background:repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 2px, transparent 2px 14px), linear-gradient(160deg,#3a332c,#231f20); }
.zb-swatch--shawl-a{ background:repeating-linear-gradient(0deg, rgba(255,255,255,.14) 0 2px, transparent 2px 16px), linear-gradient(160deg,#ad974f,#8e793e); }
.zb-swatch--shawl-b{ background:repeating-linear-gradient(0deg, rgba(255,255,255,.1) 0 2px, transparent 2px 16px), linear-gradient(160deg,#6b5a35,#3a2f1c); }
.zb-swatch--chunri{ background:radial-gradient(circle at 20% 20%, rgba(255,255,255,.5) 0 3px, transparent 4px) 0 0/22px 22px, radial-gradient(circle at 20% 20%, rgba(255,255,255,.5) 0 3px, transparent 4px) 11px 11px/22px 22px, linear-gradient(160deg,#8e793e,#4f4322); }
.zb-swatch--mukesh{ background:radial-gradient(circle at 30% 30%, rgba(238,220,170,.9) 0 2px, transparent 3px) 0 0/18px 18px, linear-gradient(160deg,#3a332c,#1c1918); }
.zb-swatch--gotta-a{ background:repeating-linear-gradient(60deg, rgba(255,255,255,.18) 0 3px, transparent 3px 12px), linear-gradient(160deg,#ad974f,#7a6832); }
.zb-swatch--gotta-b{ background:repeating-linear-gradient(-60deg, rgba(255,255,255,.18) 0 3px, transparent 3px 12px), linear-gradient(160deg,#c7ac5e,#8e793e); }
.zb-swatch--tussar{ background:repeating-linear-gradient(100deg, rgba(255,255,255,.14) 0 1.5px, transparent 1.5px 7px), linear-gradient(150deg,#c7ac5e,#8e793e); }
.zb-swatch--shamoz{ background:repeating-linear-gradient(100deg, rgba(255,255,255,.16) 0 1.5px, transparent 1.5px 7px), linear-gradient(150deg,#ad974f,#6b5a35); }
.zb-swatch--satin{ background:linear-gradient(120deg,#8e793e 0%,#3a332c 40%,#8e793e 60%,#3a332c 100%); }
.zb-swatch--chiffon{ background:radial-gradient(circle, rgba(255,255,255,.4) 0 1px, transparent 2px) 0 0/10px 10px, linear-gradient(150deg,#b6a271,#6b5a35); }
.zb-swatch--crinkle{ background:repeating-linear-gradient(72deg, rgba(255,255,255,.12) 0 2px, transparent 2px 6px), linear-gradient(150deg,#3a332c,#1c1918); }
.zb-swatch--crafts{ background:radial-gradient(circle at 25% 30%, rgba(238,220,170,.75) 0 2px, transparent 3px) 0 0/16px 16px, linear-gradient(150deg,#3a332c,#8e793e); }
.zb-swatch--premium{ background:repeating-linear-gradient(95deg, rgba(255,255,255,.14) 0 1.5px, transparent 1.5px 8px), linear-gradient(150deg,#ad974f,#3a332c); }
.zb-swatch--hero-a{ background:repeating-linear-gradient(60deg, rgba(255,255,255,.12) 0 3px, transparent 3px 12px), linear-gradient(165deg,#3a332c 0%,#231f20 55%, #8e793e 130%); }
.zb-swatch--hero-a::after{ content:""; position:absolute; inset:0; background:linear-gradient(0deg, rgba(0,0,0,.55), rgba(0,0,0,.05) 45%); z-index:1; }
.zb-swatch--hero-b{ background:linear-gradient(160deg,#3a332c,#1c1918); }
.zb-swatch--hero-c{ background:radial-gradient(circle at 25% 25%, rgba(238,220,170,.75) 0 2px, transparent 3px) 0 0/16px 16px, linear-gradient(160deg,#8e793e,#4f4322); }

/* ---- toast ---- */
.zb-toast{ position:fixed; left:50%; bottom:26px; transform:translate(-50%,20px); background:var(--ink); color:#fff; padding:12px 20px; border-radius:30px; font-size:.82rem; display:flex; align-items:center; gap:8px; opacity:0; pointer-events:none; transition:all .3s ease; z-index:80; }
.zb-toast.is-visible{ opacity:1; transform:translate(-50%,0); }

/* ---- whatsapp fab ---- */
.zb-whatsapp{ position:fixed; right:22px; bottom:22px; background:#25d366; color:#fff; display:flex; align-items:center; gap:8px; padding:13px 18px; border-radius:30px; box-shadow:0 8px 22px rgba(0,0,0,.22); font-size:.8rem; font-weight:500; z-index:50; transition:transform .2s ease; }
.zb-whatsapp:hover{ transform:translateY(-2px); }
.zb-whatsapp span{ display:none; }

/* =========================================================================
   RESPONSIVE
   ========================================================================= */
@media (max-width: 1080px){
  .zb-grid{ grid-template-columns:repeat(3,1fr); }
  .zb-quickshop{ grid-template-columns:1fr; }
  .zb-quickshop__grid{ grid-template-columns:repeat(4,1fr); }
  .zb-whatsapp span{ display:inline; }
}
@media (max-width: 900px){
  .zb-nav{ display:none; }
  .zb-burger{ display:inline-flex; align-items:center; }
  .zb-hero{ grid-template-columns:1fr; height:auto; padding-top:20px; }
  .zb-hero__main{ height:360px; }
  .zb-hero__stack{ grid-template-columns:1fr 1fr; grid-template-rows:none; height:150px; }
  .zb-pillars{ grid-template-columns:repeat(2,1fr); }
  .zb-grid{ grid-template-columns:repeat(2,1fr); }
  .zb-grid--fabric{ grid-template-columns:repeat(2,1fr); }
  .zb-quickshop__grid{ grid-template-columns:1fr 1fr; }
  .zb-services{ grid-template-columns:1fr; }
  .zb-story{ grid-template-columns:1fr; gap:26px; }
  .zb-story__media .zb-swatch{ height:240px; }
  .zb-contact{ grid-template-columns:1fr; gap:30px; }
  .zb-footer__grid{ grid-template-columns:1fr 1fr; }
  .zb-form-wrap{ grid-template-columns:1fr; }
}
@media (max-width: 620px){
  .zb-section{ padding:52px 18px; }
  .zb-header__top{ padding:12px 16px; gap:12px; }
  .zb-header__actions .zb-btn{ display:none; }
  .zb-grid{ grid-template-columns:1fr 1fr; gap:14px; }
  .zb-grid--fabric{ grid-template-columns:1fr; }
  .zb-quickshop__grid{ grid-template-columns:1fr; }
  .zb-pillars{ grid-template-columns:1fr 1fr; padding:24px 16px; }
  .zb-footer__grid{ grid-template-columns:1fr; }
  .zb-journey{ flex-direction:column; align-items:flex-start; }
  .zb-journey__arrow{ display:none; }
  .zb-whatsapp span{ display:none; }
  .zb-addon__fields{ grid-template-columns:1fr; }
  .zb-servicecard__icons{ gap:14px; }
}
`;