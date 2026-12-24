// Made by build.py from KatNap's own qr.js
var Qr = (function () {
// QR codes, versions 1 to 10 with error correction level M. Used on KatNap and on the website.
var EXP = [], LOG = []; (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
// For each version: check bytes per block, then the data bytes of each block
var BLOCKS = [null, [10, [16]], [16, [28]], [26, [44]], [18, [32, 32]], [24, [43, 43]], [16, [27, 27, 27, 27]], [18, [31, 31, 31, 31]], [22, [38, 38, 39, 39]], [22, [36, 36, 36, 37, 37]], [26, [43, 43, 43, 43, 44]]];
var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
function check(data, n) {
    var g = [1], i, j; for (i = 0; i < n; i++) { var next = []; for (j = 0; j <= g.length; j++) next[j] = (j < g.length ? g[j] : 0) ^ (j > 0 && g[j - 1] ? EXP[LOG[g[j - 1]] + i] : 0); g = next; }
    var r = data.concat(new Array(n).fill(0)); for (i = 0; i < data.length; i++) { var f = r[i]; if (f) for (j = 0; j < g.length; j++) if (g[j]) r[i + j] ^= EXP[LOG[g[j]] + LOG[f]]; }
    return r.slice(data.length);
}
function bch(v, poly, bits) { var r = v << bits; for (var i = 31; i >= bits; i--) if (r & (1 << i)) r ^= poly << (i - bits); return v << bits | r; }
// The squares of a code, as rows of true and false. Null if the text is too long.
function make(text) {
    var bytes = unescape(encodeURIComponent(text)).split("").map(function (c) { return c.charCodeAt(0); }), v = 1, i, j, room;
    for (; v <= 10; v++) { room = BLOCKS[v][1].reduce(function (a, b) { return a + b; }, 0); if (bytes.length + (v < 10 ? 2 : 3) <= room) break; }
    if (v > 10) return null;
    var bits = []; function put(n, len) { for (var k = len - 1; k >= 0; k--) bits.push(n >> k & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); }); put(0, Math.min(4, room * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var data = []; for (i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2)); for (i = 0; data.length < room; i++) data.push(i % 2 ? 17 : 236);
    var at = 0, blocks = BLOCKS[v][1].map(function (n) { var d = data.slice(at, at += n); return [d, check(d, BLOCKS[v][0])]; }), out = [];
    for (i = 0; i < 44; i++) blocks.forEach(function (b) { if (i < b[0].length) out.push(b[0][i]); });
    for (i = 0; i < BLOCKS[v][0]; i++) blocks.forEach(function (b) { out.push(b[1][i]); });

    var n = 17 + 4 * v, m = [], kept = []; for (i = 0; i < n; i++) { m.push(new Array(n).fill(false)); kept.push(new Array(n).fill(false)); }
    function set(x, y, on) { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = !!on; kept[y][x] = true; } }
    function eye(cx, cy) { for (var y = -4; y <= 4; y++) for (var x = -4; x <= 4; x++) { var d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); } }
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    eye(3, 3); eye(n - 4, 3); eye(3, n - 4);
    ALIGN[v].forEach(function (a) { ALIGN[v].forEach(function (b) { if ((a === 6 && b === 6) || (a === 6 && b === n - 7) || (a === n - 7 && b === 6)) return; for (var y = -2; y <= 2; y++) for (var x = -2; x <= 2; x++) set(a + x, b + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); }); });
    function format(mask) { var f = bch(mask, 0x537, 10) ^ 0x5412; function bit(k) { return f >> k & 1; } // level M is 00
        for (var k = 0; k <= 5; k++) set(8, k, bit(k)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (k = 9; k < 15; k++) set(14 - k, 8, bit(k));
        for (k = 0; k < 8; k++) set(n - 1 - k, 8, bit(k)); for (k = 8; k < 15; k++) set(8, n - 15 + k, bit(k)); set(8, n - 8, true); }
    format(0);
    if (v >= 7) { var w = bch(v, 0x1f25, 12); for (i = 0; i < 18; i++) { set(n - 11 + i % 3, Math.floor(i / 3), w >> i & 1); set(Math.floor(i / 3), n - 11 + i % 3, w >> i & 1); } }
    var k2 = 0; for (var right = n - 1; right > 0; right -= 2) { if (right === 6) right = 5; for (i = 0; i < n; i++) for (j = 0; j < 2; j++) { var x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - i : i; if (!kept[y][x]) { m[y][x] = k2 < out.length * 8 ? !!(out[k2 >> 3] >> (7 - (k2 & 7)) & 1) : false; k2++; } } }
    var MASK = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(y / 2) + Math.floor(x / 3)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function wear(mask) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!kept[y][x] && MASK[mask](x, y) === 0) m[y][x] = !m[y][x]; }
    function score() { var s = 0, dark = 0, a, b; for (a = 0; a < n; a++) for (var way = 0; way < 2; way++) { var run = 0, last = null, line = ""; for (b = 0; b < n; b++) { var c = way ? m[b][a] : m[a][b]; line += c ? 1 : 0; if (!way && c) dark++; if (c === last) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; last = c; } } for (var p = line.indexOf("1011101"); p >= 0; p = line.indexOf("1011101", p + 1)) if (line.substr(p - 4 < 0 ? 0 : p - 4, 4) === "0000" || line.substr(p + 7, 4) === "0000") s += 40; }
        for (a = 0; a < n - 1; a++) for (b = 0; b < n - 1; b++) if (m[a][b] === m[a][b + 1] && m[a][b] === m[a + 1][b] && m[a][b] === m[a + 1][b + 1]) s += 3; return s + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10; }
    var best = 0, low = Infinity; for (i = 0; i < 8; i++) { wear(i); format(i); var s = score(); if (s < low) { low = s; best = i; } wear(i); }
    wear(best); format(best);
    return m;
}
// As one shape that fills a square of `size`, at x and y
function path(text, x, y, size) {
    var m = make(text); if (!m) return "";
    var q = size / m.length, d = ""; for (var r = 0; r < m.length; r++) for (var c = 0; c < m.length; c++) if (m[r][c]) { var c0 = c; while (c < m.length && m[r][c]) c++; d += "M" + (x + c0 * q).toFixed(2) + " " + (y + r * q).toFixed(2) + "h" + ((c - c0) * q).toFixed(2) + "v" + (q + 0.02).toFixed(2) + "h-" + ((c - c0) * q).toFixed(2) + "z"; }
    return d;
}

var all = { ALIGN, BLOCKS, EXP, bch, check, make, path };
return all;
})();
