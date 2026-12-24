// Made by build.py from KatNap's own kat.js
var Kat = (function () {
// How every Kat is described and drawn. KatNap and the website both use this one file, so a Kat looks
// the same in both. It only makes text: a code goes in, an SVG picture comes out.
//
// A code is KAT2- and one character for each part below, in this order. New parts go at the end, and new
// choices go at the end of their list, so that old codes keep meaning the same thing.

var COLOURS = [
    ["", "Automatic"], ["#fffaf0", "Milk"], ["#d9d4e3", "Moonlight"], ["#a7adbd", "Ash"], ["#6c7488", "Smoke"], ["#3a3f55", "Slate"], ["#1d1a28", "Space"],
    ["#f2c79a", "Biscuit"], ["#d99a5e", "Caramel"], ["#a9673a", "Cinnamon"], ["#5c3826", "Cocoa"], ["#ff9d8f", "Salmon"], ["#f0564a", "Coral"], ["#c8262f", "Ruby"], ["#7d1a35", "Wine"],
    ["#ffb45e", "Apricot"], ["#f5822a", "Ginger"], ["#c8500e", "Rust"], ["#fff07a", "Lemon"], ["#ffcf4a", "Gold"], ["#d99a10", "Honey"],
    ["#c5f08a", "Lime"], ["#6fca5a", "Leaf"], ["#2f8f52", "Fern"], ["#1c5c48", "Pine"], ["#8ff0d8", "Mint"], ["#2fb3a5", "Teal"], ["#126a78", "Lagoon"],
    ["#a8dcff", "Sky"], ["#4f9bf0", "Blue"], ["#2a57c8", "Cobalt"], ["#1f2f78", "Midnight"], ["#c9b6ff", "Lilac"], ["#8a63e0", "Violet"], ["#ffb8d9", "Blossom"], ["#ee5f9f", "Magenta"]
];

// Ears to chin
var COATS = [null, ["#9db8ff", "#a268d8", "#ff7a3a", "#ffc06a"], ["#f9bf7c", "#ee8434", "#d8651a", "#ffd3a0"], ["#5a5f80", "#33364f", "#20223a", "#454a6e"], ["#ffffff", "#f4f1ea", "#dfdbe6", "#fff8e7"],
    ["#c3cad6", "#8f9bb0", "#6c788f", "#b9c2d0"], ["#b98a68", "#7d5138", "#5a3524", "#a97c5c"], ["#fff3dc", "#f6dcb2", "#e8bf8a", "#fff0d6"], ["#b8f5d0", "#4fc3a1", "#2b7a9b", "#8fe3ff"], ["#ffd6e7", "#f58fb8", "#d9608f", "#ffc2d8"],
    ["#6a4a80", "#9a2412", "#d8651a", "#eba868"], ["#d4c9ff", "#7d55e0", "#a48cf0", "#cdbfff"], ["#8fb0ee", "#5a4fa6", "#d2453a", "#ee8a56"], ["#a5204f", "#dd2a4a", "#f5783c", "#fed051"], ["#8fd0ff", "#4f97ec", "#ff9a5e", "#ffcf80"]];

// kind: pick (a choice with a picture), colour, slide (0 to 8, 4 is the middle). when: only shown if that part is set.
var PARTS = [
    { key: "coat", group: "Fur", name: "Coat", kind: "pick", options: ["Match my theme", "Nebula", "Ginger", "Midnight", "Snow", "Smoke", "Cocoa", "Cream", "Aurora", "Rose", "Tortoiseshell", "Andromeda", "Event Horizon", "Supernova", "Daybreak", "Mix your own"] },
    { key: "top", group: "Fur", name: "Top of the coat", kind: "colour", when: ["coat", 15], base: 29 },
    { key: "middle", group: "Fur", name: "Middle of the coat", kind: "colour", when: ["coat", 15], base: 33 },
    { key: "bottom", group: "Fur", name: "Bottom of the coat", kind: "colour", when: ["coat", 15], base: 16 },
    { key: "fur", group: "Fur", name: "Length", kind: "pick", options: ["Smooth", "Fluffy cheeks", "Shaggy", "Curly"] },
    { key: "marks", group: "Fur", name: "Markings", kind: "pick", options: ["None", "Tabby", "Mask", "Patches", "Tuxedo", "Star", "Moon", "Spots", "Half and half", "Blaze", "Heart", "Points", "Socks", "Comet", "Ringed planet", "Bandit"] },
    { key: "mark", group: "Fur", name: "Marking colour", kind: "colour", when: ["marks"] },
    { key: "head", group: "Face", name: "Head", kind: "pick", options: ["Round", "Chubby", "Slim", "Square", "Pointed chin"] },
    { key: "nose", group: "Face", name: "Nose", kind: "pick", options: ["Triangle", "Heart", "Button", "Wide", "Tiny"] },
    { key: "nosec", group: "Face", name: "Nose colour", kind: "colour" },
    { key: "mouth", group: "Face", name: "Mouth", kind: "pick", options: ["Kitty", "Smile", "Open", "Fang", "Flat", "Tongue out", "Pout", "Little o", "Smirk", "Two fangs"] },
    { key: "mouthsize", with: "mouth", group: "Face", name: "Mouth size", kind: "slide", ends: ["Small", "Large"] },
    { key: "muzzle", with: "mouth", group: "Face", name: "Nose and mouth height", kind: "slide", ends: ["Low", "High"] },
    { key: "whiskers", group: "Face", name: "Whiskers", kind: "pick", options: ["Classic", "None", "Short", "Long", "Curly", "Droopy", "Starry"] },
    { key: "cheeks", group: "Face", name: "Cheeks", kind: "pick", options: ["Plain", "Blush", "Freckles", "Hearts", "Stars", "Stripes", "Paw prints"] },
    { key: "cheekc", group: "Face", name: "Cheek colour", kind: "colour", when: ["cheeks"] },
    { key: "eyes", group: "Eyes", name: "Eyes", kind: "pick", options: ["Classic", "Round", "Almond", "Sleepy", "Wide", "Tall", "Dots", "Fierce", "Lashes"] },
    { key: "eyec", group: "Eyes", name: "Eye colour", kind: "colour" },
    { key: "eyer", group: "Eyes", name: "Other eye", kind: "colour", when: ["eyec"], auto: "Same" },
    { key: "pupils", group: "Eyes", name: "Pupils", kind: "pick", when: ["eyec"], options: ["Round", "Slit", "Star", "Wide", "Heart", "Crescent", "Planet"] },
    { key: "eyesize", with: "eyes", group: "Eyes", name: "Size", kind: "slide", ends: ["Small", "Large"] },
    { key: "eyegap", with: "eyes", group: "Eyes", name: "Distance", kind: "slide", ends: ["Close", "Apart"] },
    { key: "eyeup", with: "eyes", group: "Eyes", name: "Height", kind: "slide", ends: ["Low", "High"] },
    { key: "eyetilt", with: "eyes", group: "Eyes", name: "Tilt", kind: "slide", ends: ["Droopy", "Upturned"] },
    { key: "brows", group: "Eyes", name: "Brows", kind: "pick", options: ["None", "Soft", "Thick", "Thin", "Worried", "Fierce", "Dots"] },
    { key: "browc", group: "Eyes", name: "Brow colour", kind: "colour", when: ["brows"] },
    { key: "browup", group: "Eyes", name: "Brow height", kind: "slide", when: ["brows"], ends: ["Low", "High"] },
    { key: "ears", group: "Ears", name: "Ears", kind: "pick", options: ["Pointed", "Rounded", "Folded", "Tufted", "Big", "Small", "Curled", "Notched"] },
    { key: "earsize", group: "Ears", name: "Size", kind: "slide", ends: ["Small", "Large"] },
    { key: "earc", with: "ears", group: "Ears", name: "Inside", kind: "colour" },
    { key: "body", group: "Body", name: "Build", kind: "slide", own: true, ends: ["Slim", "Chonky"] },
    { key: "tail", group: "Body", name: "Tail", kind: "pick", whole: true, options: ["Classic", "Fluffy", "Bobtail", "Ringed", "Thin", "Starry tip"] },
    { key: "hat", group: "Clothes", name: "On its head", kind: "pick", options: ["Nothing", "Bow", "Crown", "Space helmet", "Nightcap", "Headphones", "Beanie", "Party hat", "Wizard hat", "Flower", "Halo", "Antennae", "Cap", "Top hat", "Sprout", "Santa hat", "Witch hat", "Bunny ears", "Moon helmet", "Saturn's rings", "Comet crown"], hours: { 18: 10, 19: 25, 20: 50 } },
    { key: "hatc", group: "Clothes", name: "Its colour", kind: "colour", when: ["hat"], base: 17 },
    { key: "face", group: "Clothes", name: "On its face", kind: "pick", options: ["Nothing", "Round glasses", "Square glasses", "Star glasses", "Heart glasses", "Sunglasses", "Visor", "Eye patch", "Monocle"] },
    { key: "facec", group: "Clothes", name: "Its colour", kind: "colour", when: ["face"], base: 6 },
    { key: "neck", group: "Clothes", name: "Round its neck", kind: "pick", options: ["Nothing", "Bell", "Bandana", "Scarf", "Bow tie", "Tie", "Medal", "Planet tag", "Pearls"] },
    { key: "neckc", group: "Clothes", name: "Its colour", kind: "colour", when: ["neck"], base: 13 },
    { key: "outfit", group: "Clothes", name: "Outfit", kind: "pick", whole: true, options: ["Nothing", "Jumper", "Striped jumper", "Star shirt", "Hoodie", "Space suit", "Moonwalker suit", "Nebula suit"], hours: { 6: 15, 7: 100 } },
    { key: "outfitc", group: "Clothes", name: "Its colour", kind: "colour", when: ["outfit"], base: 30 },
    { key: "held", group: "Clothes", name: "Next to it", kind: "pick", whole: true, options: ["Nothing", "Yarn", "Fish", "Star", "Mug", "Book", "Toy mouse", "Little planet", "Flower", "Ice lolly"] },
    { key: "heldc", group: "Clothes", name: "Its colour", kind: "colour", when: ["held"], base: 12 },
    { key: "mood", group: "Picture", name: "Expression", kind: "pick", picture: true, options: ["Everyday", "Happy", "Laughing", "Wink", "In love", "Star-struck", "Surprised", "Sleepy", "Asleep", "Sad", "Crying", "Angry", "Grumpy", "Smug", "Silly", "Dizzy", "Shy", "Cool", "Thinking"] },
    { key: "pose", group: "Picture", name: "Pose", kind: "pick", picture: true, options: ["Head", "Head and shoulders", "Sitting", "Waving", "Lying down", "Tucked in", "Curled up", "Playing", "Stretching", "Belly up", "Floating", "Peeking"] },
    { key: "back", group: "Picture", name: "Background", kind: "pick", picture: true, options: ["Night sky", "Sunset", "Plain", "Aurora", "On the Moon", "On Mars", "Saturn", "Earthrise", "Paw prints", "Hearts", "Sunburst", "See-through"] },
    { key: "backc", group: "Picture", name: "Background colour", kind: "colour", base: 33 }
];
var GROUPS = ["Fur", "Face", "Eyes", "Ears", "Body", "Clothes", "Picture"];
// Colours and sliders are shown with the choice they belong to
var SECTIONS = [];
PARTS.forEach(function (p, i) {
    if (p.kind === "pick" || p.own) SECTIONS.push({ key: p.key, group: p.group, name: p.name, parts: [i] });
    else SECTIONS.filter(function (s, n) { return p.with ? s.key === p.with : n === SECTIONS.length - 1; })[0].parts.push(i);
});
var AT = {}; PARTS.forEach(function (p, i) { AT[p.key] = i; });
var LENGTH = PARTS.length;
var PLAIN = "KAT2-" + PARTS.map(function (p) { return p.kind === "slide" ? "4" : "0"; }).join("");
// The poses of GKat and of pictures: index into POSES
var POSE = [-1, 4, 4, 5, 0, 1, 2, 3, 6, 7, 8, 9];

// ---- codes ----
function count(i) { var p = PARTS[i]; return p.kind === "slide" ? 9 : p.kind === "colour" ? COLOURS.length : p.options.length; }
function ok(code) { return /^KAT1-[0-9A-Z]{10}$/.test(code) || (/^KAT2-[0-9A-Z]+$/.test(code) && code.length === 5 + LENGTH); }
// Finds a code in someone's profile text
function find(text) { var m = /KAT2-[0-9A-Z]+|KAT1-[0-9A-Z]{10}/.exec(String(text)); return m && ok(m[0]) ? m[0] : ""; }
function set(code, i, v) { if (typeof i === "string") i = AT[i]; var c = modern(code).split(""); c[5 + i] = v.toString(36).toUpperCase(); return c.join(""); }
function get(code, i) { if (typeof i === "string") i = AT[i]; var v = parseInt(modern(code)[5 + i], 36); return v < count(i) ? v : 0; }
function read(code) { code = modern(code); var k = {}; for (var i = 0; i < LENGTH; i++) { var v = parseInt(code[5 + i], 36); k[PARTS[i].key] = v < count(i) ? v : 0; } return k; }
// 0.1 had ten parts. Those Kats keep their looks.
function modern(code) {
    if (code && code[3] === "2" && ok(code)) return code;
    if (!ok(code)) return PLAIN;
    var o = code.slice(5).split("").map(function (x) { return parseInt(x, 36); }), c = PLAIN.split("");
    function put(key, v) { c[5 + AT[key]] = (v || 0).toString(36).toUpperCase(); }
    put("coat", o[0] < 15 ? o[0] : 0); put("marks", o[1] < 8 ? o[1] : 0); put("mark", [0, 1, 6, 16, 10, 4, 19, 33, 26][o[2]]);
    put("eyec", [0, 19, 22, 29, 32, 16, 29][o[3]]); if (o[3] === 6) put("eyer", 19); put("pupils", o[4] < 4 ? o[4] : 0); put("ears", o[5] < 4 ? o[5] : 0);
    put("nosec", [0, 11, 6, 9][o[6]]);
    var colour = [17, 13, 19, 23, 29, 33, 34, 1][o[8]];
    if (o[7] === 1) { put("neck", 1); put("neckc", colour); } else if (o[7] === 4) { put("face", 1); put("facec", colour); }
    else if (o[7] > 0) { put("hat", [0, 0, 1, 3, 0, 2, 5, 4][o[7]]); put("hatc", colour); }
    put("fur", o[9] === 1 ? 1 : 0);
    return c.join("");
}
function shows(code, i) { var w = PARTS[i].when; if (!w) return true; var v = get(code, w[0]); return w.length > 1 ? v === w[1] : v > 0; }
function locked(i, v, hours) { var h = PARTS[i].hours; return h && h[v] && !(hours >= h[v]) ? h[v] : 0; }

function roll(next, dressed) {
    var c = PLAIN;
    function pick(key, from, odds) { if (odds !== undefined && next() >= odds) return; var i = AT[key], n = count(i), p = PARTS[i]; if (p.hours) n = Math.min.apply(null, Object.keys(p.hours).map(Number)); c = set(c, i, from + Math.floor(next() * (n - from))); }
    function near(key) { c = set(c, key, 3 + Math.floor(next() * 3)); }
    pick("coat", 1); c = set(c, "top", 1 + Math.floor(next() * 35)); c = set(c, "middle", 1 + Math.floor(next() * 35)); c = set(c, "bottom", 1 + Math.floor(next() * 35));
    pick("fur", 1, 0.4); pick("marks", 1, 0.7); pick("mark", 1, 0.3); pick("head", 0); pick("nose", 0, 0.5); pick("nosec", 1, 0.3); pick("mouth", 1, 0.35); near("mouthsize"); near("muzzle"); pick("whiskers", 1, 0.3); pick("cheeks", 1, 0.35);
    pick("eyes", 1, 0.55); pick("eyec", 1, 0.75); pick("eyer", 1, 0.08); pick("pupils", 0, 0.6); near("eyesize"); near("eyegap"); near("eyeup"); near("eyetilt"); pick("brows", 1, 0.2);
    pick("ears", 0, 0.7); near("earsize"); pick("body", 1); pick("tail", 1, 0.5);
    if (dressed) { pick("hat", 1, 0.45); pick("hatc", 1); pick("face", 1, 0.2); pick("facec", 1); pick("neck", 1, 0.35); pick("neckc", 1); pick("outfit", 1, 0.3); pick("outfitc", 1); }
    return c;
}
// Someone whose Kat nobody knows: plain grey, with nothing on it
var BASE = set(PLAIN, "coat", 5);
function surprise() { return roll(Math.random, true); }
// Always the same made-up Kat for the same name. The website's pretend friends use it
function forName(name) {
    var h = 2166136261, s = String(name);
    for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    return roll(function () { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9) >>> 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; }, false);
}
// What it wears on special days, if nothing is chosen for them: [hat, colour], or null
function holiday(date, birthday) {
    var m = date.getMonth() + 1, d = date.getDate();
    if (birthday && birthday === (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d) return [7, 35];
    if (m === 12 && d >= 18 && d <= 26) return [15, 13];
    if ((m === 12 && d === 31) || (m === 1 && d === 1)) return [7, 19];
    if (m === 10 && d >= 25) return [16, 33];
    if (m === 2 && d === 14) return [1, 13];
    if (m === 7 && d === 20) return [3, 1];   // the first people on the Moon
    if (m === 8 && d === 8) return [2, 19];   // International Cat Day
    return null;
}

// ---- colour sums ----
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function rgb(a) { return "#" + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
function mix(a, b, t) { a = hex(a); b = hex(b); return rgb(a.map(function (v, i) { return v + (b[i] - v) * t; })); }
function dark(c, t) { return mix(c, "#120d1e", t === undefined ? 0.28 : t); }
function pale(c, t) { return mix(c, "#ffffff", t === undefined ? 0.35 : t); }
function light(c) { var a = hex(c); return (Math.max(a[0], a[1], a[2]) + Math.min(a[0], a[1], a[2])) / 510; }

// ---- drawing ----
var INK = "#1a1026";
function shape(d, fill, o) {
    o = o || {};
    return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (o.s ? ' stroke="' + o.s + '" stroke-width="' + (o.w || 4) + '" stroke-linecap="round" stroke-linejoin="round"' : "")
        + (o.so !== undefined ? ' stroke-opacity="' + o.so + '"' : "") + (o.fo !== undefined ? ' fill-opacity="' + o.fo + '"' : "") + (o.o !== undefined ? ' opacity="' + o.o + '"' : "") + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : "") + "/>";
}
function pen(d, colour, w, o) { o = o || {}; o.s = colour; o.w = w; return shape(d, "", o); }
function disc(x, y, rx, ry, fill, o) { ry = ry || rx; return shape("M" + (x - rx) + " " + y + "A" + rx + " " + ry + " 0 1 0 " + (x + rx) + " " + y + "A" + rx + " " + ry + " 0 1 0 " + (x - rx) + " " + y + "Z", fill, o); }
function put(t, inside) { return inside ? '<g transform="' + t + '">' + inside + "</g>" : ""; }
function flip(inside) { return put("matrix(-1 0 0 1 256 0)", inside); }
function star(x, y, r, fill, o) { // four points, like the ones in the sky
    var q = r * 0.2; return shape("M" + x + " " + (y - r) + "Q" + (x + q) + " " + (y - q) + " " + (x + r) + " " + y + "Q" + (x + q) + " " + (y + q) + " " + x + " " + (y + r) + "Q" + (x - q) + " " + (y + q) + " " + (x - r) + " " + y + "Q" + (x - q) + " " + (y - q) + " " + x + " " + (y - r) + "Z", fill, o);
}
function star5(x, y, r, fill, o) { var d = ""; for (var i = 0; i < 10; i++) { var a = Math.PI * (i / 5 - 0.5), e = i % 2 ? r * 0.48 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * e).toFixed(1) + " " + (y + Math.sin(a) * e).toFixed(1); } return shape(d + "Z", fill, o); }
function heart(x, y, r, fill, o) { return put("translate(" + x + " " + y + ") scale(" + r / 10 + ")", shape("M0 9C-11 1 -11 -8 -5 -8.500C-2 -8.700 0 -6 0 -4.500C0 -6 2 -8.700 5 -8.500C11 -8 11 1 0 9Z", fill, o)); }
function paw(x, y, r, fill, o) { return put("translate(" + x + " " + y + ") scale(" + r / 10 + ")", disc(0, 4, 5.4, 4.6, fill, o) + disc(-7, -1.500, 2.3, 3, fill, o) + disc(-2.600, -5.600, 2.3, 3.1, fill, o) + disc(2.600, -5.600, 2.3, 3.1, fill, o) + disc(7, -1.500, 2.3, 3, fill, o)); }
function planet(x, y, r, fill, ring) { return pen("M" + (x - r * 1.7) + " " + (y + r * 0.45) + "C" + (x - r * 1.9) + " " + (y - r * 0.1) + " " + (x + r * 1.3) + " " + (y - r * 1.1) + " " + (x + r * 1.7) + " " + (y - r * 0.45), ring, r * 0.24) + disc(x, y, r, r, fill) + pen("M" + (x - r * 1.7) + " " + (y + r * 0.45) + "C" + (x - r * 1.3) + " " + (y + r * 1.05) + " " + (x + r * 1.9) + " " + (y + r * 0.15) + " " + (x + r * 1.7) + " " + (y - r * 0.45), ring, r * 0.24); }

// The right half of each head, from the top to the chin. The left half is its mirror image.
var HEADS = [
    [67, [176, 67, 206, 92, 214, 116], [222, 132, 224, 146, 221, 160], [214, 203, 178, 226, 128, 226]],
    [70, [172, 70, 203, 88, 213, 113], [226, 132, 233, 152, 229, 168], [220, 210, 182, 228, 128, 228]],
    [64, [170, 64, 197, 88, 205, 114], [211, 132, 211, 148, 206, 163], [198, 200, 168, 228, 128, 228]],
    [69, [180, 66, 207, 84, 214, 112], [220, 134, 222, 156, 220, 176], [216, 210, 184, 226, 128, 226]],
    [68, [180, 68, 212, 92, 218, 118], [223, 138, 218, 157, 207, 173], [190, 201, 156, 227, 128, 230]]];
function headPath(n, half) {
    var h = HEADS[n], d = "M128 " + h[0] + "C" + h[1].join(" ") + "C" + h[2].join(" ") + "C" + h[3].join(" ");
    if (half) return d + "Z";
    var p = [[128, h[0]]]; [h[1], h[2], h[3]].forEach(function (c) { p.push([c[0], c[1]], [c[2], c[3]], [c[4], c[5]]); });
    p = p.map(function (q) { return [256 - q[0], q[1]]; }).reverse();
    for (var i = 1; i < p.length; i += 3) d += "C" + [p[i], p[i + 1], p[i + 2]].join(" ").replace(/,/g, " ");
    return d + "Z";
}
var EARS = [
    ["M44 128L45 54C42 37 57 29 70 41L112 84L98 130Z", "M61 61C61 56 65 55 69 58L88 77C76 83 67 90 60 98Z"],
    ["M40 128C30 92 34 58 54 52C76 47 100 64 114 86L98 130Z", "M52 96C48 78 54 66 64 66C75 67 84 74 92 82C76 86 62 92 52 96Z"],
    ["M42 124C34 84 48 62 72 62C94 62 110 74 120 90L98 130Z", ""],
    ["M44 128L45 54C42 37 57 29 70 41L112 84L98 130Z", "M61 61C61 56 65 55 69 58L88 77C76 83 67 90 60 98Z"],
    ["M46 134L22 38C18 20 34 10 50 24L118 84L98 132Z", "M42 48C40 40 46 37 52 42L92 78C78 84 68 94 61 108Z"],
    ["M50 122L56 74C55 62 65 57 74 65L106 88L96 124Z", "M67 79C66 75 70 73 73 76L87 87C79 91 73 96 68 102Z"],
    ["M44 128C38 98 34 72 46 52C53 41 68 38 73 49C76 57 69 62 72 69C82 72 102 77 116 88L98 130Z", "M54 98C49 80 49 66 54 58C57 70 63 78 74 81C81 83 87 84 91 86C77 90 64 94 54 98Z"],
    ["M44 128L45 92L56 85L45 77L45 54C42 37 57 29 70 41L112 84L98 130Z", "M62 62C62 57 65 55 69 58L88 77C76 83 68 90 62 98Z"]];

function coatOf(k, themed) { return k.coat === 15 ? [pale(COLOURS[k.top || 29][0], 0.3), COLOURS[k.top || 29][0], COLOURS[k.middle || 33][0], COLOURS[k.bottom || 16][0]] : COATS[k.coat] || COATS[themed || 1]; }
function markOf(k, coat) {
    if (k.mark) return COLOURS[k.mark][0];
    var s = light(coat[1]);
    if (k.marks === 4 || k.marks === 9 || k.marks === 12) return s > 0.8 ? "#6c7488" : "#fffaf0";
    if ([5, 6, 13, 14].indexOf(k.marks) >= 0) return s > 0.8 ? "#e0a020" : "#fff0c8";
    if (k.marks === 10) return s > 0.8 ? "#f58fb8" : "#ffd0dc";
    return s < 0.3 ? "#8f95bd" : dark(coat[2], s > 0.8 ? 0.45 : 0.4);
}
function tone(k, key) { return COLOURS[k[key] || PARTS[AT[key]].base || 0][0]; }
function slide(v) { return (v - 4) / 4; }

// What each expression does: eyes (left, right), brows, mouth, extras, where it looks
var MOODS = [
    {}, { eyes: ["happy", "happy"], mouth: "smile" }, { eyes: ["happy", "happy"], mouth: "laugh" }, { eyes: ["open", "happy"], mouth: "smirk" }, { eyes: ["heart", "heart"], mouth: "smile", more: "hearts" },
    { eyes: ["star", "star"], mouth: "laugh", more: "sparks" }, { eyes: ["wide", "wide"], brows: "up", mouth: "o" }, { eyes: ["half", "half"], mouth: "flat" }, { eyes: ["closed", "closed"], mouth: "tiny", more: "zzz" },
    { eyes: ["open", "open"], brows: "worried", mouth: "pout", look: [0, 0.5] }, { eyes: ["shut", "shut"], brows: "worried", mouth: "wobble", more: "tears" }, { eyes: ["cut", "cut"], brows: "fierce", mouth: "growl", more: "cross" },
    { eyes: ["half", "half"], brows: "fierce", mouth: "pout" }, { eyes: ["half", "half"], brows: "one", mouth: "smirk", look: [0.7, 0] }, { eyes: ["open", "squeeze"], mouth: "tongue" }, { eyes: ["spiral", "spiral"], mouth: "wobble", more: "birds" },
    { eyes: ["open", "open"], brows: "worried", mouth: "tiny", more: "blush", look: [0.8, 0.7] }, { eyes: ["open", "open"], mouth: "smirk", more: "shades" }, { eyes: ["open", "open"], brows: "one", mouth: "flat", more: "dots", look: [0.7, -0.9] }
];
// The few moods the desktop uses by itself
var EVERYDAY = { awake: 0, happy: 1, asleep: 8, wow: 6 };

var EYES = ["M-14 0A14 20 0 1 0 14 0A14 20 0 1 0 -14 0Z", "M-19 0A19 19 0 1 0 19 0A19 19 0 1 0 -19 0Z", "M-21 5C-13 -15 9 -20 21 -9C20 11 -3 21 -21 5Z", "M-20 -4Q0 -9 20 -4C20 12 12 19 0 19C-12 19 -20 12 -20 -4Z", "M-21 0A21 25 0 1 0 21 0A21 25 0 1 0 -21 0Z", "M-11 0A11 26 0 1 0 11 0A11 26 0 1 0 -11 0Z", "M-8 0A8 9 0 1 0 8 0A8 9 0 1 0 -8 0Z", "M-20 -14L19 -3C21 12 12 19 0 19C-14 19 -22 6 -20 -14Z", "M-14 0A14 20 0 1 0 14 0A14 20 0 1 0 -14 0Z"];
function pupil(n, y) {
    y = y || 0;
    return [disc(0, y, 11, 14, INK), disc(0, y, 5, 18, INK), star(0, y, 18, INK), disc(0, y, 16, 18, INK), heart(0, y, 14, INK), shape("M5 " + (y - 15) + "A15 15 0 1 0 5 " + (y + 15) + "A17 17 0 0 1 5 " + (y - 15) + "Z", INK), planet(0, y, 8, INK, INK)][n];
}
// One eye, around 0,0. The left one; the right one is mirrored except for its shine.
function eye(k, how, colour, small, right) {
    var ink = colour ? "" : INK, line = small ? 13 : 8, m = right ? -1 : 1;
    if (how === "happy") return { still: pen("M-18 6Q0 -14 18 6", k.ink, line) };
    if (how === "closed") return { still: pen("M-18 -2Q0 14 18 -2", k.ink, line) };
    if (how === "shut") return { still: pen("M-18 -4Q0 12 18 -4M-14 6L-18 11M14 6L18 11", k.ink, line) };
    if (how === "squeeze") return { still: pen(right ? "M14 -12L-12 0L14 12" : "M-14 -12L12 0L-14 12", k.ink, line) };
    if (how === "heart") return { still: heart(0, 1, 25, "#f0466a", { s: "#8a1730", w: 1.6 }) + disc(-9, -8, 4.5, 3.5, "#ffffff", { fo: 0.8 }) };
    if (how === "star") return { still: star5(0, 1, 27, "#ffcf4a", { s: "#a06a10", w: 4 }) + disc(-6, -5, 4, 4, "#ffffff", { fo: 0.8 }) };
    if (how === "spiral") return { still: pen("M0 0C4 -4 8 2 3 6C-4 11 -12 4 -9 -5C-5 -16 10 -17 15 -5C20 9 8 21 -5 20", k.ink, 6) };
    var n = how === "half" ? 3 : how === "cut" ? 7 : how === "wide" ? 4 : k.eyes, d = EYES[n], big = how === "wide" ? 1.08 : 1;
    if (small) { // at menu bar size an eye is a blob
        return { moves: put("scale(" + big + ")", disc(0, 0, n === 6 ? 13 : 17, how === "half" ? 14 : n === 6 ? 14 : 24, colour ? dark(colour, 0.15) : INK) + (colour ? disc(0, 0, 7, 15, INK) : disc(4 * m, -10, 7, 7, "#ffffff"))) };
    }
    var lid = n === 3 ? pen("M-23 -4Q0 -10 23 -4", INK, 6) : n === 7 ? pen("M" + -24 + " -16L23 -3", INK, 7) : "", lash = n === 8 ? pen("M-13 -11L-23 -18M-15 -3L-26 -6M-8 -18L-14 -27", INK, 5) : "";
    if (!colour) return { moves: put("scale(" + 1.02 * big * m + " " + 1.02 * big + ")", shape(d, INK) + lid + lash) + put("scale(" + big + ")", disc(5 * (n === 6 ? 0.5 : 1), n === 3 || n === 7 ? 2 : n === 6 ? -3 : n === 2 ? -4 : -10, n === 6 ? 3 : 5.5, 0, "#ffffff")) };
    var grown = n === 0 || n === 8 ? [1.55, 1.15] : n === 5 ? [1.5, 1] : n === 6 ? [1.7, 1.7] : [1.12, 1.08], low = n === 3 || n === 7 ? 5 : 0, tiny = n === 6 ? 0.6 : n === 5 ? 0.85 : n === 3 || n === 7 ? 0.8 : 1;
    return {
        still: put("scale(" + grown[0] * big * m + " " + grown[1] * big + ")", shape(d, colour, { s: INK, w: 3.4 })) + put("scale(" + m + " 1)", lid ? put("scale(1.1)", lid) : "") + (lash ? put("scale(" + 1.45 * m + " 1.1)", lash) : ""),
        moves: put("translate(0 " + low + ") scale(" + tiny * big + ")", pupil(k.pupils)) + disc(6 * tiny, low - 9 * tiny, 5.5 * tiny, 0, "#ffffff")
    };
}
var BROWS = { soft: ["M-17 4Q-2 -8 17 -2", 7], thick: ["M-18 4Q-2 -7 18 0", 13], thin: ["M-17 3Q0 -9 17 0", 4], worried: ["M-17 5Q0 -2 15 -11", 7], fierce: ["M-18 -9Q0 -2 16 8", 9], dots: ["M0 -2L0.1 -2", 15], up: ["M-16 -4Q0 -16 16 -6", 7] };
function mouth(k, how) {
    var line = k.lip, red = "#7a2233", w = "M114 186Q121 194 128 184Q135 194 142 186";
    if (how === undefined) how = ["kitty", "smile", "laugh", "fang", "flat", "tongue", "pout", "o", "smirk", "fangs"][k.mouth];
    if (how === "smile") return pen("M106 184Q128 206 150 184", line, 5);
    if (how === "laugh") return shape("M108 185Q128 180 148 185Q147 212 128 212Q109 212 108 185Z", red, { s: line, w: 4 }) + shape("M116 204Q128 194 140 204Q136 210 128 210Q120 210 116 204Z", "#ff8fa3");
    if (how === "fang") return pen(w, line, 5) + shape("M117 190L121 200L125 189Z", "#ffffff");
    if (how === "fangs") return pen("M110 186Q128 194 146 186", line, 5) + shape("M115 189L119 200L123 191ZM141 189L137 200L133 191Z", "#ffffff");
    if (how === "flat") return pen("M116 189L140 189", line, 5);
    if (how === "tongue") return shape("M120 189Q119 207 128 207Q137 207 136 189Q132 192 128 187Q124 192 120 189Z", "#ff8fa3", { s: dark("#ff8fa3", 0.25), w: 2 }) + pen(w, line, 5);
    if (how === "pout") return pen("M116 193Q128 181 140 193", line, 5);
    if (how === "o") return disc(128, 193, 7, 9, red, { s: line, w: 4 });
    if (how === "tiny") return pen("M121 187Q128 193 135 187", line, 5);
    if (how === "smirk") return pen("M114 188Q128 197 146 182", line, 5);
    if (how === "wobble") return pen("M110 192Q116 184 122 191Q128 198 134 191Q140 184 146 192", line, 5);
    if (how === "growl") return shape("M108 196Q128 182 148 196Q146 206 128 204Q110 206 108 196Z", "#ffffff", { s: line, w: 4 }) + pen("M118 192L118 203M128 190L128 203M138 192L138 203", line, 3);
    return pen(w, line, 5);
}

// ---- things to wear, over the head ----
function hatBack(n, c) {
    if (n === 5) return pen("M30 146C20 60 80 24 128 24C176 24 236 60 226 146", c, 15);
    if (n === 19) return pen("M-22 92A150 27 0 0 1 278 92", c, 7) + pen("M-4 92A132 19 0 0 1 260 92", pale(c, 0.25), 13);
    if (n === 10) return "";
    if (n === 17) return ["M84 86C62 40 54 -40 76 -52C100 -62 116 20 116 78Z", "M172 86C194 40 202 -40 180 -52C156 -62 140 20 140 78Z"].map(function (d) { return shape(d, c, { s: dark(c), w: 4 }); }).join("") + shape("M88 60C76 20 74 -26 82 -32C94 -36 104 24 104 62ZM168 60C180 20 182 -26 174 -32C162 -36 152 24 152 62Z", "#ffb8c8");
    return "";
}
function hat(n, c, small) {
    var d = dark(c), p = pale(c), e = { s: d, w: 4 };
    switch (n) {
    case 1: return shape("M182 78C164 52 146 56 146 76C146 98 164 102 182 86C200 104 222 100 222 78C222 58 200 54 182 78Z", c, e) + disc(183, 81, 11, 11, d);
    case 2: return shape("M92 74L86 30L108 50L128 22L148 50L170 30L164 74Q128 64 92 74Z", c, e) + disc(128, 55, 7, 7, "#ffffff");
    case 3: return shape("M8 132A120 120 0 1 1 248 132A120 120 0 1 1 8 132Z", "url(#glass)", { s: "#e8f1ff", w: small ? 12 : 7 }) + pen("M38 92Q54 52 90 34", "#ffffff", 9, { so: 0.8 }) + pen("M62 232Q128 258 194 232", c, 17);
    case 4: return shape("M70 84C80 34 128 2 178 14C214 22 232 50 234 78C220 62 200 56 184 60C190 68 192 76 190 86Q128 58 70 84Z", c, e) + pen("M68 90Q128 62 192 92", "#fff8e7", 17) + disc(235, 90, 15, 15, "#fff8e7");
    case 5: return shape("M18 128Q18 116 32 116Q48 116 48 130L48 172Q48 186 32 186Q18 186 18 174ZM238 128Q238 116 224 116Q208 116 208 130L208 172Q208 186 224 186Q238 186 238 174Z", c, { s: dark(c, 0.4), w: 4 });
    case 6: return shape("M66 92C62 40 92 20 128 20C164 20 194 40 190 92Q128 66 66 92Z", c, e) + pen("M96 34L92 74M128 24L128 66M160 34L164 74", d, 4, { so: 0.5 }) + pen("M66 92Q128 64 190 92", p, 18) + disc(128, 16, 15, 15, p, { s: d, w: 3 });
    case 7: return shape("M94 76L124 -34Q128 -42 132 -34L162 76Q128 62 94 76Z", c, e) + pen("M107 34L143 20M100 60L153 40", p, 8) + star5(128, -40, 17, "#ffcf4a", { s: "#a06a10", w: 3 });
    case 8: return shape("M88 70C98 30 104 -20 142 -62C150 -70 160 -64 156 -52C146 -20 160 30 168 70Q128 54 88 70Z", c, e) + shape("M44 84Q128 44 212 84Q214 94 200 92Q128 66 56 92Q42 94 44 84Z", d) + star(120, 26, 13, "#ffe9a0") + star(143, -14, 9, "#ffe9a0") + shape("M136 40A12 12 0 1 0 150 54A10 10 0 0 1 136 40Z", "#ffe9a0");
    case 9: return put("translate(176 74)", [0, 72, 144, 216, 288].map(function (a) { return put("rotate(" + a + ")", disc(0, -15, 10, 12, c, { s: d, w: 3 })); }).join("") + disc(0, 0, 8.5, 0, "#ffcf4a", { s: "#a06a10", w: 2 }));
    case 10: return disc(128, 8, 48, 13, "none", { s: dark("#ffcf4a", 0.12), w: 13 }) + disc(128, 8, 48, 13, "none", { s: "#ffe9a0", w: 6 });
    case 11: return pen("M104 72Q96 34 80 14M152 72Q160 34 176 14", d, 6) + star5(78, 6, 17, c, e) + star5(178, 6, 17, c, e) + pen("M76 88Q128 58 180 88", c, 9);
    case 12: return shape("M74 88C70 44 98 28 128 28C158 28 186 44 182 88Q128 68 74 88Z", c, e) + shape("M66 92Q128 58 190 92Q214 92 226 104Q190 98 160 96Q110 84 66 92Z", d) + pen("M128 28L128 70", d, 3, { so: 0.5 }) + star(128, 54, 11, p);
    case 13: return shape("M88 68L80 -26Q128 -40 176 -26L168 68Q128 54 88 68Z", c, e) + pen("M88 48Q128 34 168 48", pale(c, 0.5), 14) + shape("M50 80Q128 40 206 80Q210 92 196 90Q128 62 60 90Q46 92 50 80Z", c, e);
    case 14: return pen("M128 70Q126 44 132 24", "#2f8f52", 6) + shape("M132 28C112 30 96 16 94 -2C116 -6 132 8 132 28Z", c === tone({}, "hatc") ? "#6fca5a" : c, { s: "#1c5c48", w: 4 }) + shape("M132 28C134 8 150 -8 172 -6C172 14 154 30 132 28Z", c === tone({}, "hatc") ? "#8fdc6a" : p, { s: "#1c5c48", w: 4 });
    case 15: return shape("M72 82C84 34 126 -4 176 4C206 10 222 38 224 66C212 54 200 48 184 50C190 62 192 74 188 84Q128 56 72 82Z", c, e) + pen("M68 90Q128 60 192 90", "#fffaf0", 21) + disc(225, 80, 16, 16, "#fffaf0", { s: "#d9d4e3", w: 2 });
    case 16: return shape("M90 66C102 30 104 -8 134 -40C142 -50 158 -46 152 -34C142 -12 158 30 168 66Q128 52 90 66Z", dark(c, 0.55), { s: "#0d0a16", w: 4 }) + pen("M94 54Q128 40 164 54", c, 13) + shape("M34 86Q128 40 222 86Q226 98 208 94Q128 66 48 94Q30 98 34 86Z", dark(c, 0.55), { s: "#0d0a16", w: 4 }) + shape("M118 42L138 42L138 58L118 58Z", "none", { s: "#ffcf4a", w: 5 });
    case 17: return "";
    case 18: return shape("M8 132A120 120 0 1 1 248 132A120 120 0 1 1 8 132Z", "url(#glass)", { s: "#f4f1ea", w: small ? 12 : 11 }) + pen("M38 92Q54 52 90 34", "#ffffff", 9, { so: 0.8 }) + shape("M2 118Q-12 132 2 156L20 160L20 114ZM254 118Q268 132 254 156L236 160L236 114Z", c, e) + pen("M56 230Q128 262 200 230", "#f4f1ea", 22) + pen("M56 230Q128 262 200 230", c, 7) + pen("M206 30L222 0", "#a7adbd", 6) + disc(224, -4, 9, 9, c, e);
    case 19: return pen("M-4 92A132 19 0 0 0 260 92", pale(c, 0.25), 13) + pen("M-22 92A150 27 0 0 0 278 92", c, 7);
    case 20: return pen("M70 84Q128 52 186 84", c, 10) + pen("M100 50Q70 20 34 16M112 40Q92 4 62 -12M130 36Q126 0 108 -30", "url(#trail)", 10) + star5(128, 50, 25, c, e) + star5(84, 68, 13, p, { s: d, w: 3 }) + star5(172, 68, 13, p, { s: d, w: 3 });
    }
    return "";
}
function faceWear(n, c, small) {
    var w = small ? 13 : 8, o = { s: c, w: w, fo: 0.16 };
    var legs = pen("M121 142Q128 135 135 142M55 142L38 134M201 142L218 134", c, w);
    switch (n) {
    case 1: return shape("M55 146A33 33 0 1 0 121 146A33 33 0 1 0 55 146ZM135 146A33 33 0 1 0 201 146A33 33 0 1 0 135 146Z", "#ffffff", o) + legs;
    case 2: return shape("M64 118L112 118Q121 118 121 127L121 164Q121 173 112 173L64 173Q55 173 55 164L55 127Q55 118 64 118ZM144 118L192 118Q201 118 201 127L201 164Q201 173 192 173L144 173Q135 173 135 164L135 127Q135 118 144 118Z", "#ffffff", o) + legs;
    case 3: return star5(88, 148, 45, "#ffe9a0", { s: c, w: w, fo: 0.35 }) + star5(168, 148, 45, "#ffe9a0", { s: c, w: w, fo: 0.35 }) + pen("M122 140L134 140", c, w);
    case 4: return put("translate(88 150) scale(4.1)", shape("M0 9C-11 1 -11 -8 -5 -8.500C-2 -8.700 0 -6 0 -4.500C0 -6 2 -8.700 5 -8.500C11 -8 11 1 0 9Z", "#ffb8d9", { s: c, w: w / 4.1, fo: 0.35 })) + put("translate(168 150) scale(4.1)", shape("M0 9C-11 1 -11 -8 -5 -8.500C-2 -8.700 0 -6 0 -4.500C0 -6 2 -8.700 5 -8.500C11 -8 11 1 0 9Z", "#ffb8d9", { s: c, w: w / 4.1, fo: 0.35 })) + pen("M122 140L134 140", c, w);
    case 5: return shape("M50 122Q88 114 124 124Q128 126 132 124Q168 114 206 122Q208 178 170 178Q136 178 130 142Q128 138 126 142Q120 178 86 178Q48 178 50 122Z", dark(c, 0.2), { s: c, w: 6 }) + pen("M66 134L80 160M148 134L162 160", "#ffffff", 7, { so: 0.35 }) + pen("M50 126L34 120M206 126L222 120", c, w);
    case 6: return shape("M34 128Q128 106 222 128Q226 166 196 170Q128 158 60 170Q30 166 34 128Z", c, { s: dark(c), w: 5, fo: 0.72 }) + pen("M52 136Q90 126 120 126", "#ffffff", 7, { so: 0.6 });
    case 7: return pen("M34 104L212 128", c, 8) + shape("M56 126Q88 112 120 126Q124 174 88 178Q52 174 56 126Z", c, { s: dark(c), w: 4 }) + star(88, 146, 14, pale(c, 0.6));
    case 8: return shape("M135 146A33 33 0 1 0 201 146A33 33 0 1 0 135 146Z", "#ffffff", o) + pen("M194 168Q214 196 200 232", c, 4);
    }
    return "";
}
function neck(n, c) {
    var d = dark(c), p = pale(c), e = { s: d, w: 4 }, band = "M62 204Q128 246 194 204";
    switch (n) {
    case 1: return pen(band, c, 15) + shape("M112 234A16 16 0 1 0 144 234A16 16 0 1 0 112 234Z", "#ffd25e", { s: "#a06a10", w: 4 }) + pen("M128 236L128 247", "#a06a10", 4);
    case 2: return shape("M58 200Q128 246 198 200Q194 216 184 222Q154 250 128 268Q102 250 72 222Q62 216 58 200Z", c, e) + [[96, 226], [128, 238], [160, 226], [114, 246], [142, 246]].map(function (q) { return disc(q[0], q[1], 4, 4, p); }).join("");
    case 3: return shape("M150 224Q176 236 172 268Q170 282 156 280L136 278Q142 250 132 232Z", d, { s: dark(c, 0.45), w: 4 }) + pen("M60 206Q128 250 196 206", d, 29) + pen("M60 206Q128 250 196 206", c, 23) + pen("M86 214L82 230M112 224L110 240M144 224L146 240M170 214L174 230", p, 6, { so: 0.8 });
    case 4: return pen(band, d, 8) + shape("M128 236C112 216 92 216 92 232C92 252 112 254 128 240C144 254 164 252 164 232C164 216 144 216 128 236Z", c, e) + disc(128, 238, 9, 9, d);
    case 5: return pen("M66 206Q128 244 190 206", "#fffaf0", 13) + shape("M116 226L140 226L136 240L146 272L128 286L110 272L120 240Z", c, e) + pen("M118 254L138 264", p, 6);
    case 6: return pen("M74 208Q100 234 128 246Q156 234 182 208", c, 11) + disc(128, 258, 19, 19, "#ffcf4a", { s: "#a06a10", w: 4 }) + star5(128, 258, 11, "#fff6d8");
    case 7: return pen(band, d, 8) + planet(128, 248, 14, c, pale(c, 0.55));
    case 8: return [[66, 208], [82, 218], [100, 226], [119, 231], [138, 231], [157, 226], [174, 218], [190, 208]].map(function (q) { return disc(q[0], q[1], 9, 9, c === COLOURS[PARTS[AT.neckc].base][0] ? "#fffaf0" : pale(c, 0.2), { s: dark(c === COLOURS[PARTS[AT.neckc].base][0] ? "#d9d4e3" : c, 0.15), w: 2.5 }) + disc(q[0] - 3, q[1] - 3, 2.5, 2.5, "#ffffff"); }).join("");
    }
    return "";
}

// ---- the head ----
// Everything is in a square of 256. The layers are separate so that ears can twitch and eyes can blink.
function head(code, o) {
    o = o || {};
    var k = read(code), coat = coatOf(k, o.themed), mark = markOf(k, coat), small = !!o.small, mood = MOODS[o.mood || 0], more = mood.more || "";
    var hatN = o.hat !== undefined && o.hat >= 0 ? o.hat : k.hat, hatC = o.hatc ? COLOURS[o.hatc][0] : tone(k, "hatc"), rim = { s: "#ffffff", w: small ? 0.01 : 3.5, so: 0.42 }, bright = light(coat[1]);
    var under = k.marks === 4 || k.marks === 2 || k.marks === 12 ? light(mark) : light(coat[2]) * 0.6 + bright * 0.4;
    k.ink = bright < 0.3 && k.marks !== 2 ? "#f3ecff" : INK; k.lip = under >= 0.34 ? "#5a1f33" : "#f3ecff";
    if (k.marks === 2 && light(mark) < 0.3) k.ink = "#f3ecff";
    var out = { coat: coat, mark: mark, marks: k.marks };

    // ears
    var e = EARS[k.ears], grow = 1 + slide(k.earsize) * 0.26, inside = k.earc ? COLOURS[k.earc][0] : "#ffb3a0";
    function ear(dyed) {
        var s = shape(e[0], dyed ? mark : "url(#fur)", rim) + (e[1] ? shape(e[1], inside) : "") + (k.ears === 3 ? pen("M50 42L42 18M56 38L55 14M61 40L67 20", coat[0], 6) : "");
        return put("translate(" + 78 * (1 - grow) + " " + 118 * (1 - grow) + ") scale(" + grow + ")", s);
    }
    out.back = hatBack(hatN, hatC);
    out.left = ear([2, 3, 11, 15].indexOf(k.marks) >= 0); out.right = flip(ear([2, 8, 11, 15].indexOf(k.marks) >= 0));

    // the face and its markings
    var b = "", h = headPath(k.head);
    if (k.fur === 1) b += shape("M40 146L12 160L34 170L14 188L40 192L30 210L66 208ZM216 146L244 160L222 170L242 188L216 192L226 210L190 208Z", "url(#fur)", rim);
    if (k.fur === 2) b += shape("M38 126L10 138L32 150L6 166L34 174L12 196L42 198L34 220L66 214L70 236L96 224L112 242L128 226L144 242L160 224L186 236L190 214L222 220L214 198L244 196L222 174L250 166L224 150L246 138L218 126Z", "url(#fur)", rim);
    if (k.fur === 3) b += [[36, 130, 17], [30, 156, 18], [38, 182, 18], [58, 204, 18], [84, 219, 17], [112, 226, 16], [144, 226, 16], [172, 219, 17], [198, 204, 18], [218, 182, 18], [226, 156, 18], [220, 130, 17]].map(function (q) { return disc(q[0], q[1], q[2], q[2], "url(#fur)", rim); }).join("");
    b += shape(h, "url(#fur)");
    if (k.fur === 2) b += shape("M104 72L112 46L122 64L130 40L138 64L150 48L152 74Q128 66 104 72Z", "url(#fur)");
    if (k.fur === 3) b += [[104, 72, 14], [128, 66, 16], [152, 72, 14]].map(function (q) { return disc(q[0], q[1], q[2], q[2], "url(#fur)", rim); }).join("");
    b += [
        "", pen("M128 74L128 108M104 80Q102 96 109 107M152 80Q154 96 147 107M45 132L68 140M41 156L62 160M211 132L188 140M215 156L194 160", mark, small ? 14 : 10, { so: 0.85 }),
        shape("M128 98C172 98 202 134 200 170C196 206 168 224 128 224C88 224 60 206 56 170C54 134 84 98 128 98Z", "url(#mask)"),
        shape("M42 116C50 92 80 67 122 67C126 98 118 122 98 136C78 148 52 146 36 138C37 130 39 122 42 116Z", mark) + shape("M219 160C214 190 196 210 168 220C156 204 164 182 184 170C198 162 210 158 219 160Z", pale(mark, 0.4)),
        shape("M128 92C132 122 142 142 162 154C186 170 186 200 166 219C142 228 114 228 90 219C70 200 70 170 94 154C114 142 124 122 128 92Z", mark),
        star(128, 97, 23, mark), shape("M134 76C116 78 108 92 112 104C117 117 134 121 146 111C132 112 122 104 122 93C122 85 127 79 134 76Z", mark),
        pen("M104 84L105 84M128 78L129 78M152 84L153 84M116 102L117 102M140 102L141 102M54 134L55 134M50 158L51 158M66 184L67 184M202 134L201 134M206 158L205 158M190 184L189 184", mark, 15, { so: 0.85 }),
        shape(headPath(k.head, true), mark),
        shape("M118 68Q128 66 138 68Q136 104 142 132Q160 152 164 172Q166 200 128 202Q90 200 92 172Q96 152 114 132Q120 104 118 68Z", mark),
        heart(128, 94, 17, mark),
        shape("M128 118C162 118 182 146 180 174C176 204 156 222 128 222C100 222 80 204 76 174C74 146 94 118 128 118Z", "url(#mask)"),
        "",
        star5(142, 92, 16, mark) + pen("M126 88L96 80M126 98L88 98M132 106L104 116", mark, 5, { so: 0.75 }),
        planet(128, 94, 13, mark, mark),
        shape("M36 134Q60 112 98 120Q128 132 158 120Q196 112 220 134Q222 160 198 176Q166 184 142 160Q128 152 114 160Q90 184 58 176Q34 160 36 134Z", mark)
    ][k.marks];
    if (k.ears === 2) { // folded ears tip forward, over the head
        var fold = shape("M45 82C54 64 92 58 116 84C104 92 92 104 82 122C64 116 48 104 45 82Z", k.marks === 2 || k.marks === 11 ? dark(mark, 0.12) : dark(coat[1], 0.16), { s: "#ffffff", w: small ? 0.01 : 3, so: 0.3 });
        fold = put("translate(" + 78 * (1 - grow) + " " + 100 * (1 - grow) + ") scale(" + grow + ")", fold); b += fold + flip(fold);
    }
    var cheek = k.cheekc ? COLOURS[k.cheekc][0] : k.cheeks === 2 || k.cheeks === 5 ? dark(coat[2], 0.35) : k.cheeks === 4 ? "#ffcf4a" : "#ff6f7d";
    if (!small) {
        var side = ["", disc(60, 180, 21, 13, cheek, { fo: 0.5 }), disc(52, 172, 3.6, 0, cheek) + disc(66, 178, 3.6, 0, cheek) + disc(54, 186, 3.6, 0, cheek), heart(58, 180, 13, cheek), star5(58, 180, 14, cheek), pen("M50 172L46 190M62 174L58 192M74 176L70 194", cheek, 5), paw(58, 180, 12, cheek)][k.cheeks];
        b += side + flip(side);
        if (more === "blush") b += disc(60, 180, 25, 15, "#ff5f78", { fo: 0.6 }) + disc(196, 180, 25, 15, "#ff5f78", { fo: 0.6 });
        var wh = bright > 0.8 ? "#8a7f98" : "#ffffff", wo = { so: bright > 0.8 ? 1 : 0.75 };
        b += [pen("M56 160L20 152M56 174L22 180M200 160L236 152M200 174L234 180", wh, 4, wo), "", pen("M50 160L30 156M50 173L32 176M206 160L226 156M206 173L224 176", wh, 4, wo), pen("M58 158L-2 142M58 168L-6 170M60 178L2 198M198 158L258 142M198 168L262 170M196 178L254 198", wh, 3.5, wo),
            pen("M56 160Q30 146 18 156Q12 164 20 168M56 174Q34 176 26 188Q24 196 32 196M200 160Q226 146 238 156Q244 164 236 168M200 174Q222 176 230 188Q232 196 224 196", wh, 4, wo), pen("M56 162Q30 166 16 186M58 174Q40 182 32 202M200 162Q226 166 240 186M198 174Q216 182 224 202", wh, 4, wo),
            pen("M56 160L18 150M56 174L20 182M200 160L238 150M200 174L236 182", wh, 3.5, wo) + star(12, 148, 11, "#ffe9a0") + star(14, 184, 11, "#ffe9a0") + star(244, 148, 11, "#ffe9a0") + star(242, 184, 11, "#ffe9a0")][k.whiskers];
    }
    out.face = b;

    // nose and mouth would only be dirt at menu bar size
    out.muzzle = "";
    if (!small) {
        var nose = k.nosec ? COLOURS[k.nosec][0] : under < 0.34 ? "#c98a96" : "#5a1f33", ms = 1 + slide(k.mouthsize) * 0.4;
        out.muzzle = put("translate(0 " + slide(k.muzzle) * -9 + ")", [shape("M119 170Q128 165 137 170L128 181Z", nose), heart(128, 173.500, 9.5, nose), disc(128, 174, 7.5, 6.5, nose), shape("M113 169Q128 162 143 169Q141 180 128 182Q115 180 113 169Z", nose), shape("M123 173Q128 170 133 173L128 179Z", nose)][k.nose]
            + put("translate(" + 128 * (1 - ms) + " " + 184 * (1 - ms) + ") scale(" + ms + ")", mouth(k, mood.mouth)));
    }

    // eyes
    var es = 1 + slide(k.eyesize) * 0.3, gap = 40 + slide(k.eyegap) * 11, ey = 146 - slide(k.eyeup) * 13, tilt = slide(k.eyetilt) * 17, how = mood.eyes || ["open", "open"], c1 = k.eyec ? COLOURS[k.eyec][0] : bright < 0.3 || (k.marks === 15 && light(mark) < 0.3) ? "#ffcf4a" : "", c2 = k.eyec && k.eyer ? COLOURS[k.eyer][0] : c1;
    out.eyeY = ey;
    var L = eye(k, how[0], c1, small, false), R = eye(k, how[1], c2, small, true), at1 = "translate(" + (128 - gap) + " " + ey + ") rotate(" + tilt + ") scale(" + es + ")", at2 = "translate(" + (128 + gap) + " " + ey + ") rotate(" + -tilt + ") scale(" + es + ")";
    out.eyes = put(at1, L.still) + put(at2, R.still);
    var shift = mood.look ? "translate(" + mood.look[0] * 7 + " " + mood.look[1] * 6 + ") " : "";
    out.pupils = put(shift + at1, L.moves) + put(shift + at2, R.moves);
    out.shut = !L.moves && !R.moves;
    var bn = mood.brows || (k.brows ? ["", "soft", "thick", "thin", "worried", "fierce", "dots"][k.brows] : ""), brow = "";
    if (bn && !small) {
        var bc = k.browc ? COLOURS[k.browc][0] : bright < 0.3 ? pale(coat[1], 0.45) : dark(coat[1], 0.6), by = ey - 34 * es - slide(k.browup) * 9;
        var one = BROWS[bn === "one" ? "soft" : bn], two = BROWS[bn === "one" ? "up" : bn];
        brow = put("translate(" + (128 - gap) + " " + by + ")", pen(one[0], bc, one[1])) + put("translate(" + (128 + gap) + " " + (bn === "one" ? by - 5 : by) + ") scale(-1 1)", pen(two[0], bc, two[1]));
    }
    out.brows = brow;

    // on top: clothes, then whatever the expression adds
    var f = neck(k.neck, tone(k, "neckc"));
    f += faceWear(more === "shades" ? 5 : k.face, more === "shades" && k.face !== 5 ? "#1d1a28" : tone(k, "facec"), small) + hat(hatN, hatC, small);
    if (!small) {
        if (more === "hearts") f += heart(222, 48, 15, "#f0466a") + heart(242, 78, 9, "#ff8fa3") + heart(30, 40, 11, "#ff8fa3");
        if (more === "sparks") f += star(226, 46, 18, "#ffe9a0") + star(30, 50, 14, "#ffe9a0") + star(244, 84, 10, "#ffe9a0");
        if (more === "zzz" && !o.live) f += [[206, 48, 1], [230, 18, 0.7]].map(function (q) { return put("translate(" + q[0] + " " + q[1] + ") scale(" + q[2] + ")", pen("M0 0L26 0L0 30L28 30", INK, 13, { so: 0.35 }) + pen("M0 0L26 0L0 30L28 30", "#ffffff", 8)); }).join("");
        if (more === "tears") f += [128 - gap, 128 + gap].map(function (x) { return shape("M" + (x - 12) + " " + (ey + 14) + "Q" + (x - 15) + " " + (ey + 44) + " " + (x - 16) + " " + (ey + 66) + "Q" + x + " " + (ey + 76) + " " + (x + 12) + " " + (ey + 62) + "Q" + (x + 10) + " " + (ey + 40) + " " + (x + 10) + " " + (ey + 14) + "Z", "#8fdcff", { fo: 0.85 }); }).join("");
        if (more === "cross") f += put("translate(204 62)", pen("M-14 -4Q-4 -4 -4 -14M4 -14Q4 -4 14 -4M14 4Q4 4 4 14M-4 14Q-4 4 -14 4", "#e0352f", 6));
        if (more === "birds") f += [[60, 26, -10], [128, 4, 0], [196, 26, 10]].map(function (q, i) { return star5(q[0], q[1], 12 - (i === 1 ? 2 : 0), "#ffcf4a", { s: "#a06a10", w: 2.5 }); }).join("");
        if (more === "dots") f += disc(214, 58, 6, 0, "#ffffff") + disc(230, 38, 8, 0, "#ffffff") + disc(250, 10, 14, 0, "#ffffff");
    }
    out.front = f;
    return out;
}
function defs(coat, mark, top) {
    function g(id, y1, y2, stops) { return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + y1 + '" x2="0" y2="' + y2 + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] !== undefined ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join("") + "</linearGradient>"; }
    return "<defs>" + g("fur", 30, 226, [[0, coat[0]], [0.36, coat[1]], [0.7, coat[2]], [1, coat[3]]]) + g("pelt", top || 150, 280, [[0, coat[0]], [0.3, coat[1]], [0.72, coat[2]], [1, coat[3]]])
        + '<radialGradient id="mask" gradientUnits="userSpaceOnUse" cx="128" cy="172" r="74" fx="128" fy="172"><stop offset="0" stop-color="' + mark + '"/><stop offset="0.55" stop-color="' + mark + '" stop-opacity="0.85"/><stop offset="1" stop-color="' + mark + '" stop-opacity="0"/></radialGradient>'
        + '<linearGradient id="glass" gradientUnits="userSpaceOnUse" x1="40" y1="10" x2="210" y2="240"><stop offset="0" stop-color="#d6ecff" stop-opacity="0.33"/><stop offset="0.4" stop-color="#d6ecff" stop-opacity="0.06"/><stop offset="1" stop-color="#a8c8ff" stop-opacity="0.22"/></linearGradient>'
        + '<linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="120" y1="50" x2="50" y2="0"><stop offset="0" stop-color="#ffcf4a"/><stop offset="1" stop-color="#ffcf4a" stop-opacity="0.1"/></linearGradient>'
        + '<linearGradient id="nebula" gradientUnits="userSpaceOnUse" x1="90" y1="150" x2="330" y2="290"><stop offset="0" stop-color="#4b2a86"/><stop offset="0.5" stop-color="#c0408f"/><stop offset="1" stop-color="#ff9a5e"/></linearGradient></defs>';
}

