// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.morgan-hammond.de",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.morgan-hammond.de/","title_tag":"Live Musik & Musikveranstaltungen Wuppertal | A Morgan Hammond Thing","meta_description":"Live Musik, Jazz Events, Soulmusik und Teamevents in Wuppertal. Workshops, Gesangsworkshops und Musik Veranstaltungen mit A Morgan Hammond Thing buchen."},{"page_url":"https://www.morgan-hammond.de/termine","title_tag":"Jazz Events & Gesangsworkshops Wuppertal | A Morgan Hammond Thing","meta_description":"Aktuelle Termine für Jazz Events, Gesangsworkshops und Gospel Workshops. Musik Veranstaltungen mit Adrienne Morgan Hammond jetzt entdecken und buchen."},{"page_url":"https://www.morgan-hammond.de/dienste","title_tag":"Teamevents & Musikagentur Wuppertal | A Morgan Hammond Thing","meta_description":"Teamevents, Team Motivation, Musik Events und Gesangsworkshops in Wuppertal. Individuelle Konzepte für Firmen und Gruppen – jetzt Angebot anfragen."},{"page_url":"https://www.morgan-hammond.de/uber-uns","title_tag":"Soulmusik & Jazz Events Wuppertal | A Morgan Hammond Thing","meta_description":"Lernen Sie Adrienne Morgan Hammond kennen: Sängerin für Jazz, Soulmusik und Gospel. Musikagentur für inspirierende Events, Workshops und Teamerlebnisse."},{"page_url":"https://www.morgan-hammond.de/audio","title_tag":"Live Musik & Soulmusik Wuppertal Audio | A Morgan Hammond Thing","meta_description":"Audio Hörproben: Jazz, Soulmusik und Gospel von Adrienne Morgan Hammond. Entdecken Sie die Musik für Ihre nächsten Musik Veranstaltungen und Events."},{"page_url":"https://www.morgan-hammond.de/video","title_tag":"Gospel Workshops & Jazz Events Wuppertal | A Morgan Hammond Thing","meta_description":"Videos zu Gospel Workshops, Jazz Events und Musik Veranstaltungen mit Adrienne Morgan Hammond. Authentische Live Musik und Entertainment erleben."},{"page_url":"https://www.morgan-hammond.de/kontakt","title_tag":"Teamevents & Live Musik Wuppertal Kontakt | A Morgan Hammond Thing","meta_description":"Kontakt für Teamevents, Live Musik und Musik Veranstaltungen in Wuppertal. Fragen zu Gesangsworkshops, Gospel Workshops oder Team Motivation stellen."},{"page_url":"https://www.morgan-hammond.de/buchung","title_tag":"Teamevents & Gesangsworkshops buchen | A Morgan Hammond Thing","meta_description":"Jetzt Teamevents, Gesangsworkshops, Gospel Workshops und Musik Veranstaltungen in Wuppertal buchen. Flexible Formate für Firmen, Chöre und Gruppen."},{"page_url":"https://www.morgan-hammond.de/galerie","title_tag":"Musik Veranstaltungen & Teamevents Wuppertal Galerie | A Morgan Hammond Thing","meta_description":"Galerie unvergesslicher Musik Veranstaltungen, Jazz Events, Soulmusik und Teamevents in Wuppertal mit Adrienne Morgan Hammond."}],"keywords":["Live Musik Wuppertal","Teamevents Wuppertal","Gesangsworkshops Wuppertal","Jazz Events Wuppertal","Soulmusik Wuppertal","Gospel Workshops Wuppertal","Team Motivation Wuppertal","Musik Veranstaltungen Wuppertal","Kohlen Küche & Singen Wuppertal","Musikagentur Wuppertal"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.morgan-hammond.de/#localbusiness",
  "url": "https://www.morgan-hammond.de/",
  "name": "A Morgan Hammond Thing",
  "description": "A Morgan Hammond Thing – Ihre Unterhaltungsagentur in Wuppertal (NRW) für Workshops, Team Events, Musik-Events, Gesangsworkshops und Stimmtraining mit Adrienne Morgan Hammond. Jazz, Soul & Gospel mit Teambuilding, Cook & Sing, Tonite@Hammond's, Musik-Workshops und Your Voice Your Sound Gesangsunterricht.",
  "image": [
    "https://static.wixstatic.com/media/fdb4ee_1f2b72e374764a268a44eee8fd5a543a~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_1f2b72e374764a268a44eee8fd5a543a~mv2.jpg",
    "https://static.wixstatic.com/media/fdb4ee_6fc0c8ecefec47669d0d835595b98a43~mv2_d_5019_3353_s_4_2.jpg/v1/fill/w_107,h_71,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_6fc0c8ecefec47669d0d835595b98a43~mv2_d_5019_3353_s_4_2.jpg",
    "https://static.wixstatic.com/media/fdb4ee_f2a569190c104c02ae1fa5ab8e7c4945~mv2.jpg/v1/fill/w_160,h_106,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_f2a569190c104c02ae1fa5ab8e7c4945~mv2.jpg",
    "https://static.wixstatic.com/media/fdb4ee_c40a28f39c9a4348b212f0cca6a5b143.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/fdb4ee_c40a28f39c9a4348b212f0cca6a5b143.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/fdb4ee_c40a28f39c9a4348b212f0cca6a5b143.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/fdb4ee_c40a28f39c9a4348b212f0cca6a5b143.jpg",
  "email": "ask@morgan-hammond.net",
  "telephone": "+49 172 7528640",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Platenius Str. 24",
    "postalCode": "42105",
    "addressLocality": "Wuppertal",
    "addressCountry": "DE"
  },
  "areaServed": {
    "@type": "City",
    "name": "Wuppertal"
  },
  "sameAs": [
    "https://www.facebook.com",
    "https://www.youtube.com",
    "https://www.instagram.com",
    "https://www.linkedin.com"
  ],
  "foundingDate": "1999",
  "slogan": "Music breathes life into your soul",
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Musik Events - Tonite@Hammond's",
      "description": "Interaktives Unterhaltungsprogramm mit Live-Musik, Stories, Themen und Essen – ideal als stilvolles Dankeschön-Event oder Team Event.",
      "url": "https://www.morgan-hammond.de/dienste"
    },
    {
      "@type": "Offer",
      "name": "Team Events - TeamSing",
      "description": "Teambuilding-Workshops mit Musik, die die Freude am Team und am Singen entfesseln – auch für große Gruppen.",
      "url": "https://www.morgan-hammond.de/dienste"
    },
    {
      "@type": "Offer",
      "name": "Teamtag: Cook & Sing",
      "description": "Tonite@Hammond's Team-Event, das gemeinsames Kochen und Singen für einen besonderen Teamtag verbindet.",
      "url": "https://www.morgan-hammond.de/dienste"
    },
    {
      "@type": "Offer",
      "name": "Musik Workshops",
      "description": "Gospel-, Pop-, Soul- oder Jazz-Workshops für Kirchen, Chöre und Schulklassen mit Adrienne und Marco Morgan Hammond.",
      "url": "https://www.morgan-hammond.de/dienste"
    },
    {
      "@type": "Offer",
      "name": "Your Voice Your Sound Gesangsunterricht",
      "description": "Persönliche Stimmtrainings (Quick Fix und Intensiv) mit Online-Sessions und Geschenkgutscheinen.",
      "url": "https://www.morgan-hammond.de/dienste"
    }
  ],
  "serviceArea": {
    "@type": "AdministrativeArea",
    "name": "Nordrhein-Westfalen"
  },
  "potentialAction": {
    "@type": "ReserveAction",
    "target": "https://www.morgan-hammond.de/buchung",
    "result": {
      "@type": "EventReservation",
      "name": "Event-Termin anfragen"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
