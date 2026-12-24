"use strict";
// Everything on the page that moves: the stars, the worlds, the glass, the living Kats and the console.
(function () {
  var $ = function (id) { return document.getElementById(id); }, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, dpr = Math.min(2, devicePixelRatio || 1);
  var pointer = { x: innerWidth / 2, y: innerHeight / 3 }, loops = [], seen = new Map();
  addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  // One clock for everything, and only what's on screen gets a turn
  var eye = new IntersectionObserver(function (l) { l.forEach(function (e) { seen.set(e.target, e.isIntersecting); }); still(); }, { rootMargin: "80px" });
  function loop(el, f) { eye.observe(el); loops.push([el, f]); }
  var before = 0;
  function tick(now) { var dt = Math.min(0.05, (now - before) / 1000); before = now; loops.forEach(function (l) { if (seen.get(l[0])) l[1](now / 1000, dt); }); if (!calm) requestAnimationFrame(tick); }
  // With motion turned off, things are drawn when something changes and not otherwise
  function still() { if (calm) { before = performance.now() - 16; requestAnimationFrame(tick); } }

  // ---- living Kats ----
  function img(cls) { var i = new Image(); i.alt = ""; i.draggable = false; i.className = cls; return i; }
  function LiveKat(host, code, o) {
    o = o || {}; var self = this, box = document.createElement("div"), P = Kat.SPACE, R = Kat.ROOM, k = 190 / 256;
    this.host = host; this.code = code; this.pose = o.pose || 0; this.mood = o.mood || 0; this.at = [0, 0];
    host.classList.add("live"); box.className = "in"; host.appendChild(box);
    var b = document.createElement("div"); b.className = "body"; var h = document.createElement("div"); h.className = "face"; box.append(b, h);
    var l = {}; ["held", "tail", "trunk", "paws"].forEach(function (n) { l[n] = img(n); });
    ["back", "left", "right", "fur", "eyes", "pupils", "front"].forEach(function (n) { l[n] = img(n); Object.assign(l[n].style, { left: R[0] * k + "px", top: R[1] * k + "px", width: R[2] * k + "px", height: R[3] * k + "px" }); });
    ["held", "tail", "trunk", "paws"].forEach(function (n) { Object.assign(l[n].style, { left: P[0] + "px", top: P[1] + "px", width: P[2] + "px", height: P[3] + "px" }); });
    var lids = document.createElement("div"); lids.className = "lids"; lids.append(l.eyes, l.pupils);
    h.append(l.back, l.left, l.right, l.fur, lids, l.front);
    var z = document.createElement("div"); z.className = "zs"; z.innerHTML = "<i>z</i><i>z</i>"; box.appendChild(z);
    function put(i, svg) { if (i.svg !== svg) { i.svg = svg; if (svg) i.src = Kat.url(svg); i.style.display = svg ? "" : "none"; } }
    this.draw = function () {
      var d = Kat.parts(self.code, self.pose, {}), is = d.pose, f = Kat.layers(self.code, { mood: self.mood });
      put(l.held, d.held); put(l.tail, d.tail); put(l.trunk, d.trunk); put(l.paws, d.paws);
      b.replaceChildren.apply(b, is.front ? [l.held, l.trunk, l.paws, l.tail] : [l.held, l.tail, l.trunk, l.paws]);
      if (is.pad) box.insertBefore(l.paws, z);
      l.tail.style.transformOrigin = is.base[0] - P[0] + "px " + (is.base[1] - P[1]) + "px"; host.style.setProperty("--swing", is.swing * 1.3 + "deg"); b.style.transformOrigin = "220px " + is.ground + "px";
      h.style.left = is.cx - 95 + "px"; h.style.top = is.chin - 168 + "px"; h.style.setProperty("--turn", is.turn + "deg"); lids.style.transformOrigin = "0 " + f.eyeY * k + "px";
      put(l.back, f.back); put(l.left, f.left); put(l.right, f.right); put(l.fur, f.face); put(l.eyes, f.eyes); put(l.pupils, f.pupils); put(l.front, f.front);
      self.shut = f.shut; self.ground = is.ground / 330; host.classList.toggle("dozing", self.mood === 8); host.classList.toggle("adrift", !!is.float); host.classList.toggle("flip", !!o.flip);
    };
    this.set = function (pose, mood, c) { self.pose = pose; self.mood = mood; if (c) self.code = c; self.draw(); };
    var hop; this.hop = function () { if (!calm) { if (hop) hop.cancel(); hop = box.animate([{ translate: "0 0" }, { translate: "0 -26px", easing: "ease-in" }, { translate: "0 0", easing: "ease-out" }, { translate: "0 -8px" }, { translate: "0 0" }], { duration: 620, easing: "ease-out" }); } };
    this.pet = function () { var was = self.mood; if (self.busy) return; self.busy = true; self.set(self.pose, 1); self.hop(); hearts(host); setTimeout(function () { self.busy = false; if (self.mood === 1) self.set(self.pose, self.after === undefined ? was : self.after); }, 1700); };
    new ResizeObserver(function () { box.style.transform = "scale(" + host.clientWidth / 440 + ")"; }).observe(host);
    this.draw(); host.addEventListener("click", this.pet);
    var next = 2;
    if (!calm) loop(host, function (t) {
      if (self.shut) return;
      var r = host.getBoundingClientRect(), dx = pointer.x - r.left - r.width * 0.4, dy = pointer.y - r.top - r.height * 0.45, n = Math.hypot(dx, dy) || 1, far = Math.min(1, n / 260) * 5.5;
      self.at[0] += (dx / n * far - self.at[0]) * 0.12; self.at[1] += (dy / n * far - self.at[1]) * 0.12;
      l.pupils.style.transform = "translate(" + self.at[0].toFixed(2) + "px," + self.at[1].toFixed(2) + "px)";
      if (t > next) { next = t + 2.4 + Math.random() * 4; lids.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.06)" }, { transform: "scaleY(1)" }], { duration: 170 }); }
    });
  }
  function hearts(host) { if (calm) return; for (var i = 0; i < 5; i++) { var h = document.createElement("i"); h.className = "heart"; h.style.setProperty("--x", (Math.random() * 120 - 60) + "px"); h.style.left = 30 + Math.random() * 30 + "%"; h.style.animationDelay = i * 90 + "ms"; h.onanimationend = function () { this.remove(); }; host.appendChild(h); } }

  // ---- worlds: the console's own shader ----
  var VERT = "#version 300 es\nin vec2 q;out vec2 uv;void main(){uv=vec2(q.x*.5+.5,.5-q.y*.5);gl_Position=vec4(q,0.,1.);}";
  function gl2(canvas, frag, names) {
    var g = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return null;
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VERT)); g.attachShader(p, sh(g.FRAGMENT_SHADER, frag)); g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "q"); g.vertexAttribPointer(g.getAttribLocation(p, "q"), 2, g.FLOAT, false, 0, 0);
    var u = {}; names.forEach(function (n) { u[n] = g.getUniformLocation(p, n); }); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); return { g: g, u: u };
  }
  function texture(g, src, unit, wrap) { var t = g.createTexture(); g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wrap ? g.REPEAT : g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); return t; }
  var WORLD = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 o_;uniform vec2 size;uniform vec2 centre;uniform vec4 glow;uniform float big;uniform float spin;uniform float unit;uniform float ring;uniform float LENS;uniform sampler2D map;\n"
    + "const float SPAN=62.0;float band(float r,float a,float b,float w){return smoothstep(a-w,a+w,r)-smoothstep(b-w,b+w,r);}\n"
    + "void main(){vec2 p=uv*size-centre;float r=length(p),d=r-big;vec4 o=vec4(0.);"
    + "if(ring>.5){float q=length(vec2(p.x,p.y/.462))/big,w=max(fwidth(q),1e-4);float a=band(q,2.03,2.27,w)*.8*(1.-band(q,2.21,2.218,w))+band(q,1.95,2.03,w)*.14+band(q,1.53,1.95,w)*.95;float gr=.86+.08*sin(q*210.)+.06*sin(q*517.+1.);o=vec4(vec3(.93,.82,.62)*gr,1.)*a*.88;}"
    + "float air=glow.a*(.62*exp(-max(d,0.)/(15.*unit))+.26*exp(-max(d,0.)/(58.*unit)));o=o*(1.-air*.7)+vec4(glow.rgb*air,air*.55);float on=clamp(.5-d,0.,1.);"
    + "if(on>0.){float s=min(r/big,1.);float down=degrees(acos(s))*LENS,st=degrees(LENS)/(big*sqrt(max(1.-s*s,1./big)));float u=fract(degrees(atan(p.x,-p.y))*LENS/360.+spin);vec3 c=vec3(0.);for(int i=-2;i<=2;++i)c+=textureLod(map,vec2(u,clamp((down+float(i)*.2*st)/SPAN,0.,1.)),0.).rgb;c/=5.;"
    + "float deep=(big-r)/(300.*unit),side=(p.x+centre.x)/size.x;c*=mix(1.1,.3,smoothstep(.04,1.2,deep))*(1.-.32*smoothstep(.45,1.05,side));vec3 lit=mix(vec3(1.,.98,.95),glow.rgb,glow.a);c=mix(c,lit,exp(-(big-r)/(4.5*unit))*mix(.16,.42,glow.a));c=mix(c,glow.rgb,glow.a*.34*exp(-(big-r)/(24.*unit)));o=mix(o,vec4(clamp(c,0.,1.),1.),on);}"
    + "o_=o;}";
  // glow: red, green, blue and how much air
  var WORLDS = { mars: ["Mars", "Its volcano Olympus Mons is about two and a half times as tall as Everest.", [1, .67, .47, .5], .46], moon: ["The Moon", "The same side always faces us.", [.88, .86, .89, 0], .02], jupiter: ["Jupiter", "The Great Red Spot is a storm wider than Earth.", [1, .85, .69, .56], .7], earth: ["Earth", "The only world known to have cats.", [.5, .77, 1, .94], .5], europa: ["Europa", "There’s probably an ocean under the ice.", [.91, .88, .85, 0], .36], io: ["Io", "The most volcanic world in the Solar System.", [1, .89, .48, .25], .28] };
  var maps = {};
  function map(id) { return maps[id] = maps[id] || new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = "worlds/" + id + ".webp?691a9037"; }); }
  function Planet(canvas, id, shape) {
    var x = gl2(canvas, WORLD, ["size", "centre", "glow", "big", "spin", "unit", "ring", "LENS"]), self = this; this.spin = WORLDS[id][3]; this.push = 0; this.drop = 0; this.ready = 0; this.id = id;
    if (!x) { canvas.classList.add("plain"); this.go = function () { return Promise.resolve(); }; return; }
    var g = x.g, u = x.u, tex, w = 0, h = 0;
    function size() { w = canvas.width = Math.round(canvas.clientWidth * dpr); h = canvas.height = Math.round(canvas.clientHeight * dpr); g.viewport(0, 0, w, h); still(); } new ResizeObserver(size).observe(canvas);
    this.go = function (to) { return map(to).then(function (i) { self.id = to; self.spin = WORLDS[to][3]; if (tex) g.deleteTexture(tex); tex = texture(g, i, 0, true); self.ready = 1; still(); }); };
    loop(canvas, function (t, dt) {
      if (!tex || !w) return; self.spin += (calm ? 0 : 0.0035 * dt) + self.push * dt; self.push *= Math.pow(0.02, dt);
      var s = shape(w, h), y = s.top + self.drop * h * 1.05;
      g.uniform2f(u.size, w, h); g.uniform2f(u.centre, s.x === undefined ? w / 2 : s.x, y + s.big); g.uniform4fv(u.glow, WORLDS[self.id][2]); g.uniform1f(u.big, s.big); g.uniform1f(u.spin, self.spin); g.uniform1f(u.unit, dpr * (s.unit || 1)); g.uniform1f(u.ring, 0); g.uniform1f(u.LENS, Math.min(2.3, 60 / (Math.acos(1 - Math.min(0.95, (h - s.top) / s.big)) * 57.3))); g.drawArrays(g.TRIANGLES, 0, 3);
    });
    this.go(id);
  }

  // ---- stars ----
  (function () {
    var c = $("stars"), g = c.getContext("2d"), list = [], w, h, shoot = null, next = 2.5;
    function size() { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; list = []; var n = Math.min(300, innerWidth * innerHeight / 5200); for (var i = 0; i < n; i++) { var z = Math.pow(Math.random(), 3); list.push([Math.random() * w, Math.random() * h, (0.5 + z * 1.5) * dpr, 0.08 + z * 0.3, Math.random() * 6.3, 0.4 + Math.random() * 1.6, ["#ffffff", "#ffe6c2", "#cfdcff"][i % 3]]); } still(); }
    size(); var wide = innerWidth; addEventListener("resize", function () { if (innerWidth !== wide) { wide = innerWidth; size(); } });
    loop(c, function (t, dt) {
      g.clearRect(0, 0, w, h); var off = scrollY * dpr;
      list.forEach(function (s) { var y = ((s[1] - off * s[3]) % h + h) % h; g.globalAlpha = calm ? 0.7 : 0.45 + 0.45 * Math.sin(t * s[5] + s[4]); g.fillStyle = s[6]; g.beginPath(); g.arc(s[0], y, s[2], 0, 6.3); g.fill(); });
      if (calm) return;
      if (!shoot && t > next) { shoot = { x: w * (0.25 + Math.random() * 0.7), y: h * Math.random() * 0.4, a: 2.5 + Math.random() * 0.3, t: 0 }; next = t + 6 + Math.random() * 8; }
      if (shoot) { shoot.t += dt * 1.5; var q = shoot.t, x = shoot.x + Math.cos(shoot.a) * w * 0.3 * q, y2 = shoot.y + Math.sin(shoot.a) * w * 0.3 * q, len = 150 * dpr, gr = g.createLinearGradient(x, y2, x - Math.cos(shoot.a) * len, y2 - Math.sin(shoot.a) * len); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#fff0"); g.globalAlpha = Math.max(0, Math.sin(Math.PI * Math.min(1, q))); g.strokeStyle = gr; g.lineWidth = 2 * dpr; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y2); g.lineTo(x - Math.cos(shoot.a) * len, y2 - Math.sin(shoot.a) * len); g.stroke(); if (q > 1) shoot = null; }
    });
  })();

  // ---- the top: a Kat asleep on a turning world ----
  var MINE = Kat.set(Kat.PLAIN, "coat", 1), hero = new LiveKat($("napper"), MINE, { pose: 0, mood: 8 }), order = Object.keys(WORLDS), at = 0;
  var ball = new Planet($("heroWorld"), "mars", function (w, h) { return { big: Math.max(w * 0.62, 620 * dpr), top: 190 * dpr, unit: Math.min(1.4, w / dpr / 900) }; });
  function placard() { $("worldName").textContent = WORLDS[order[at]][0]; $("worldFact").textContent = WORLDS[order[at]][1]; } placard();
  hero.after = 8;
  var flying = false;
  $("travel").onclick = function () {
    if (flying) return; flying = true; at = (at + 1) % order.length; var to = order[at], n = $("napper"); map(to);
    if (calm) { ball.go(to).then(function () { placard(); flying = false; }, function () { flying = false; }); return; }
    // The Kat floats while one world leaves and the next arrives
    hero.set(8, 6); n.classList.add("up"); $("travel").classList.add("gone"); ball.push = 0.05;
    slide(0, 1, 620, function (x) { return x * x * x; }).then(function () { return ball.go(to); }).then(function () { placard(); $("travel").classList.remove("gone"); ball.push = 0.09; return slide(1, 0, 900, function (x) { return 1 - Math.pow(1 - x, 4); }); }).catch(function () { ball.drop = 0; }).then(function () { n.classList.remove("up"); hero.set(0, 1); setTimeout(function () { hero.hop(); }, 380); setTimeout(function () { hero.set(0, 8); flying = false; }, 1700); });
  };
  function slide(a, b, ms, ease) { return new Promise(function (ok) { var t0 = performance.now(); (function f(t) { var x = clamp((t - t0) / ms, 0, 1); ball.drop = a + (b - a) * ease(x); x < 1 ? requestAnimationFrame(f) : ok(); })(t0); }); }

  // ---- scrolling ----
  var lastY = scrollY, tilt = $("tilt"), sections = [].slice.call(document.querySelectorAll("nav .tab")).map(function (a) { return [a, document.querySelector(a.getAttribute("href"))]; }), now = null;
  function scrolled() {
    var y = scrollY, d = y - lastY; lastY = y; ball.push = clamp(ball.push + d * 0.00006, -0.12, 0.12);
    var r = tilt.getBoundingClientRect(), p = calm ? 1 : clamp((innerHeight * 1.02 - r.top) / (innerHeight * 0.8), 0, 1); tilt.style.setProperty("--p", (1 - Math.pow(1 - p, 2)).toFixed(4));
    var day = $("download").getBoundingClientRect(); $("stars").style.opacity = clamp(day.top / innerHeight, 0, 1);
    $("island").classList.toggle("day", day.top < innerHeight * -0.02);
    var is = null; sections.forEach(function (s) { if (s[1].getBoundingClientRect().top < innerHeight * 0.45) is = s; }); if (is && $("away").getBoundingClientRect().top < innerHeight * 0.2 && is[1].id === "console") is = null;
    if (is !== now) { now = is; sections.forEach(function (s) { s === is ? s[0].setAttribute("aria-current", "true") : s[0].removeAttribute("aria-current"); }); bead(); }
  }
  function bead() { var b = $("bead"); b.classList.toggle("on", !!now); if (now) { b.style.left = now[0].offsetLeft + "px"; b.style.width = now[0].offsetWidth + "px"; var n = $("island"); if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: now[0].offsetLeft - n.clientWidth / 2 + now[0].offsetWidth / 2, behavior: calm ? "auto" : "smooth" }); } }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", function () { scrolled(); bead(); }); scrolled(); if (document.fonts) document.fonts.ready.then(bead);
  var come = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("here"); come.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll(".intro, .coats, .facts, .habits, .rel, .ways").forEach(function (e) { come.observe(e); });

  // ---- light and dark ----
  (function () { var r = $("light"), s = $("compare"); function f() { s.style.setProperty("--at", r.value + "%"); r.setAttribute("aria-valuetext", Math.round(r.value) + " percent light"); } r.oninput = f; f();
    // Anywhere on the picture takes hold of the seam, with a mouse, a pen or a finger
    // A finger that is only scrolling past leaves it alone: it has to go sideways first, or tap
    var held = null, from = null;
    function to(e) { var b = s.getBoundingClientRect(); r.value = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100)); f(); }
    s.addEventListener("pointerdown", function (e) { if (e.button) return; held = e.pointerId; try { s.setPointerCapture(held); } catch (x) {} if (e.pointerType === "touch") { from = e.clientX; return; } s.classList.add("held"); e.preventDefault(); r.focus({ preventScroll: true, focusVisible: false }); to(e); });
    s.addEventListener("pointermove", function (e) { if (e.pointerId !== held) return; if (from !== null) { if (Math.abs(e.clientX - from) < 5) return; from = null; s.classList.add("held"); } to(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (k) { s.addEventListener(k, function (e) { if (e.pointerId === held) { if (k === "pointerup" && from !== null) to(e); held = from = null; s.classList.remove("held"); } }); });
  })();

  // ---- glass ----
  (function () {
    var c = $("lens"), G = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 o;uniform vec2 scene;uniform vec4 pane;uniform float turn;uniform float radius;uniform float bezel;uniform float bend;uniform float fringe;uniform float clear;uniform float tint;uniform vec2 lamp;uniform sampler2D sharp;uniform sampler2D soft;\n"
      + "float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}vec3 look(vec2 a){vec2 t=clamp(a/scene,.001,.999);return mix(texture(soft,t).rgb,texture(sharp,t).rgb,clear);}"
      + "void main(){vec2 at=uv*scene;vec3 bg=texture(sharp,uv).rgb;float cs=cos(turn),sn=sin(turn);mat2 m=mat2(cs,-sn,sn,cs);vec2 p=m*(at-pane.xy),h=pane.zw;float d=box(p,h,radius);float sd=box(p-m*vec2(0.,14.),h,radius);bg*=1.-.34*exp(-max(sd,0.)/26.)*step(0.,d);float shape=clamp(.5-d,0.,1.);if(shape<=0.){o=vec4(bg,1.);return;}"
      + "vec2 e=vec2(1.,0.);vec2 n=normalize(vec2(box(p+e.xy,h,radius)-box(p-e.xy,h,radius),box(p+e.yx,h,radius)-box(p-e.yx,h,radius))+1e-5);float near=clamp(1.+d/bezel,0.,1.);vec2 w=n*m;vec2 s=-w*near*near*near*bend+(at-pane.xy)*-.05*bend/90.;vec3 k=vec3(look(at+s*(1.+fringe)).r,look(at+s).g,look(at+s*(1.-fringe)).b);k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,1.25);k=mix(k,vec3(1.,.97,.9),tint);"
      + "float face=dot(w,vec2(-.34,-.94));float rim=smoothstep(-2.6,-.7,d);k+=.62*rim*(.16+.75*pow(max(face,0.),1.6)+.35*pow(max(-face,0.),2.));k+=.09*near*near*max(face,0.);k+=.16*exp(-dot(at-lamp,at-lamp)/(2.*7000.));o=vec4(mix(bg,clamp(k,0.,1.),shape),1.);}";
    var x = gl2(c, G, ["scene", "pane", "turn", "radius", "bezel", "bend", "fringe", "clear", "tint", "lamp", "sharp", "soft"]); if (!x) { c.classList.add("plain"); return; }
    var g = x.g, u = x.u, W = 0, H = 0, ready = false, pic = new Image(), goal = null, a = { x: 0, y: 0, vx: 0, vy: 0, s: 0, vs: 0 }, tex = [], hold = false;
    g.uniform1i(u.sharp, 0); g.uniform1i(u.soft, 1);
    // The picture and the words behind the glass, painted once
    function paint() {
      W = c.clientWidth; H = c.clientHeight; if (!W || !pic.naturalWidth) return; var q = Math.min(dpr, 1.5), s = document.createElement("canvas"), t = s.getContext("2d"); s.width = W * q; s.height = H * q; c.width = W * dpr; c.height = H * dpr; g.viewport(0, 0, c.width, c.height);
      var f = Math.max(s.width / pic.naturalWidth, s.height / pic.naturalHeight), pw = pic.naturalWidth * f, ph = pic.naturalHeight * f; t.drawImage(pic, (s.width - pw) * 0.55, (s.height - ph) * 0.3, pw, ph);
      var v = t.createLinearGradient(0, 0, 0, s.height); v.addColorStop(0, "#150f2a"); v.addColorStop(0.16, "#150f2a00"); v.addColorStop(0.74, "#110c2200"); v.addColorStop(1, "#110c22"); t.fillStyle = v; t.fillRect(0, 0, s.width, s.height);
      t.fillStyle = "#fff8e7"; t.textAlign = "center"; t.textBaseline = "alphabetic"; var words = W > 700 ? ["Liquid Glass"] : ["Liquid", "Glass"], fs = 100; t.font = "800 " + fs + "px Unbounded"; fs = fs * s.width * (W > 700 ? 0.8 : 0.78) / t.measureText(W > 700 ? words[0] : "Liquid").width; t.font = "800 " + fs + "px Unbounded"; t.letterSpacing = -fs * 0.03 + "px"; words.forEach(function (l, i) { t.fillText(l, s.width / 2, s.height * 0.36 + (i - (words.length - 1) / 2) * fs * 1.08 + fs * 0.34); });
      var b = document.createElement("canvas"); b.width = 160; b.height = Math.round(160 * H / W); var bt = b.getContext("2d"); bt.filter = "blur(3px)"; bt.drawImage(s, 0, 0, b.width, b.height);
      tex.forEach(function (z) { g.deleteTexture(z); }); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); tex = [texture(g, s, 0), texture(g, b, 1)];
      if (!ready) { a.x = W * 0.3; a.y = H * 0.36; ready = true; } still();
    }
    pic.onload = function () { (document.fonts ? document.fonts.load("800 60px Unbounded") : Promise.resolve()).then(paint, paint); }; pic.src = "earthset.webp"; var ww = 0; new ResizeObserver(function () { if (c.clientWidth !== ww) { ww = c.clientWidth; paint(); } }).observe(c);
    var left = 0; function to(e) { var r = c.getBoundingClientRect(); goal = [clamp(e.clientX - r.left, 40, W - 40), clamp(e.clientY - r.top, 40, H - 40)]; left = performance.now(); still(); }
    c.addEventListener("pointermove", to); c.addEventListener("pointerdown", function (e) { hold = true; to(e); }); addEventListener("pointerup", function () { hold = false; });
    c.addEventListener("keydown", function (e) { var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k) return; e.preventDefault(); goal = goal || [a.x, a.y]; goal = [clamp(goal[0] + k[0] * 70, 40, W - 40), clamp(goal[1] + k[1] * 70, 40, H - 40)]; left = performance.now(); still(); });
    ["gClear", "gBend", "gTint", "gFringe"].forEach(function (i) { $(i).addEventListener("input", still); });
    loop(c, function (t, dt) {
      if (!ready) return; var tx, ty;
      if (goal && performance.now() - left < 5000 || calm && goal) { tx = goal[0]; ty = goal[1]; } else { tx = W * (0.5 + 0.34 * Math.sin(t * 0.42)); ty = H * (0.36 + 0.1 * Math.sin(t * 0.84)); }
      if (calm) { a.x = goal ? tx : W * 0.42; a.y = goal ? ty : H * 0.36; a.vx = a.vy = a.s = 0; } else for (var i = 0; i < 3; i++) { var q = dt / 3; a.vx += ((tx - a.x) * 95 - a.vx * 11) * q; a.vy += ((ty - a.y) * 95 - a.vy * 11) * q; a.x += a.vx * q; a.y += a.vy * q; var want = clamp(Math.hypot(a.vx, a.vy) / 2600, 0, 0.42) + (hold ? -0.1 : 0); a.vs += ((want - a.s) * 260 - a.vs * 10) * q; a.s += a.vs * q; }
      var base = clamp(W * 0.1, 62, 128), fast = Math.hypot(a.vx, a.vy), ang = fast > 30 ? Math.atan2(a.vy, a.vx) : 0; if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI; a.turn = (a.turn || 0) + (ang * clamp(fast / 900, 0, 1) - (a.turn || 0)) * 0.14;
      var hw = base * 1.55 * (1 + a.s), hh = base * 0.86 * (1 - a.s * 0.55), v = function (i) { return $(i).value / 100; };
      g.uniform2f(u.scene, W, H); g.uniform4f(u.pane, a.x, a.y, hw, hh); g.uniform1f(u.turn, a.turn); g.uniform1f(u.radius, hh); g.uniform1f(u.bezel, hh * 0.8); g.uniform1f(u.bend, v("gBend") * 150); g.uniform1f(u.fringe, v("gFringe") * 0.26); g.uniform1f(u.clear, v("gClear")); g.uniform1f(u.tint, v("gTint") * 0.8); g.uniform2f(u.lamp, goal ? goal[0] : -999, goal ? goal[1] : -999); g.drawArrays(g.TRIANGLES, 0, 3);
    });
  })();

  // ---- the console ----
  (function () {
    // Made-up games, drawn here
    var GAMES = [
      ["Comet Courier", "12 hours. Played today.", "#1b1147,#7a2a8c,#ff8a4c", '<path d="M-20 190L210 70" stroke="#ffe6b0" stroke-width="22" stroke-linecap="round" opacity=".35"/><path d="M40 165L216 68" stroke="#fff3d0" stroke-width="9" stroke-linecap="round" opacity=".8"/><circle cx="226" cy="62" r="25" fill="#fff3d0"/>'],
      ["Yarn Nebula", "31 hours. Played yesterday.", "#23104a,#c0407f,#ffb37a", '<circle cx="160" cy="92" r="56" fill="#ff7fae"/><path d="M110 74Q160 40 212 82M106 98Q160 62 216 104M112 120Q164 88 208 124M134 46Q120 96 150 146M176 40Q170 96 196 138" fill="none" stroke="#7d1a55" stroke-width="5" stroke-linecap="round"/><path d="M208 122Q250 170 330 140" fill="none" stroke="#ff7fae" stroke-width="7" stroke-linecap="round"/>'],
      ["Moss & Moon", "8 hours. Played on Sunday.", "#062a33,#0f5a55,#9fe0a0", '<circle cx="236" cy="58" r="34" fill="#fff8d8"/><path d="M-10 190Q40 96 104 142Q150 84 210 146Q262 104 340 170V200H-10Z" fill="#0a3a38"/><path d="M-10 200Q70 134 150 172Q230 138 340 188V200Z" fill="#2f8f52"/>'],
      ["Neon Litter", "44 hours. Played today.", "#0a0a24,#2a1a78,#00c2d8", '<g fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linejoin="round"><path d="M70 170V96L88 66L108 92H140L160 66L178 96V170"/></g><path d="M208 170V84H262V170M222 104H248M222 124H248M222 144H248" stroke="#4ff0ff" stroke-width="5" fill="none"/><circle cx="108" cy="124" r="6" fill="#fff07a"/><circle cx="140" cy="124" r="6" fill="#fff07a"/>'],
      ["Rover Rescue", "Not played yet.", "#3a1020,#b0452c,#ffc98a", '<path d="M-10 160Q90 118 180 150T340 140V200H-10Z" fill="#7d2a1c"/><rect x="112" y="102" width="92" height="30" rx="9" fill="#f4ead8"/><path d="M178 102V72H196" stroke="#f4ead8" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="203" cy="70" r="9" fill="#4f9bf0"/><g fill="#2a1c30"><circle cx="124" cy="140" r="14"/><circle cx="158" cy="140" r="14"/><circle cx="192" cy="140" r="14"/></g>'],
      ["Deep Paw", "3 hours. Played last week.", "#02122e,#0b3f7a,#38b6c8", '<path d="M88 104Q132 62 200 86Q222 96 238 80Q244 104 238 128Q222 112 200 122Q132 146 88 104Z" fill="#ffb45e"/><circle cx="118" cy="98" r="6" fill="#10202f"/><g fill="#bfefff" opacity=".7"><circle cx="70" cy="80" r="7"/><circle cx="58" cy="54" r="5"/><circle cx="74" cy="30" r="8"/></g>'],
      ["Tiny Orbit", "19 hours. Played on Friday.", "#120d1e,#4a2a7a,#e07fd0", '<circle cx="160" cy="98" r="36" fill="#ffcf4a"/><ellipse cx="160" cy="98" rx="104" ry="30" fill="none" stroke="#fff" stroke-width="4" opacity=".55" transform="rotate(-14 160 98)"/><circle cx="258" cy="76" r="13" fill="#6fe0ff"/><circle cx="82" cy="136" r="8" fill="#ff9d8f"/>']
    ];
    var ring = $("ring"), tv = $("tv"), at = 1, pos = 1, vel = 0, drag = null, tiles, moved = 0;
    var BIG = 1.25, CREST = 130, world = new Planet($("tvWorld"), "jupiter", function (w, h) { return { big: w * BIG, top: CREST * dpr, unit: w / dpr / 1100 }; });
    GAMES.forEach(function (q, i) {
      var c = q[2].split(","), b = document.createElement("button"); b.className = "game"; b.tabIndex = -1; b.setAttribute("aria-label", q[0]);
      b.innerHTML = '<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gm' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".6" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs><rect width="320" height="190" fill="url(#gm' + i + ')"/>' + q[3] + "</svg><span></span>"; b.lastChild.textContent = q[0];
      b.onclick = function () { if (moved < 6) go(i); }; ring.appendChild(b);
    });
    tiles = [].slice.call(ring.children); var n = GAMES.length;
    var FRIENDS = [["Juniper", 2], ["Mika", 1], ["Nova", 3], ["You", -1], ["Orion", 1], ["Salem", -2], ["Pixel", 6]], kats = [];
    FRIENDS.forEach(function (f, i) {
      var s = document.createElement("div"), k = document.createElement("div"), p = document.createElement("p"), off = i - 3; s.className = "friend" + (Math.abs(off) > 1 ? " far" : "") + (Math.abs(off) > 2 ? " farther" : ""); s.style.setProperty("--o", off);
      p.innerHTML = "<b></b><span></span>"; p.firstChild.textContent = f[0]; p.lastChild.textContent = f[1] >= 0 ? GAMES[f[1]][0] : f[1] === -1 ? "Your Kat" : "Napping"; if (f[1] >= 0) p.className = "on"; s.append(k, p); $("friends").appendChild(s);
      kats.push(new LiveKat(k, f[1] === -1 ? MINE : Kat.forName(f[0]), { pose: f[1] >= 0 ? 3 : f[1] === -1 ? 0 : 1, mood: f[1] === -2 ? 8 : 0, flip: off > 0 && f[1] >= 0 }));
    });
    // Each Kat rests on the planet's own curve and leans with it, however wide the screen is
    function seat() {
      var c = $("tvWorld"), w = c.clientWidth, big = w * BIG; if (!w) return;
      kats.forEach(function (k) {
        var s = k.host.parentNode, x = s.offsetLeft - w / 2; if (!s.offsetWidth) return;
        var ground = k.ground * k.host.offsetHeight, y = c.offsetTop + CREST + big - Math.sqrt(Math.max(0, big * big - x * x));
        s.style.top = (y - ground + s.offsetWidth * 0.02).toFixed(1) + "px"; k.host.style.transformOrigin = "50% " + ground.toFixed(1) + "px"; k.host.style.rotate = (Math.asin(clamp(x / big, -1, 1)) * 57.3).toFixed(2) + "deg";
        s.lastChild.style.top = (ground + s.offsetWidth * 0.1 - k.host.offsetHeight).toFixed(1) + "px";
      });
    }
    new ResizeObserver(seat).observe(tv); seat();
    function name() { var i = ((Math.round(at) % n) + n) % n, q = GAMES[i], who = FRIENDS.filter(function (f) { return f[1] === i; }).map(function (f) { return f[0]; }); $("gameName").textContent = q[0]; $("gameNote").textContent = q[1] + (who.length ? " " + who.join(" and ") + (who.length > 1 ? " are" : " is") + " playing." : ""); var c = q[2].split(","); tv.style.setProperty("--g1", c[0]); tv.style.setProperty("--g2", c[1]); tiles.forEach(function (t, j) { t.classList.toggle("sel", j === i); }); }
    function step(d) { at += d; name(); still(); }
    function go(i) { var d = i - ((Math.round(at) % n) + n) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n; step(d); }
    $("tvPrev").onclick = function () { step(-1); }; $("tvNext").onclick = function () { step(1); };
    tv.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); step(e.key === "ArrowLeft" ? -1 : 1); } });
    ring.addEventListener("pointerdown", function (e) { drag = [e.clientX, at]; moved = 0; });
    addEventListener("pointermove", function (e) { if (!drag) return; var d = e.clientX - drag[0]; moved = Math.max(moved, Math.abs(d)); if (moved < 6) return; var to = drag[1] - d / (tv.clientWidth * 0.2); if (Math.round(to) !== Math.round(at)) { at = to; name(); } at = to; still(); });
    ["pointerup", "pointercancel"].forEach(function (k) { addEventListener(k, function () { if (drag) { drag = null; at = Math.round(at); name(); still(); setTimeout(function () { moved = 0; }, 0); } }); });
    loop(tv, function (t, dt) {
      var was = pos; if (calm) pos = at; else { vel += ((at - pos) * 120 - vel * 17) * dt; pos += vel * dt; } world.spin += (pos - was) * 0.03;
      var w = tv.clientWidth, tw = clamp(w * 0.225, 150, 270), R = w * 1.1; ring.style.setProperty("--tw", tw + "px");
      tiles.forEach(function (b, i) { var d = i - pos; d = ((d + n / 2) % n + n) % n - n / 2; var f = Math.abs(d), near = Math.max(0, 1 - f), a = (d + (d > 0 ? 1 : -1) * Math.min(1, f) * 0.12) * (tw * 1.1 / R), s = 0.82 + near * 0.3 - Math.max(0, f - 1) * 0.05; b.style.transform = "translate(-50%,-100%) translate(" + (Math.sin(a) * R).toFixed(1) + "px," + ((1 - Math.cos(a)) * R - near * 10).toFixed(1) + "px) rotate(" + (a * 57.3).toFixed(2) + "deg) scale(" + s.toFixed(3) + ")"; b.style.zIndex = Math.round(20 - f * 4); b.style.opacity = clamp(3.4 - f, 0, 1); });
    });
    name();
  })();

  // ---- Saturn and its moons, at their true relative speeds ----
  (function () {
    var c = $("saturn"), g = c.getContext("2d"), w, h, U, ball = document.createElement("canvas"), spin = 0;
    // name, distance (squeezed so they fit), days for one orbit, size, colour
    var MOONS = [["Mimas", 2.62, 0.942, 2.4, "#c9c6c2"], ["Enceladus", 2.95, 1.37, 2.8, "#f4f8ff"], ["Tethys", 3.32, 1.888, 3.6, "#dcdad6"], ["Dione", 3.75, 2.737, 3.8, "#cfccc8"], ["Rhea", 4.3, 4.518, 4.6, "#d6d0c6"], ["Titan", 5.3, 15.945, 9, "#e5a24a"], ["Iapetus", 6.5, 79.33, 4.4, "#a89a86"]], start = MOONS.map(function (m, i) { return i * 2.4 + 1; });
    function size() { w = c.width = c.clientWidth * dpr; h = c.height = c.clientHeight * dpr; U = Math.min(w / (w / dpr < 700 ? 6.4 : 11.5), h / 5.2); var r = Math.ceil(U), b = ball.getContext("2d"); ball.width = ball.height = r * 2; var bands = b.createLinearGradient(0, 0, 0, r * 2); [[0, "#8f7a55"], [.1, "#b79a68"], [.22, "#d9bd86"], [.3, "#c7a771"], [.4, "#ecd5a0"], [.5, "#f6e3b4"], [.58, "#e3c58c"], [.68, "#d0ad74"], [.8, "#b9975f"], [.92, "#98794c"], [1, "#7a6040"]].forEach(function (s) { bands.addColorStop(s[0], s[1]); }); b.fillStyle = bands; b.beginPath(); b.arc(r, r, r - 1, 0, 6.3); b.fill(); var sh = b.createRadialGradient(r * 0.62, r * 0.6, r * 0.3, r * 0.75, r * 0.75, r * 1.45); sh.addColorStop(0, "#0000"); sh.addColorStop(0.55, "#0a061466"); sh.addColorStop(1, "#0a0614f2"); b.globalCompositeOperation = "source-atop"; b.fillStyle = sh; b.fillRect(0, 0, r * 2, r * 2); still(); }
    new ResizeObserver(size).observe(c); var FLAT = 0.3, TILT = -0.2;
    function rings(front) { [[1.24, 1.52, "#a08a66", .35], [1.53, 1.94, "#e8d2a4", .95], [1.94, 2.03, "#a08a66", .16], [2.03, 2.2, "#cdb486", .82], [2.225, 2.27, "#bfa77c", .7]].forEach(function (q) { var m = (q[0] + q[1]) / 2 * U; g.beginPath(); g.ellipse(0, 0, m, m * FLAT, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2); g.lineWidth = 1; g.strokeStyle = q[2]; g.globalAlpha = q[3]; var steps = Math.ceil((q[1] - q[0]) * U / (1.4 * dpr)); for (var i = 0; i < steps; i++) { var r = (q[0] + (q[1] - q[0]) * i / steps) * U; g.globalAlpha = q[3] * (0.72 + 0.28 * Math.sin(r / dpr * 1.7) * Math.sin(r / dpr * 0.31)); g.lineWidth = 1.7 * dpr; g.beginPath(); g.ellipse(0, 0, r, r * FLAT, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2); g.stroke(); } }); g.globalAlpha = 1; }
    loop(c, function (t) {
      if (!w) return; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.translate(w * 0.5, h * 0.56); g.rotate(TILT);
      var T = calm ? 3 : t, list = MOONS.map(function (m, i) { var a = start[i] + T * 1.5 / m[2]; return [m, Math.cos(a) * m[1] * U, Math.sin(a) * m[1] * U * FLAT, Math.sin(a)]; });
      MOONS.forEach(function (m) { g.beginPath(); g.ellipse(0, 0, m[1] * U, m[1] * U * FLAT, 0, 0, 6.3); g.strokeStyle = "#ffffff1c"; g.lineWidth = dpr; g.stroke(); });
      function dots(front) { list.forEach(function (q) { if (q[3] > 0 !== front) return; var r = q[0][3] * dpr * clamp(U / dpr / 80, 0.6, 1.4); g.beginPath(); g.arc(q[1], q[2], r, 0, 6.3); g.fillStyle = q[0][4]; g.fill(); if (U / dpr > 46) { g.save(); g.translate(q[1], q[2]); g.rotate(-TILT); g.font = "500 " + 12 * dpr + "px Inter"; g.fillStyle = "#d8cfe6"; g.textAlign = "center"; g.fillText(q[0][0], 0, r + 16 * dpr); g.restore(); } }); }
      dots(false); rings(false); g.save(); g.rotate(0); g.drawImage(ball, -U, -U); g.restore(); rings(true); dots(true);
    });
  })();

  // ---- what a Kat does ----
  document.querySelectorAll("#habits [data-kat]").forEach(function (d) {
    var code = d.dataset.kat === "KAT" ? MINE : Kat.forName(d.dataset.kat), what = d.dataset.do;
    if (what === "music") { new LiveKat(d, Kat.set(code, "hat", 5), { pose: 4, mood: 1 }); d.classList.add("nod"); }
    else if (what === "game") new LiveKat(d, code, { pose: 3 });
    else if (what === "nap") new LiveKat(d, code, { pose: 2, mood: 8 }).after = 8;
    else { var hats = [15, 16, 17, 7, 2, 18, 19], i = 0, k = new LiveKat(d, Kat.set(code, "hat", hats[0]), { pose: 5, mood: 1 }), n = Kat.PARTS.filter(function (p) { return p.key === "hat"; })[0].options.length; hats = hats.filter(function (h) { return h < n; }); if (!calm) setInterval(function () { if (!seen.get(d) || k.busy) return; i = (i + 1) % hats.length; k.set(5, 1, Kat.set(code, "hat", hats[i])); k.hop(); }, 2100); }
  });

  // ---- morning ----
  (function () {
    var k = new LiveKat($("waker"), MINE, { pose: 0, mood: 8 }), up = false;
    new Planet($("dawnWorld"), "moon", function (w) { return { big: Math.max(w * 0.8, 700 * dpr), top: 60 * dpr, unit: 1 }; });
    new IntersectionObserver(function (l) { l.forEach(function (e) {
      if (e.isIntersecting && !up) { up = true; if (calm) return k.set(4, 0); k.set(0, 7); setTimeout(function () { k.set(6, 8); k.hop(); }, 700); setTimeout(function () { k.set(4, 1); k.hop(); }, 2100); setTimeout(function () { k.set(4, 0); }, 3600); }
      else if (!e.isIntersecting && up) { up = false; k.set(0, 8); }
    }); }, { threshold: 0.9 }).observe($("waker"));
  })();
  addEventListener("load", function () { still(); }); still(); if (!calm) requestAnimationFrame(tick);
})();