// ---- the body, 440 by 330 ----
var POSES = [
    { name: "Lying down", top: 164, cx: 118, chin: 266, turn: -3, swing: 7, ground: 270, wide: 220, fat: [0.03, 0.14], body: "M70 270C56 214 108 172 206 166C300 160 372 172 392 218C402 242 400 262 392 270Z", haunch: "M318 268C292 236 310 196 356 196", tail: "M382 244C424 238 446 262 442 292C438 318 414 322 410 300", base: [382, 246],
      paws: [[88, 256, 34, 46], [136, 260, 34, 44]], stripes: "M214 168L220 200M250 165L256 202M286 165L291 200", patch: "M226 165C300 160 356 172 380 198C356 224 290 226 252 210C232 200 222 184 226 165Z", belly: "M150 270C166 240 252 238 316 270Z", dots: "M222 190L223 190M262 184L263 184M300 192L301 192M246 216L247 216M340 184L341 184M284 222L285 222",
      torso: "M150 200C166 180 186 169 206 166C250 163 288 165 320 173C308 204 308 240 316 270L134 270C132 244 138 218 150 200Z", bands: "M222 166C214 200 214 236 220 268M262 164C255 198 255 236 261 268M300 168C293 200 293 238 299 268", badge: [262, 218, 1], hold: [34, 246, 0.9] },
    { name: "Tucked in", top: 150, cx: 164, chin: 246, turn: 0, swing: 2, ground: 270, wide: 232, fat: [0.06, 0.12], front: true, body: "M106 270C84 206 128 152 222 150C318 148 372 196 360 270Z", haunch: "M296 268C278 240 292 210 328 210", tail: "M350 236C386 258 370 286 322 284C286 283 262 276 236 268", base: [350, 240],
      paws: [[124, 252, 38, 24], [176, 252, 38, 24]], stripes: "M236 153L240 188M272 155L274 192M306 166L302 200", patch: "M240 150C300 150 346 180 356 214C326 226 270 214 248 190C238 178 236 164 240 150Z", belly: "M112 270C120 236 178 226 222 270Z", dots: "M250 176L251 176M288 180L289 180M322 196L323 196M266 206L267 206M306 224L307 224",
      torso: "M110 240C122 186 164 151 222 150C262 149 298 157 324 176C304 206 300 240 308 270L106 270C104 258 107 250 110 240Z", bands: "M246 151C254 188 256 232 250 268M286 156C292 190 293 234 288 268", badge: [272, 206, 0.9], hold: [66, 246, 0.9] },
    { name: "Curled up", top: 154, cx: 138, chin: 270, turn: -9, swing: 1.4, ground: 270, wide: 228, fat: [0.05, 0.12], front: true, body: "M84 270C56 206 118 156 226 154C336 152 396 206 372 270Z", haunch: "M276 262C248 226 286 188 338 202", tail: "M362 230C366 284 296 290 242 281C208 275 188 270 168 260", base: [362, 236],
      paws: [], stripes: "M232 156L236 188M270 158L273 192M308 168L305 200", patch: "M250 154C316 156 364 184 376 222C340 232 280 216 258 192C248 180 246 166 250 154Z", belly: "M150 270C176 244 236 244 270 270Z", dots: "M250 180L251 180M292 184L293 184M330 200L331 200M272 212L273 212",
      torso: "M94 226C112 180 160 155 226 154C270 153 306 163 334 182C312 208 302 242 308 270L84 270C82 256 86 240 94 226Z", bands: "M238 154C249 190 251 234 245 268M278 157C289 192 290 236 286 268", badge: [262, 208, 0.9], hold: [40, 246, 0.9] },
    { name: "Playing", top: 150, cx: 214, chin: 240, turn: 0, swing: 8, ground: 270, wide: 214, fat: [0.12, 0.02], pad: true, body: "M102 270C92 198 142 150 214 150C288 150 336 198 326 270Z", haunch: "", tail: "M314 252C372 256 394 222 378 190C368 172 384 160 398 170", base: [314, 252],
      paws: [[132, 246, 44, 36], [252, 246, 44, 36]], stripes: "M116 214L142 222M112 240L138 244M312 214L286 222M316 240L290 244", patch: "M250 156C296 166 328 206 328 262C300 262 262 230 252 196C246 180 246 168 250 156Z", belly: "M150 270C156 230 272 230 278 270Z", dots: "M124 220L125 220M136 246L137 246M302 220L303 220M292 246L293 246",
      torso: "M103 262C97 196 144 150 214 150C286 150 331 196 325 262Q324 270 316 270L112 270Q104 270 103 262Z", bands: "M106 226L136 232M104 248L134 254M322 226L292 232M324 248L294 254", badge: null, hold: [46, 246, 0.85] },
    { name: "Sitting", top: 160, cx: 220, chin: 176, turn: 0, swing: 5, ground: 304, wide: 220, fat: [0.2, 0.02], body: "M176 304C136 306 124 268 146 232C158 210 168 186 176 158L264 158C272 186 282 210 294 232C316 268 304 306 264 304Z", haunch: "M144 292C140 262 158 246 180 254M296 292C300 262 282 246 260 254", tail: "M280 288C330 298 356 266 342 234C336 218 350 206 362 216", base: [280, 288],
      paws: [[186, 264, 33, 44], [221, 264, 33, 44]], stripes: "M156 220L182 226M146 244L172 248M284 220L258 226M294 244L268 248", patch: "M246 160C268 168 296 224 300 254C276 254 250 224 246 160Z", belly: "M190 164C184 210 190 262 220 270C250 262 256 210 250 164Z", dots: "M168 214L169 214M154 238L155 238M176 238L177 238M270 214L271 214M284 238L285 238M262 238L263 238",
      torso: "M176 158L264 158C272 186 282 210 294 232C300 242 303 253 304 263C262 278 178 278 136 263C137 253 140 242 146 232C158 210 168 186 176 158Z", bands: "M160 202Q220 218 280 202M146 230Q220 250 294 230M137 254Q220 276 303 254", badge: [220, 226, 1.1], hold: [92, 278, 1] },
    { name: "Waving", top: 160, cx: 220, chin: 176, turn: -4, swing: 9, ground: 304, wide: 220, fat: [0.2, 0.02], body: "M176 304C136 306 124 268 146 232C158 210 168 186 176 158L264 158C272 186 282 210 294 232C316 268 304 306 264 304Z", haunch: "M144 292C140 262 158 246 180 254M296 292C300 262 282 246 260 254", tail: "M160 288C110 298 84 266 98 234C104 218 90 206 78 216", base: [160, 288],
      paws: [[186, 264, 33, 44]], limbs: [["M268 212C300 204 322 180 330 146", "M268 212C284 208 298 200 308 190", 1]], stripes: "M156 220L182 226M146 244L172 248M284 232L258 234M294 250L268 252", patch: "M246 160C268 168 296 224 300 254C276 254 250 224 246 160Z", belly: "M190 164C184 210 190 262 220 270C250 262 256 210 250 164Z", dots: "M168 214L169 214M154 238L155 238M176 238L177 238M284 246L285 246M262 246L263 246",
      torso: "M176 158L264 158C272 186 282 210 294 232C300 242 303 253 304 263C262 278 178 278 136 263C137 253 140 242 146 232C158 210 168 186 176 158Z", bands: "M160 202Q220 218 280 202M146 230Q220 250 294 230M137 254Q220 276 303 254", badge: [220, 226, 1.1], hold: [366, 278, 1] },
    { name: "Stretching", top: 160, cx: 116, chin: 284, turn: -4, swing: 9, ground: 300, wide: 260, fat: [0.02, 0.1], body: "M84 300C84 268 146 254 196 232C246 208 274 162 328 160C376 160 398 200 396 246L396 300L350 300C352 268 344 250 324 252C290 256 250 282 200 294C160 302 120 302 84 300Z", haunch: "M340 254C326 226 340 192 372 190", tail: "M378 190C402 150 378 122 396 88C404 74 422 78 422 94", base: [378, 190],
      paws: [[22, 280, 74, 24], [352, 282, 52, 24]], stripes: "M262 192L282 222M296 170L306 204M330 162L330 196", patch: "M284 172C330 148 390 168 396 230C360 228 310 214 284 172Z", belly: "M130 298C180 270 260 262 322 252C290 264 250 284 200 294C176 299 150 300 130 298Z", dots: "M286 196L287 196M322 186L323 186M356 204L357 204M250 224L251 224M306 226L307 226",
      torso: "M168 244C216 226 246 200 272 180C292 166 310 160 330 160C342 160 352 163 360 168C344 196 338 224 338 254C334 251 330 251 324 252C290 256 250 282 200 294C190 296 180 298 172 299C166 282 164 262 168 244Z", bands: "M212 224C216 246 218 268 214 290M256 192C264 218 268 246 264 268M304 164C310 194 314 224 312 252", badge: [288, 218, 0.9], hold: [250, 292, 0.7] },
    { name: "Belly up", top: 176, cx: 116, chin: 290, turn: -20, swing: 6, ground: 300, wide: 250, fat: [0.03, 0.14], body: "M120 286C106 220 168 186 246 182C330 178 392 208 396 262C398 290 380 300 348 300L150 300C132 300 122 296 120 286Z", haunch: "", tail: "M384 278C420 286 438 260 428 232C424 218 410 220 410 232", base: [384, 278],
      paws: [], limbs: [["M204 206C196 184 200 162 214 148", "", 1], ["M254 196C254 172 264 152 282 142", "", 1], ["M342 204C352 180 368 168 388 170", "", 1]], stripes: "M150 224L170 250M290 268L292 292M330 262L336 288", patch: "M300 184C350 184 394 212 396 262C396 280 388 292 370 298C330 280 300 236 300 184Z", belly: "M176 224C196 190 320 180 352 228C356 262 330 284 264 286C200 286 168 262 176 224Z", dots: "M160 262L161 262M214 282L215 282M300 284L301 284M356 262L357 262",
      torso: "M150 212C178 192 212 184 246 182C280 181 310 185 334 194C324 228 324 264 334 300L150 300C142 270 142 240 150 212Z", bands: "M206 188C198 224 198 262 206 298M254 183C248 222 248 262 256 298M302 185C296 222 296 262 304 298", badge: [230, 242, 1], hold: [34, 280, 0.9] },
    { name: "Floating", top: 150, cx: 206, chin: 176, turn: 9, swing: 10, ground: 330, wide: 230, fat: [0.12, 0.08], float: true, body: "M180 152C160 196 158 240 192 266C226 290 280 278 292 240C300 212 282 176 258 152Z", haunch: "", tail: "M284 240C326 248 346 220 334 190C330 176 342 166 352 174", base: [284, 240],
      paws: [], limbs: [["M184 186C160 186 138 174 122 150", "M184 186C170 186 158 182 148 176", 1], ["M270 186C300 188 322 176 338 154", "M270 186C286 187 298 184 308 178", 1], ["M200 256C190 280 172 294 150 296", "M200 256C196 266 190 275 182 282", 0], ["M264 262C276 286 296 298 320 294", "M264 262C269 272 276 281 285 287", 0]], stripes: "M172 206L196 212M170 230L194 232M286 206L262 214M290 232L266 236", patch: "M244 152C274 176 298 212 292 240C272 240 244 208 244 152Z", belly: "M196 170C182 210 190 252 226 258C262 254 270 212 254 170Z", dots: "M182 208L183 208M178 234L179 234M274 206L275 206M280 234L281 234",
      torso: "M180 152C162 194 158 236 188 262C216 282 270 278 288 250C304 216 284 178 258 152Z", bands: "M170 184Q220 206 274 184M164 214Q222 240 292 214M176 246Q226 272 284 246", badge: [226, 218, 1.05], hold: [92, 246, 0.9] },
    { name: "Peeking", top: 200, cx: 220, chin: 266, turn: 0, swing: 8, ground: 270, wide: 220, fat: [0.1, 0], body: "M150 270C156 226 284 226 290 270Z", haunch: "", tail: "M306 270C344 246 330 204 352 180C362 168 376 178 372 190", base: [306, 270], paws: [[104, 248, 46, 40], [290, 248, 46, 40]], stripes: "", patch: "", belly: "", dots: "", torso: "", bands: "", badge: null, hold: [46, 246, 0.8] }
];
function thing(n, c) {
    var d = dark(c), p = pale(c), e = { s: d, w: 4 };
    switch (n) {
    case 1: return pen("M20 20Q48 36 66 22", c, 5) + disc(0, 0, 26, 26, c, e) + pen("M-22 -8Q0 -20 22 -6M-25 4Q0 -8 24 8M-18 17Q2 2 16 19M-8 -24Q-16 0 -4 25", d, 4, { so: 0.65 });
    case 2: return shape("M-32 0C-18 -22 12 -20 24 0C12 20 -18 22 -32 0Z", c, e) + shape("M20 0L42 -17Q38 0 42 17Z", c, e) + disc(-17, -4, 4, 4, INK) + pen("M-4 -9Q3 0 -4 10M8 -7Q14 0 8 8", p, 4);
    case 3: return star5(0, 0, 31, c === COLOURS[12][0] ? "#ffcf4a" : c, { s: c === COLOURS[12][0] ? "#a06a10" : d, w: 4 }) + pen("M-8 -2L-8 3M8 -2L8 3M-5 9Q0 13 5 9", INK, 4);
    case 4: return pen("M22 -8Q42 -10 40 6Q38 18 20 16", c, 8) + shape("M-24 -20L24 -20L21 20Q20 27 12 27L-12 27Q-20 27 -21 20Z", c, e) + heart(0, 4, 10, p) + pen("M-8 -30Q-14 -38 -8 -46M8 -30Q2 -38 8 -46", "#ffffff", 5, { so: 0.6 });
    case 5: return shape("M0 -18Q-20 -28 -38 -20L-38 22Q-20 14 0 24Q20 14 38 22L38 -20Q20 -28 0 -18Z", c, e) + shape("M0 -13Q-18 -22 -32 -16L-32 14Q-18 8 0 17Q18 8 32 14L32 -16Q18 -22 0 -13Z", "#fffaf0") + pen("M0 -13L0 17M-24 -7Q-14 -9 -7 -5M-24 2Q-14 0 -7 4M24 -7Q14 -9 7 -5M24 2Q14 0 7 4", "#a7adbd", 3);
    case 6: return pen("M28 8Q48 18 56 2Q60 -8 66 -2", pale(c, 0.5), 5) + shape("M-34 14C-30 -14 10 -24 28 8Q30 18 18 18L-28 18Q-34 18 -34 14Z", c, e) + disc(-4, -13, 10, 10, p, e) + disc(-20, 2, 3.5, 3.5, INK) + disc(-35, 12, 4, 4, "#ff8fa3");
    case 7: return planet(0, 0, 21, c, pale(c, 0.55)) + disc(-7, -7, 5, 3, p, { fo: 0.6 });
    case 8: return pen("M0 6L0 30", "#2f8f52", 5) + shape("M0 24Q14 10 22 18Q14 30 0 24Z", "#6fca5a") + put("translate(0 -8)", [0, 60, 120, 180, 240, 300].map(function (a) { return put("rotate(" + a + ")", disc(0, -13, 7.5, 10, c, { s: d, w: 2 })); }).join("") + disc(0, 0, 8, 8, "#ffcf4a"));
    case 9: return shape("M-4 16L4 16L4 34Q0 38 -4 34Z", "#f2c79a", { s: "#a9673a", w: 2 }) + shape("M-17 18L-17 -14Q-17 -34 0 -34Q17 -34 17 -14L17 18Z", c, e) + shape("M-15 -2L15 -10L15 -16Q14 -32 0 -32Q-15 -32 -15 -14Z", p) + pen("M-7 -20L-7 6", "#ffffff", 4, { so: 0.6 });
    }
    return "";
}
// The parts of the body, back to front: tail, trunk, arms and paws, the thing beside it
function body(code, n, o) {
    o = o || {};
    var k = read(code), coat = coatOf(k, o.themed), mark = markOf(k, coat), p = POSES[n], m = k.marks, socks = m === 12 || m === 11, limb = m === 11 ? mark : coat[1], paws = m === 2 || m === 4 || socks ? mark : coat[3], tailC = m === 2 || m === 11 ? mark : coat[1];
    var fit = "translate(" + p.wide + " " + p.ground + ") scale(" + (1 + slide(k.body) * p.fat[0]) + " " + (1 + slide(k.body) * p.fat[1]) + ") translate(" + -p.wide + " " + -p.ground + ")";
    var out = { fit: fit, pose: p, coat: coat, mark: mark }, wear = k.outfit, wc = tone(k, "outfitc"), rim = { s: "#ffffff", w: 3.5, so: 0.42 };
    if (wear === 6) wc = k.outfitc ? wc : "#f4f1ea";

    // tail
    var w = [26, 42, 26, 27, 15, 24][k.tail], edge = mix(tailC, "#ffffff", 0.42), t = "";
    if (k.tail === 2) { var bx = p.base[0] + (p.tail.indexOf("M160") === 0 ? -18 : p.front ? 4 : 18), by = p.base[1] - 12; t = disc(bx, by, 23, 21, edge) + disc(bx, by, 19.5, 17.5, dark(tailC, 0.05)); }
    else {
        t = pen(p.tail, edge, w + 7) + pen(p.tail, dark(tailC, 0.05), w);
        if (k.tail === 1) t += pen(p.tail, pale(tailC, 0.16), w * 0.5);
        if (k.tail === 3) t += '<path d="' + p.tail + '" fill="none" stroke="' + (m ? mark : dark(coat[2], 0.4)) + '" stroke-width="' + w + '" stroke-dasharray="11 15" stroke-dashoffset="-16"/>';
        if (k.tail === 5) { var q = p.tail.match(/-?[\d.]+/g).slice(-2).map(Number); t += star5(q[0], q[1], 24, "#ffcf4a", { s: "#a06a10", w: 3.5 }); }
    }
    out.tail = t;

    // trunk
    var b = shape(p.body, "url(#pelt)", rim);
    if (k.fur === 2 || k.fur === 3) b = pen(p.body, mix(coat[1], coat[2], 0.4), k.fur === 3 ? 15 : 11, { dash: k.fur === 3 ? "0.1 19" : "1 15" }) + b;
    if (m === 1 && p.stripes) b += pen(p.stripes, mark, 10, { so: 0.85 });
    if ((m === 3 || m === 8) && p.patch) b += shape(p.patch, mark);
    if (m === 4 && p.belly) b += shape(p.belly, mark);
    if (m === 7 && p.dots) b += pen(p.dots, mark, 17, { so: 0.85 });
    if ((m === 5 || m === 13 || m === 14) && p.dots) { var s = p.dots.match(/M[\d.]+ [\d.]+/g).map(function (q) { return q.slice(1).split(" ").map(Number); }); b += s.map(function (q, i) { return star(q[0], q[1], 11 - i % 3 * 2, mark); }).join(""); }
    if (p.haunch && !(wear && (n === 4 || n === 5))) b += pen(p.haunch, dark(coat[2], 0.35), 5, { so: 0.55 });
    if (wear && p.torso) {
        var fill = wear === 7 ? "url(#nebula)" : wc, trim = wear >= 5 ? (wear === 7 ? "#ffe9a0" : wear === 6 ? "#d99a10" : pale(wc, 0.6)) : pale(wc, 0.55);
        b += shape(p.torso, fill, { s: wear === 7 ? "#2a1650" : dark(wc, 0.3), w: 4 });
        if (wear === 1) b += pen(p.bands, dark(wc, 0.16), 4, { so: 0.55 });
        if (wear === 2) b += pen(p.bands, trim, 14);
        if (p.badge) {
            var x = p.badge[0], y = p.badge[1], g = "translate(" + x + " " + y + ") scale(" + p.badge[2] + ")";
            if (wear === 3) b += put(g, star5(0, 0, 23, trim));
            if (wear === 4) b += put(g, shape("M-30 26L-20 2L20 2L30 26Q0 32 -30 26Z", dark(wc, 0.18)) + pen("M-9 -26L-10 -8M9 -26L10 -8", "#fffaf0", 4));
            if (wear >= 5) b += put(g, shape("M-24 -14Q-24 -18 -20 -18L20 -18Q24 -18 24 -14L24 14Q24 18 20 18L-20 18Q-24 18 -24 14Z", wear === 7 ? "#2a1650" : dark(wc, 0.2), { s: trim, w: 4 }) + disc(-12, -6, 5, 5, "#f0564a") + disc(2, -6, 5, 5, "#ffcf4a") + disc(15, -6, 4, 4, "#6fca5a") + pen("M-15 8L14 8", trim, 4));
            if (wear === 7) b += star(x - 44, y - 16, 9, "#ffffff") + star(x + 42, y + 20, 11, "#ffffff") + star(x + 30, y - 32, 6, "#ffffff");
        } else if (wear >= 5 || wear === 3) b += pen(p.bands, trim, 6);
    }
    out.trunk = b;

    // arms and paws
    var a = "";
    (p.limbs || []).forEach(function (l) {
        a += pen(l[0], mix(limb, "#ffffff", 0.42), 39) + pen(l[0], dark(m === 11 ? mark : mix(coat[1], coat[2], n === 7 ? 0.8 : 0.5), 0.03), 32);
        if (wear && l[1]) a += pen(l[1], dark(wear === 7 ? "#c0408f" : wc, 0.3), 42) + pen(l[1], wear === 7 ? "#c0408f" : wc, 35);
        var q = l[0].match(/-?[\d.]+/g).slice(-2).map(Number);
        a += disc(q[0], q[1], 17, 17, paws, { s: dark(paws, 0.35), w: 3, so: 0.5 });
        if (l[2]) a += put("translate(" + q[0] + " " + q[1] + ")", disc(0, 4, 6, 5, "#ff9d8f") + disc(-7, -4, 2.8, 0, "#ff9d8f") + disc(0, -7, 2.8, 0, "#ff9d8f") + disc(7, -4, 2.8, 0, "#ff9d8f"));
    });
    if (!p.pad) a += p.paws.map(function (q) { var r = Math.min(q[2], q[3]) / 2; return pawBox(q[0], q[1], q[2], q[3], r, paws); }).join("");
    out.paws = a;
    out.held = k.held ? put("translate(" + p.hold[0] + " " + p.hold[1] + ") scale(" + p.hold[2] + ")", thing(k.held, tone(k, "heldc"))) : "";
    return out;
}
function pawBox(x, y, w, h, r, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" ry="' + r + '" fill="' + c + '" stroke="' + dark(c, 0.35) + '" stroke-width="3" stroke-opacity="0.5"/>'; }
// A game in its paws. The buttons face the Kat, so what we see is the back, with the triggers on top.
function pad(paws) {
    return shape("M170 254L172 238Q174 231 182 231L196 232Q203 233 203 240L203 254ZM258 254L256 238Q254 231 246 231L232 232Q225 233 225 240L225 254Z", "#191c2b", { s: "#ffffff", w: 3, so: 0.49 })
        + shape("M158 252C164 240 264 240 270 252C286 276 288 300 274 302C262 304 256 286 246 284L182 284C172 286 166 304 154 302C140 300 142 276 158 252Z", "#2b2f42", { s: "#ffffff", w: 3.5, so: 0.55 }) + pen("M186 274Q214 280 242 274", "#ffffff", 3, { so: 0.14 }) + star(214, 262, 9, "#dfe6ff", { fo: 0.4 })
        + paws.map(function (q) { return q; }).join("");
}

// ---- whole pictures ----
function doc(inside, box, coat, mark, top, size) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + box.join(" ") + '"' + (size ? ' width="' + size[0] + '" height="' + size[1] + '"' : "") + ">" + defs(coat, mark, top) + inside + "</svg>"; }
// Where a head's layers are drawn: hats and ears need room above the square
var ROOM = [-40, -84, 336, 384];
function wholeHead(h) { return h.back + h.left + h.right + h.face + h.muzzle + h.eyes + h.pupils + h.brows + h.front; }
function layers(code, o) {
    var h = head(code, o), out = { eyeY: h.eyeY, shut: h.shut };
    h.face += h.muzzle + h.brows;
    ["back", "left", "right", "face", "eyes", "pupils", "front"].forEach(function (l) { out[l] = h[l] ? doc(h[l], ROOM, h.coat, h.mark) : ""; });
    return out;
}
var SPACE = [-20, -84, 490, 424];   // the same for a whole body
function parts(code, n, o) {
    var b = body(code, n, o), out = { pose: b.pose, trunk: doc(put(b.fit, b.trunk), SPACE, b.coat, b.mark, b.pose.top), tail: doc(put(b.fit, b.tail), SPACE, b.coat, b.mark, b.pose.top), paws: "", held: b.held ? doc(b.held, SPACE, b.coat, b.mark) : "" };
    var k = read(code), pc = k.marks === 2 || k.marks === 4 || k.marks === 11 || k.marks === 12 ? b.mark : b.coat[3];
    out.paws = b.pose.pad ? doc(pad(b.pose.paws.map(function (q) { return pawBox(q[0], q[1], q[2], q[3], 17, pc); })), SPACE, b.coat, b.mark) : b.paws ? doc(put(b.fit, b.paws), SPACE, b.coat, b.mark, b.pose.top) : "";
    return out;
}
function wholeKat(code, n, o) {
    var b = body(code, n, o), p = b.pose, h = head(code, o), k = read(code), pc = k.marks === 2 || k.marks === 4 || k.marks === 11 || k.marks === 12 ? b.mark : b.coat[3], s = 190 / 256;
    var tail = put(b.fit, b.tail), front = p.pad ? pad(p.paws.map(function (q) { return pawBox(q[0], q[1], q[2], q[3], 17, pc); })) : "";
    var hd = put("translate(" + (p.cx - 95) + " " + (p.chin - 168) + ") rotate(" + p.turn + " 95 95) scale(" + s + ")", wholeHead(h));
    return { inside: b.held + (p.front ? "" : tail) + put(b.fit, b.trunk) + (n === 9 ? hd : "") + put(b.fit, b.paws) + (p.front ? tail : "") + (n === 9 ? "" : hd) + front, coat: b.coat, mark: b.mark, top: p.top };
}
function backdrop(n, c) { // 512 by 512
    var out = "", i, seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function fill(stops) { return '<defs><linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="512">' + stops.map(function (s, j) { return '<stop offset="' + j / (stops.length - 1) + '" stop-color="' + s + '"/>'; }).join("") + '</linearGradient></defs><rect x="-1" y="-1" width="514" height="514" fill="url(#sky)"/>'; }
    function stars(count, low) { var s = ""; for (var j = 0; j < count; j++) { var x = rnd() * 512, y = rnd() * low, r = 1 + rnd() * 2.4; s += r > 3 ? star(x.toFixed(0) * 1, y.toFixed(0) * 1, 9, "#ffffff", { fo: 0.9 }) : disc(x.toFixed(0) * 1, y.toFixed(0) * 1, r.toFixed(1) * 1, 0, "#ffffff", { fo: (0.35 + rnd() * 0.5).toFixed(2) }); } return s; }
    function craters(list, col) { return list.map(function (q) { return disc(q[0], q[1], q[2], q[2] * 0.36, col, { fo: 0.5 }); }).join(""); }
    switch (n) {
    case 0: return fill([dark(c, 0.86), dark(c, 0.62), mix(dark(c, 0.4), "#c0506a", 0.35)]) + stars(70, 512);
    case 1: return fill([mix(c, "#3a4fa8", 0.6), "#e0707a", "#ffb45e", "#ffe0a0"]) + disc(256, 392, 92, 92, "#fff3cc", { fo: 0.75 });
    case 2: return fill([pale(c, 0.12), c]);
    case 3: return fill(["#0b1030", "#10264a", "#123a50"]) + stars(50, 300) + shape("M-20 300C90 130 170 330 290 170C380 60 450 210 540 120L540 250C450 320 380 200 290 300C170 430 90 270 -20 420Z", c, { fo: 0.4 }) + shape("M-20 370C100 230 190 400 300 260C390 160 460 280 540 210L540 270C450 360 390 250 300 340C190 460 100 330 -20 440Z", "#6ff0b8", { fo: 0.42 });
    case 4: return fill(["#0a0c18", "#14182c", "#22263c"]) + stars(70, 380) + shape("M-10 400Q256 330 522 400L522 522L-10 522Z", "#b9bcc8") + craters([[90, 434, 46], [220, 478, 62], [410, 430, 54], [330, 398, 24], [470, 490, 40]], "#8a8ea0");
    case 5: return fill(["#5a2430", "#b0523a", "#e89a60"]) + disc(400, 92, 18, 18, "#fff3dc", { fo: 0.9 }) + shape("M-10 380Q110 300 210 372Q330 290 522 366L522 522L-10 522Z", "#a8462c") + shape("M-10 432Q180 372 522 436L522 522L-10 522Z", "#c85a34") + craters([[120, 470, 50], [380, 482, 62]], "#8f3a26");
    case 6: return fill(["#0d0b1e", "#1c1636", "#3a2450"]) + stars(80, 512) + put("rotate(-16 330 170)", disc(330, 170, 212, 42, "none", { s: "#d9b98a", w: 24, so: 0.8 }) + disc(330, 170, 112, 112, "#e8c890") + pen("M226 140Q330 176 434 140M220 180Q330 214 440 180M240 220Q330 246 420 220", "#c79a5e", 11, { so: 0.55 }) + pen("M118 170C118 200 210 214 330 214C450 214 542 200 542 170", "#d9b98a", 24, { so: 0.95 }));
    case 7: return fill(["#060812", "#0c1226", "#16203a"]) + stars(70, 400) + disc(372, 150, 96, 96, "#2f7fd8") + shape("M320 84Q360 66 392 90Q380 122 344 130Q312 122 320 84ZM400 140Q446 130 460 170Q440 214 404 204Q378 176 400 140ZM300 176Q330 170 340 200Q326 226 306 212Z", "#5cb86a") + pen("M296 130Q340 142 372 128M352 178Q396 168 446 182M330 224Q370 214 410 230", "#ffffff", 11, { so: 0.75 }) + shape("M-10 420Q256 350 522 420L522 522L-10 522Z", "#a7aab8") + craters([[110, 462, 48], [330, 484, 60], [450, 440, 34]], "#7e8294");
    case 8: out = fill([pale(c, 0.1), dark(c, 0.12)]); for (i = 0; i < 25; i++) out += put("translate(" + ((i % 5) * 116 + (Math.floor(i / 5) % 2) * 58 - 10) + " " + (Math.floor(i / 5) * 112 + 26) + ") rotate(" + (i % 2 ? 18 : -16) + ")", paw(0, 0, 25, pale(c, 0.45), { fo: 0.55 })); return out;
    case 9: out = fill([pale(c, 0.35), c]); for (i = 0; i < 25; i++) out += put("translate(" + ((i % 5) * 116 + (Math.floor(i / 5) % 2) * 58 - 10) + " " + (Math.floor(i / 5) * 112 + 26) + ") rotate(" + (i % 2 ? 14 : -12) + ")", heart(0, 0, i % 3 ? 20 : 28, "#ffffff", { fo: 0.38 })); return out;
    case 10: out = fill([c, dark(c, 0.15)]); for (i = 0; i < 12; i++) out += put("rotate(" + i * 30 + " 256 280)", shape("M256 280L210 -260L302 -260Z", pale(c, 0.55), { fo: 0.4 })); return out;
    }
    return "";
}
// The picture to use as a profile picture: square, with the chosen pose, expression and background
function picture(code, o) {
    o = o || {}; var k = read(code), pose = o.pose !== undefined ? o.pose : k.pose, mood = o.mood !== undefined ? o.mood : k.mood, back = o.back !== undefined ? o.back : k.back, opt = { themed: o.themed, mood: mood, hat: o.hat, hatc: o.hatc };
    var n = POSE[pose], w, at;
    if (n < 0) { var h = head(code, opt); w = { inside: wholeHead(h), coat: h.coat, mark: h.mark, top: 150 }; var tall = [7, 8, 13, 16, 17].indexOf(k.hat) >= 0 ? 1 : 0; at = tall ? "translate(76 142) scale(1.4)" : "translate(52 70) scale(1.6)"; }
    else {
        w = wholeKat(code, n, opt); at = pose === 1 ? "translate(-240 60) scale(2.25)" : n === 4 || n === 5 ? "translate(-34 92) scale(1.32)" : n === 8 ? "translate(-24 84) scale(1.26)" : n === 7 ? "translate(6 134) scale(1.12)" : n === 6 ? "translate(20 134) scale(1.1)" : n === 9 ? "translate(-58 88) scale(1.42)" : "translate(-2 142) scale(1.12)";
        if (pose !== 1 && [7, 8, 13, 16, 17].indexOf(k.hat) >= 0) at = n === 4 || n === 5 ? "translate(15 136) scale(1.1)" : at;
    }
    var all = { inside: backdrop(back, tone(k, "backc")) + put(at, w.inside), coat: w.coat, mark: w.mark, top: w.top };
    return o.bare ? all : doc(all.inside, [0, 0, 512, 512], w.coat, w.mark, w.top, o.size ? [o.size, o.size] : null);
}
// Only the background, to stand behind a Kat that moves
function scene(code) { var k = read(code); return k.back === 11 ? "" : doc(backdrop(k.back, tone(k, "backc")), [0, 0, 512, 512], ["#000000", "#000000", "#000000", "#000000"], "#000000"); }

