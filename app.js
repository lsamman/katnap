"use strict";
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var pics = {}, undo = [], busy = 0;
  // Cards made here carry a link back, so a phone without KatNap has something to open
  if (/^https?:$/.test(location.protocol)) Kat.SITE = location.origin + location.pathname.replace(/index\.html$/, "");

  function kept(key, other) { try { return localStorage.getItem(key) || other; } catch (e) { return other; } }
  function keep(key, v) { try { localStorage.setItem(key, v); } catch (e) { /* private window */ } }

  var code = Kat.find(kept("kat", "")) || Kat.set(Kat.PLAIN, "coat", 1), name = kept("name", ""), group = 0, section = 0;
  code = Kat.modern(code);
  if (!Kat.get(code, "coat")) code = Kat.set(code, "coat", 1);   // "Match my theme" only means something on KatNap

  // ---- drawing ----
  var cardNow = "";
  function show(img, svg) { if (pics[img.id] !== svg) { pics[img.id] = svg; img.src = Kat.url(svg); } }
  function whole(mood) {
    var g = Kat.GROUPS[group], now = parts()[section], n = g === "Body" || now.key === "outfit" || now.key === "held";
    $("scene").classList.toggle("head", !n);
    $("scene").classList.toggle("asPicture", g === "Picture");
    var o = mood === undefined ? {} : { mood: mood };
    var w = Kat.wholeKat(code, 4, o);   // sitting, and close up while you change its face
    return Kat.doc(w.inside, n ? [0, -60, 420, 370] : [76, -60, 288, 288], w.coat, w.mark, w.top);
  }
  function draw() {
    var called = title();
    show($("kat"), whole()); show($("blink"), whole(8));
    show($("pic"), Kat.picture(code)); show($("squarePic"), Kat.picture(code));
    var card = Kat.card(code, called, qr(code, called)); cardNow = card;
    withFonts(card).then(function (svg) { if (cardNow === card) show($("cardPic"), svg); });
    $("kat").alt = called + ", your Kat"; $("squarePic").alt = "The picture of " + called; $("cardPic").alt = "A card with " + called + " and a code to scan";
  }
  function qr(c, n) { return Qr.path(Kat.link(c, n), 352, 536, 132); }
  function title() { return name.trim() || "Kat"; }
  function change(c, silent) {
    if (c === code) return;
    if (!silent) { undo.push(code); if (undo.length > 60) undo.shift(); $("undo").disabled = false; }
    code = c; keep("kat", code); draw();
    clearTimeout(busy); busy = setTimeout(refresh, 70);
  }

  // ---- choices ----
  function parts() { return Kat.SECTIONS.filter(function (s) { return s.group === Kat.GROUPS[group]; }); }
  function tabs(box, names, at, pick) {
    box.textContent = "";
    names.forEach(function (n, i) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = n; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === at); b.setAttribute("aria-controls", "options"); b.tabIndex = i === at ? 0 : -1;
      b.onclick = function () { pick(i); };
      b.onkeydown = function (e) {
        var to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? names.length - 1 : -1;
        if (to < 0 || to >= names.length) return;
        e.preventDefault(); pick(to); box.children[to].focus();
      };
      box.appendChild(b);
    });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function radio(i, v, on, label) {
    var r = document.createElement("input"); r.type = "radio"; r.name = "p" + i; r.value = v; r.checked = on; r.setAttribute("aria-label", label);
    r.onchange = function () { change(Kat.set(code, i, v)); }; return r;
  }
  function build() {
    tabs($("tabs"), Kat.GROUPS, group, function (i) { group = i; section = 0; build(); draw(); });
    var s = parts(); $("chips").hidden = s.length < 2;
    tabs($("chips"), s.length > 1 ? s.map(function (x) { return x.name; }) : [], section, function (i) { section = i; build(); draw(); });
    var box = $("options"); box.textContent = "";
    s[section].parts.forEach(function (i) {
      var p = Kat.PARTS[i], f = el("fieldset"); f.dataset.part = i;
      if (p.kind === "slide") {
        var row = el("div", "slide"), r = el("input"), l = el("label", "", p.name); r.type = "range"; r.min = 0; r.max = 8; r.id = "s" + i; l.htmlFor = r.id; r.value = Kat.get(code, i);
        r.oninput = function () { change(Kat.set(code, i, +r.value)); };
        row.append(l, el("span", "", p.ends[0]), r, el("span", "", p.ends[1])); f.appendChild(row);
      } else if (p.kind === "colour") {
        f.appendChild(el("legend", "", p.name));
        var dots = el("div", "dots");
        Kat.COLOURS.forEach(function (c, v) {
          var d = el("label", "dot"), n = v ? c[1] : p.auto || "Automatic", dot = el("i", v ? "" : "auto"); if (v) dot.style.background = c[0]; d.title = n;
          d.append(radio(i, v, Kat.get(code, i) === v, n), dot); dots.appendChild(d);
        });
        f.appendChild(dots);
      } else {
        f.appendChild(el("legend", "", p.name));
        var tiles = el("div", "tiles");
        p.options.forEach(function (n, v) {
          if (p.key === "coat" && !v) return;
          var need = Kat.locked(i, v, 0), t = el("label", "tile" + (need ? " shut" : "")), img = el("img"), r = radio(i, v, Kat.get(code, i) === v, n + (need ? ", opens after " + need + " hours of play on KatNap" : ""));
          img.alt = ""; img.loading = "lazy"; img.dataset.v = v; r.disabled = !!need;
          t.append(r, img, el("span", "", n)); if (need) t.appendChild(el("b", "", need + " h")); tiles.appendChild(t);
        });
        f.appendChild(tiles);
        if (p.hours && p.options.some(function (n, v) { return Kat.locked(i, v, 0); })) f.appendChild(el("p", "note", "The ones with hours on them open on KatNap, as you play."));
      }
      box.appendChild(f);
    });
    var hint = el("p", "note", "Give your Kat an eye colour first, under Eyes. Then you can change its pupils."); hint.id = "hint"; box.appendChild(hint);
    refresh();
  }
  // Every choice is shown on your own Kat, so they all follow a change
  function refresh() {
    $("hint").hidden = parts()[section].parts.some(function (i) { return Kat.shows(code, i); });
    $("options").querySelectorAll("fieldset").forEach(function (f) {
      var i = +f.dataset.part; f.hidden = !Kat.shows(code, i);
      if (f.hidden) return;
      f.querySelectorAll("img[data-v]").forEach(function (img) { var svg = Kat.sample(code, i, +img.dataset.v); if (img.svg !== svg) { img.svg = svg; img.src = Kat.url(svg); } });
      f.querySelectorAll("input[type=radio]").forEach(function (r) { r.checked = +r.value === Kat.get(code, i); });
      f.querySelectorAll("input[type=range]").forEach(function (r) { r.value = Kat.get(code, i); });
    });
  }

  // ---- saving ----
  var said; function say(t) { $("say").textContent = t; $("say").className = "on"; clearTimeout(said); said = setTimeout(function () { $("say").className = ""; }, 3200); }
  function copy(text, then) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { say(then); }, function () { byHand(text, then); });
    else byHand(text, then);
  }
  function byHand(text, then) {
    var a = el("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = 0; document.body.appendChild(a); a.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; } a.remove(); say(ok ? then : "Your browser didn’t allow copying");
  }
  function file(n, end) { return (n.replace(/[\u0000-\u001f\/\\:*?"<>|~]/g, "").trim() || "Kat") + end; }
  function save(blob, as) { var a = el("a"); a.href = URL.createObjectURL(blob); a.download = as; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 20000); say("Saved " + as); }
  function saveKat(c, n) { save(new Blob([JSON.stringify({ katnap: 2, kat: c + "~" + encodeURIComponent(n) }, null, 4)], { type: "application/json" }), file(n, ".kat")); }
  // A picture has no way to reach the page's fonts, so the card takes them along
  var fonts;
  function withFonts(svg) {
    fonts = fonts || Promise.all([["Unbounded", "unbounded.woff2", "200 900"], ["Inter", "inter.woff2", "100 900"]].map(function (f) {
      return fetch(f[1]).then(function (r) { return r.blob(); }).then(function (b) { return new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok("@font-face{font-family:" + f[0] + ";font-weight:" + f[2] + ";src:url(" + r.result + ")}"); }; r.readAsDataURL(b); }); });
    })).then(function (l) { return "<style>" + l.join("") + "</style>"; }, function () { return ""; });
    return fonts.then(function (style) { return svg.replace("</svg>", style + "</svg>"); });
  }
  function png(svg, w, h, as) {
    var i = new Image();
    i.onload = function () {
      var c = el("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(i, 0, 0, w, h);
      c.toBlob(function (b) { b ? save(b, as) : say("Your browser couldn’t make the picture"); }, "image/png");
    };
    i.onerror = function () { say("Your browser couldn’t make the picture"); };
    i.src = Kat.url(svg);
  }
  function saveCard(c, n) { withFonts(Kat.card(c, n, qr(c, n), { width: 1024 })).then(function (s) { png(s, 1024, 1384, file(n, " card.png")); }); }

  $("name").value = name; $("name").placeholder = "Kat";
  $("name").oninput = function () { name = this.value.replace(/[\u0000-\u001f\/~]/g, ""); keep("name", name); draw(); };
  $("undo").onclick = function () { if (undo.length) { change(undo.pop(), true); } this.disabled = !undo.length; };
  $("surprise").onclick = function () {
    var c = Kat.surprise(); if (!Kat.get(c, "coat")) c = Kat.set(c, "coat", 1);
    Kat.PARTS.forEach(function (p, i) { if (Kat.locked(i, Kat.get(c, i), 0)) c = Kat.set(c, i, 0); }); change(c);
  };
  $("copyCode").onclick = function () { copy(code, "Copied. Now paste it in your Steam profile."); };
  $("copyLink").onclick = function () { copy(Kat.link(code, title()), "Copied a link to your Kat"); };
  $("saveFile").onclick = function () { saveKat(code, title()); };
  $("saveCard").onclick = function () { saveCard(code, title()); };
  $("savePic").onclick = function () { png(Kat.picture(code, { size: 1024 }), 1024, 1024, file(title(), ".png")); };
  $("saveClear").onclick = function () { png(Kat.picture(code, { size: 1024, back: 11 }), 1024, 1024, file(title(), ".png")); };

  // ---- someone's Kat, from a link or a scanned card ----
  function visit() {
    var text = ""; try { text = decodeURIComponent(location.hash.slice(1).split("~")[0]) + "~" + (location.hash.split("~")[1] || ""); } catch (e) { text = ""; }
    var who = Kat.meet(text); $("guest").hidden = !who; if (!who) return;
    setTimeout(function () { $("guest").scrollIntoView({ block: "center" }); }, 60);
    $("guestName").textContent = "This is " + who.name; $("guestPic").src = Kat.url(Kat.picture(who.code, Kat.get(who.code, "back") === 11 ? { back: 0 } : {})); $("guestPic").alt = who.name;
    $("guestFile").onclick = function () { saveKat(who.code, who.name); };
    $("guestCard").onclick = function () { saveCard(who.code, who.name); };
    function leave() { history.replaceState(null, "", location.pathname); $("guest").hidden = true; $("title").scrollIntoView(); }
    $("guestClose").onclick = leave;
    $("guestCopy").onclick = function () { var c = Kat.get(who.code, "coat") ? who.code : Kat.set(who.code, "coat", 1); change(c); leave(); };
  }
  addEventListener("hashchange", visit);

  build(); draw(); visit();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) (function blink() {
    setTimeout(function () { $("kat").style.opacity = 0; $("blink").style.opacity = 1; setTimeout(function () { $("kat").style.opacity = 1; $("blink").style.opacity = 0; blink(); }, 130); }, 2600 + Math.random() * 3600);
  })();
})();
