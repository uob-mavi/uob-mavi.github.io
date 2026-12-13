/* ==========================================================================
   Bristol MaVi — Minimal Static Renderer (works via file:// and GitHub Pages)
   ========================================================================== */
(function () {
  "use strict";

  var CURRENT_GROUPS = [
    { id: "pi", title: "Core faculty" },
    { id: "postdoc", title: "Postdoctoral research associates" },
    { id: "gradstudent", title: "Doctoral students" },
    { id: "visiting", title: "Visiting scholars" },
    { id: "others", title: "Affiliated faculty" }
  ];

  var ALUMNI_GROUPS = [
    { id: "alumni_leader", title: "Alumni principal investigators" },
    { id: "alumni_ra", title: "Alumni postdoctoral research associates" },
    { id: "alumni_phd", title: "Alumni doctoral students" }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function formatUKDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "").trim());
    if (!m) return String(iso || "");
    return m[3] + "/" + m[2] + "/" + m[1].slice(2);
  }

  function parseTimeMinutes(timeStr) {
    if (!timeStr) return 0;
    var s = String(timeStr).trim().toLowerCase();
    if (s.indexOf("noon") !== -1) return 12 * 60;
    var m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/.exec(s);
    if (!m) return 0;
    var hour = parseInt(m[1], 10);
    var min = parseInt(m[2] || "0", 10);
    var ampm = m[3] || "";
    if (ampm === "pm" && hour < 12) hour += 12;
    else if (ampm === "am" && hour === 12) hour = 0;
    else if (!ampm && /pm\b/.test(s) && hour >= 1 && hour <= 7) hour += 12;
    return hour * 60 + min;
  }

  function isExternalHttp(url) {
    return /^https?:\/\//i.test(String(url || ""));
  }

  function initialsForName(name) {
    var cleaned = String(name || "").replace(/^(Prof\.?|Dr\.?|Mr\.?|Ms\.?)\s+/i, "").trim();
    var parts = cleaned.split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderLinkifiedText(container, text) {
    var str = String(text || "");
    var urlRe = /(https?:\/\/[^\s<>"']+)/g;
    var lastIdx = 0;
    var match;
    while ((match = urlRe.exec(str)) !== null) {
      if (match.index > lastIdx) {
        container.appendChild(document.createTextNode(str.slice(lastIdx, match.index)));
      }
      var rawUrl = match[1];
      var trailing = "";
      while (/[.,;:!?)]$/.test(rawUrl)) {
        if (rawUrl.endsWith(")") && (rawUrl.match(/\(/g) || []).length >= (rawUrl.match(/\)/g) || []).length) {
          break;
        }
        trailing = rawUrl.slice(-1) + trailing;
        rawUrl = rawUrl.slice(0, -1);
      }
      var link = el("a", null, rawUrl);
      link.href = rawUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      container.appendChild(link);
      if (trailing) container.appendChild(document.createTextNode(trailing));
      lastIdx = match.index + match[1].length;
    }
    if (lastIdx < str.length) {
      container.appendChild(document.createTextNode(str.slice(lastIdx)));
    }
  }

  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function createPersonCard(person) {
    var item = el("div", "person-item");

    var makePortrait = function () {
      if (!person.avatar) {
        return el("div", "person-placeholder", initialsForName(person.name));
      }
      var img = document.createElement("img");
      img.className = "person-photo";
      img.src = "images/people/" + encodeURIComponent(person.avatar);
      img.alt = person.name;
      img.loading = "lazy";
      img.addEventListener("error", function () {
        if (img.parentNode) {
          img.parentNode.replaceChild(el("div", "person-placeholder", initialsForName(person.name)), img);
        }
      });
      return img;
    };

    if (person.website) {
      var imgLink = document.createElement("a");
      imgLink.href = person.website;
      imgLink.target = "_blank";
      imgLink.rel = "noopener noreferrer";
      imgLink.tabIndex = -1;
      imgLink.setAttribute("aria-hidden", "true");
      imgLink.appendChild(makePortrait());
      item.appendChild(imgLink);

      var nameLink = el("a", "person-name", person.name);
      nameLink.href = person.website;
      nameLink.target = "_blank";
      nameLink.rel = "noopener noreferrer";
      item.appendChild(nameLink);
    } else {
      item.appendChild(makePortrait());
      item.appendChild(el("span", "person-name", person.name));
    }

    if (person.affiliation) {
      item.appendChild(el("span", "person-affiliation", person.affiliation));
    }
    return item;
  }

  function renderPeopleGroups(root, people, groups) {
    if (!root) return;
    root.innerHTML = "";
    groups.forEach(function (g) {
      var members = people.filter(function (p) { return p.position === g.id; });
      if (!members.length) return;

      var sec = el("section", "people-section");
      sec.appendChild(el("h3", null, g.title));
      var grid = el("div", "people-grid");
      members.forEach(function (m) {
        grid.appendChild(createPersonCard(m));
      });
      sec.appendChild(grid);
      root.appendChild(sec);
      root.appendChild(document.createElement("hr"));
    });
  }

  function renderLatestNewsStrip() {
    var container = document.getElementById("latest-news");
    if (!container) return;
    var items = (window.MAVI_NEWS || []).slice().sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    if (!items.length) return;

    var strip = el("section", "news-strip");
    var header = el("div", "news-strip-header");
    header.appendChild(el("h3", null, "Latest news"));
    var more = el("a", "news-strip-more", "All news →");
    more.href = "news.html";
    header.appendChild(more);
    strip.appendChild(header);

    var list = el("ul", "news-strip-list");
    items.slice(0, 3).forEach(function (n) {
      var li = el("li", "news-strip-item");
      li.appendChild(el("span", "news-strip-date", formatUKDate(n.date)));
      li.appendChild(document.createTextNode(" "));
      if (n.link) {
        var a = document.createElement("a");
        a.href = n.link;
        if (isExternalHttp(n.link)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.appendChild(el("strong", null, n.title));
        li.appendChild(a);
      } else {
        li.appendChild(el("strong", null, n.title));
      }
      if (n.summary) {
        li.appendChild(el("span", "news-strip-summary", " — " + n.summary));
      }
      list.appendChild(li);
    });
    strip.appendChild(list);
    container.innerHTML = "";
    container.appendChild(strip);
    container.appendChild(document.createElement("hr"));
  }

  function createSeminarItem(s, openAbstract) {
    var row = el("article", "seminar-item");
    var metaLine = el("span", "item-meta");
    var metaParts = [formatUKDate(s.date)];
    if (s.time) metaParts.push(s.time);
    if (s.location) {
      metaParts.push(s.location.toLowerCase() === "online" ? "Online" : "Room: " + s.location);
    }
    metaLine.appendChild(document.createTextNode(metaParts.join(" · ")));
    if (s.onlineLink) {
      metaLine.appendChild(document.createTextNode(" · "));
      var teams = el("a", "seminar-teams-link", "Teams link");
      teams.href = s.onlineLink;
      teams.target = "_blank";
      teams.rel = "noopener noreferrer";
      metaLine.appendChild(teams);
    }
    row.appendChild(metaLine);
    row.appendChild(el("h4", "item-title", s.title));

    if (s.speaker) {
      var sp = el("div", "item-speaker", s.speaker);
      if (s.affiliation) sp.appendChild(el("span", null, " (" + s.affiliation + ")"));
      row.appendChild(sp);
    }

    if (s.abstract || s.bio) {
      var details = el("details", "seminar-abstract");
      if (openAbstract) details.open = true;
      var summaryLabel = s.abstract && s.bio
        ? "Abstract & speaker bio"
        : (s.abstract ? "Abstract" : "Speaker bio");
      details.appendChild(el("summary", null, summaryLabel));
      var body = el("div", "seminar-abstract-text");
      if (s.abstract) {
        String(s.abstract).split(/\n+/).forEach(function (para) {
          var trimmed = para.trim();
          if (!trimmed) return;
          var p = el("p");
          renderLinkifiedText(p, trimmed);
          body.appendChild(p);
        });
      }
      if (s.bio) {
        var bioP = el("p", "seminar-bio");
        bioP.appendChild(el("strong", null, "About the speaker: "));
        renderLinkifiedText(bioP, s.bio);
        body.appendChild(bioP);
      }
      details.appendChild(body);
      row.appendChild(details);
    }
    return row;
  }

  function renderSeminarsPage() {
    var root = document.getElementById("seminars-root");
    if (!root) return;
    var all = (window.MAVI_SEMINARS || []).slice();
    var today = todayISO();

    var upcoming = all
      .filter(function (s) { return String(s.date || "") >= today; })
      .sort(function (a, b) {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return parseTimeMinutes(a.time) - parseTimeMinutes(b.time);
      });

    var past = all
      .filter(function (s) { return String(s.date || "") < today; })
      .sort(function (a, b) {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return parseTimeMinutes(b.time) - parseTimeMinutes(a.time);
      });

    var selectedYear = "all";
    var yearsMap = {};
    past.forEach(function (s) {
      if (s.date && s.date.length >= 4) yearsMap[s.date.slice(0, 4)] = true;
    });
    var years = Object.keys(yearsMap).sort(function (a, b) { return b.localeCompare(a); });

    function draw() {
      root.innerHTML = "";

      if (upcoming.length) {
        root.appendChild(el("h4", "section-subheading", "Upcoming seminars"));
        var upList = el("div", "seminar-list");
        upcoming.forEach(function (s) {
          upList.appendChild(createSeminarItem(s, true));
        });
        root.appendChild(upList);
        root.appendChild(document.createElement("hr"));
      }

      root.appendChild(el("h4", "section-subheading", upcoming.length ? "Past seminars" : "All seminars"));

      if (years.length > 1) {
        var bar = el("div", "year-filters");
        var addFilter = function (val, label, idx) {
          if (idx > 0) bar.appendChild(document.createTextNode("·"));
          var btn = el("button", "year-filter-btn" + (selectedYear === val ? " is-active" : ""), label);
          btn.type = "button";
          btn.addEventListener("click", function () {
            selectedYear = val;
            draw();
          });
          bar.appendChild(btn);
        };
        addFilter("all", "All", 0);
        years.forEach(function (y, idx) {
          addFilter(y, y, idx + 1);
        });
        root.appendChild(bar);
      }

      var filtered = past.filter(function (s) {
        return selectedYear === "all" || String(s.date || "").slice(0, 4) === selectedYear;
      });

      var list = el("div", "seminar-list");
      filtered.forEach(function (s) {
        list.appendChild(createSeminarItem(s, false));
      });
      root.appendChild(list);
    }

    draw();
  }

  function renderNewsPage() {
    var root = document.getElementById("news-root");
    if (!root) return;
    var items = (window.MAVI_NEWS || []).slice().sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    });

    var list = el("div", "news-list");
    items.forEach(function (n) {
      var item = el("article", "news-item");
      item.appendChild(el("span", "item-meta", formatUKDate(n.date)));
      item.appendChild(el("h4", "item-title", n.title));
      if (n.summary) {
        var p = el("p", "news-summary");
        renderLinkifiedText(p, n.summary);
        item.appendChild(p);
      }
      if (n.link) {
        var a = el("a", "news-link", (n.linkLabel || "Read more") + " →");
        a.href = n.link;
        if (isExternalHttp(n.link)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        item.appendChild(a);
      }
      list.appendChild(item);
    });
    root.innerHTML = "";
    root.appendChild(list);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    var page = document.body.getAttribute("data-page");
    if (page === "people") {
      renderLatestNewsStrip();
      renderPeopleGroups(document.getElementById("people-root"), window.MAVI_PEOPLE || [], CURRENT_GROUPS);
    } else if (page === "alumni") {
      renderPeopleGroups(document.getElementById("alumni-root"), window.MAVI_PEOPLE || [], ALUMNI_GROUPS);
    } else if (page === "seminars") {
      renderSeminarsPage();
    } else if (page === "news") {
      renderNewsPage();
    }
  });
})();