// ---- sharing ----
// The website that shows a Kat to someone without KatNap. Empty until it's published.
var SITE = "https://lsamman.github.io/katnap/";
function link(code, name) { return (SITE ? SITE + "#" : "") + modern(code) + "~" + encodeURIComponent(name || "Kat"); }
// Finds a Kat in any text: a link, a file or something pasted. { code, name } or null
function meet(text) {
    var code = find(text); if (!code) return null;
    var name = ""; var m = new RegExp(code + "~([^\\s\"<>&]{1,60})").exec(text); if (m) { try { name = decodeURIComponent(m[1]); } catch (e) { name = ""; } }
    return { code: modern(code), name: name.replace(/[\u0000-\u001f\/~]/g, "").trim().slice(0, 16) || "Kat" };
}
function plainText(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
// A card with its picture, its name and a code to scan. qr is the shape from qr.js, 132 across at 356, 536.
function card(code, name, qr, o) {
    o = o || {}; o.bare = true; if (read(code).back === 11) o.back = 0;
    var w = picture(code, o), long = String(name).length > 10;
    return doc(w.inside + '<rect x="0" y="512" width="512" height="180" fill="#fff8e7"/><rect x="0" y="512" width="512" height="5" fill="' + w.coat[2] + '"/>'
        + '<text x="28" y="' + (long ? 582 : 588) + '" font-family="Unbounded" font-weight="600" font-size="' + (long ? 27 : 36) + '" fill="#2a1c30">' + plainText(name) + "</text>"
        + '<text x="28" y="622" font-family="Inter, sans-serif" font-size="18" fill="#5c4a5a">Scan to add this Kat</text><text x="28" y="647" font-family="Inter, sans-serif" font-size="18" fill="#5c4a5a">to your litter</text>'
        + shape(qr, "#1a1026"), [0, 0, 512, 692], w.coat, w.mark, w.top, o.width ? [o.width, Math.round(o.width * 692 / 512)] : null);
}
// One small picture for each choice in the maker
function sample(code, i, v, o) {
    var p = PARTS[i], c = set(code, i, v); o = o || {};
    if (p.key === "pose" || p.key === "back") return picture(c, { themed: o.themed });
    if (p.key === "mood") return picture(c, { themed: o.themed, pose: 0, back: 11 });
    if (p.whole || (p.key === "marks" && v === 12)) { var n = p.key === "tail" ? 0 : 4, w = wholeKat(c, n, { themed: o.themed }); return doc(w.inside, n ? [16, -14, 390, 340] : [16, 62, 466, 276], w.coat, w.mark, w.top); }
    var h = head(c, { themed: o.themed }), t = p.key === "hat" || get(code, "hat") > 0; return doc(wholeHead(h), t ? [-30, -76, 316, 336] : p.key === "neck" ? [-10, 10, 276, 286] : [-10, 0, 276, 260], h.coat, h.mark);
}
function url(svg) { return svg ? "data:image/svg+xml;utf8," + encodeURIComponent(svg) : ""; }

var all = { AT, BASE, BROWS, COATS, COLOURS, EARS, EVERYDAY, EYES, GROUPS, HEADS, INK, LENGTH, MOODS, PARTS, PLAIN, POSE, POSES, ROOM, SECTIONS, SITE, SPACE, backdrop, body, card, coatOf, count, dark, defs, disc, doc, eye, faceWear, find, flip, forName, get, hat, hatBack, head, headPath, heart, hex, holiday, layers, light, link, locked, markOf, meet, mix, modern, mouth, neck, ok, pad, pale, parts, paw, pawBox, pen, picture, plainText, planet, pupil, put, read, rgb, roll, sample, scene, set, shape, shows, slide, star, star5, surprise, thing, tone, url, wholeHead, wholeKat };
Object.defineProperty(all, "SITE", { get: function () { return SITE; }, set: function (v) { SITE = v; } });
return all;
})();
