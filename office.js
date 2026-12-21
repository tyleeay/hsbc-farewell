/* ============================================================================================
   OUR FLOOR: CIB Data & Analytics, a thank-you card from David.
   A "pop-up" plan: the floor plan is drawn on a tilted ground plane (oblique view from the south,
   depth receding up and to the right) and everything stands up on it at true size in metres.
   Plan coordinates: X east (m) from the left wall, Y south (m) from the top of the window curve.
   World (engine) coordinates: x = X + (YF - Y) * SH, y = -Y * K + height.
   Depth order: every furniture item and person sits in the 'mid' band with z = Y * 100 (south = in front).
   ============================================================================================ */
(function () {
var K = 0.5, SH = 0.3, YF = 8.6, WALL_H = 2.8, XW = -8.4;
function P(X, Y, h) { return [X + (YF - Y) * SH, -Y * K + (h || 0)]; }
function Ywin(X) { if (X <= 9) { var u = (X - 9) / 9; return 2.2 * u * u; } var v = (X - 9) / 6; return Math.min(1.8, 1.8 * v * v); }
var OFFICE = { P: P, K: K, SH: SH, YF: YF };
XS.office = OFFICE;
XS.planWalk = true;

/* ------------------------------------------------------------ the people ------------------------------------------------------------ */
var SEATS = {
  1: [3.8, 1.5, 1], 2: [5.5, 1.5, -1], 3: [7.2, 1.5, 1], 4: [3.8, 4.0, 1], 5: [5.5, 4.0, -1], 6: [7.2, 4.0, 1],
  7: [10.3, 1.5, -1], 8: [11.7, 1.5, -1], 9: [13.2, 1.5, 1], 10: [10.3, 4.0, 1], 11: [11.7, 4.0, 1], 12: [13.2, 4.0, -1],
  13: [10.7, 5.3, 1], 14: [12.0, 5.3, -1], 15: [13.4, 5.3, 1],
  16: [6.4, 5.7, 1], 17: [6.4, 7.2, 1], 18: [9.5, 5.7, -1], 19: [9.5, 7.2, -1],
  20: [15.9, 3.0, 1], 21: [15.9, 3.9, 1], 22: [15.9, 4.8, 1],
  /* the new west room: meeting table A (41-46) and desk B (47, 48, 50, 51) */
  /* A is a wide horizontal table, three a side north and south; B is a 2x2 like the long tables */
  41: [-7.55, 2.45, 1], 42: [-6.5, 2.45, -1], 43: [-5.45, 2.45, -1], 44: [-7.55, 4.65, -1], 45: [-6.5, 4.65, 1], 46: [-5.45, 4.65, 1],
  47: [-4.1, 3.05, 1], 48: [-4.1, 4.25, 1], 50: [-1.1, 3.05, -1], 51: [-1.1, 4.25, -1],
  /* the second long table, west of Ana's: 53-56 */
  53: [1.8, 5.7, 1], 54: [1.8, 7.2, 1], 55: [4.9, 5.7, -1], 56: [4.9, 7.2, -1],
  /* Guangzhou meeting room */
  31: [37.2, 3.8, 1], 33: [37.2, 5.0, 1], 35: [37.2, 6.2, 1], 32: [40.2, 3.8, -1], 34: [40.2, 5.0, -1], 36: [40.2, 6.2, -1]
};
var GZ = 34; OFFICE.GZ = GZ;
OFFICE.SEATS = SEATS;

var TEAM = {
  31: { name: 'Benson', role: 'Guangzhou', sex: 'm',
    costume: { skin: '#f1cca8', hair: '#1f1b1d', hairStyle: 'short', top: '#56687f', bottom: '#2c2f3d', collar: '#f4f1e8', shoes: '#20222c', build: 1 },
    letter: ['Dear Benson,', 'Thank you for having me from the very start of my internship, and for letting me support you on your work.', 'It was a great way to begin.'] },
  32: { name: 'Charles', role: 'Guangzhou', sex: 'm',
    costume: { skin: '#efc6a2', hair: '#2b2320', hairStyle: 'short', glasses: true, top: '#2f3440', bottom: '#2c2f3d', collar: '#f4f1e8', buttons: true, shoes: '#20222c', build: 1 },
    letter: ['Dear Charles,', 'Thank you for always sharing your knowledge with me, about the bank and about the work. You gave me confidence in what I do, along with so much career advice and support.', 'Let’s keep in touch!'] },
  33: { name: 'Jennifer', role: 'Guangzhou', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#231c1c', hairStyle: 'long', top: '#7fa5a0', bottom: '#2c2f3d', shoes: '#20222c', build: 1 },
    letter: ['Dear Jennifer,', 'Thank you for all your support on my work, and especially for your continuous support on the DAL work. I know it has been a hard time, and I really appreciate you sticking with it.', 'It was a pleasure working with you!'] },
  34: { name: 'Jane', role: 'Guangzhou', sex: 'f',
    costume: { skin: '#f3d6be', hair: '#3a2a22', hairStyle: 'ponytail', top: '#c9a0b5', bottom: '#3a3f4f', shoes: '#20222c', build: 1 },
    letter: ['Dear Jane,', 'We haven’t met in person yet, but I’m so glad I got the chance to work with you on the BFCR project.', 'Working so closely together is what got the automation live. Thank you, and I hope we meet one day!'] },
  35: { name: 'Rachel', role: 'Guangzhou', sex: 'f',
    costume: { skin: '#f1cca8', hair: '#2b2320', hairStyle: 'long', top: '#e9dfc8', bottom: '#5a5148', shoes: '#5c4630', build: 1 },
    letter: ['Dear Rachel,', 'Thank you for everything. It was lovely working with you!'] },
  36: { name: 'Shirley', role: 'Guangzhou', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#4a3423', hairStyle: 'long', top: '#a4492f', bottom: '#2c2f3d', shoes: '#20222c', build: 1 },
    letter: ['Dear Shirley,', 'Thank you for working with me, and for all your feedback and support along the way.', 'It was so nice working with you and Aafreen together. I really enjoyed it!'] },

  5: { name: 'Nicole', role: 'Graduate trainee', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#2b2320', hairStyle: 'long', glasses: true, top: '#262b3a', bottom: '#3a3f4f', shoes: '#20222c', build: 1 },
    letter: ['Dear Nicole,', 'Thank you for always making time for me whenever I dropped by for a chat. Your advice on life and your stories about your own career path gave me a clearer picture of what lies ahead.', 'I’m grateful to have had such a kind and generous person to talk to.'] },
  6: { name: 'Mayo', role: 'People manager', sex: 'f',
    costume: { skin: '#f1cca8', hair: '#3a2a22', hairStyle: 'long', top: '#6a2f4a', bottom: '#2c2f3d', shoes: '#20222c', buttons: true, collar: '#efe4c4', girth: 0.15, build: 1 },
    letter: ['Dear Mayo,', 'Thank you for giving me this opportunity in the first place. I learned so much from you about work ethic and how to carry myself professionally, and I really appreciated all your help with the admin side of things.', 'Your kindness made the whole journey smoother than I could have hoped.'] },
  10: { name: 'Daphne', role: '', sex: 'f', pose: 'daphne',
    costume: { skin: '#f3d2b6', hair: '#6b4a2a', hairStyle: 'long', top: '#dc8ea0', bottom: '#2f4f6a', shoes: '#a8243a', build: 1 },
    letter: ['Dear Daphne,', 'Thank you for being the sunshine of the office! Your energy lifts everyone’s mood and makes this such a good place to work.', 'I also really valued your advice on how to stand out in a team and your insights on the job market. They gave me a lot to think about.'] },
  16: { name: 'Ana', role: '', sex: 'f',
    costume: { skin: '#f3d6be', hair: '#3a2a22', hairStyle: 'long', top: '#e9e4d6', bottom: '#3a4660', collar: '#c9a877', shoes: '#5c4630', build: 1 },
    letter: ['Dear Ana,', 'Thank you for always being so kind, and for sharing so many good snacks with me. That homemade chocolate cookie is one of my favourite memories of this internship!', 'Your warmth made the office feel like a friendly place.'] },
  17: { name: 'Aafreen', role: '', sex: 'f',
    costume: { skin: '#6b3f28', hair: '#2b2320', hairStyle: 'long', top: '#ecc53a', bottom: '#2c2f3d', shoes: '#20222c', build: 1 },
    letter: ['Dear Aafreen,', 'Thank you for all the fun, and for always taking the time to leave thoughtful comments on my work.', 'Hearing your appreciation meant a lot to me and made me want to do even better.'] },
  18: { name: 'Keru', role: '', sex: 'm',
    costume: { skin: '#5a3422', hair: '#1c1b22', hairStyle: 'short', top: '#3f76b8', bottom: '#2c2f3d', collar: '#f4f1e8', shoes: '#20222c', build: 1 },
    letter: ['Dear Keru,', 'Thank you for helping me find my feet when I first joined. You made it so much easier for me to get familiar with the team and feel like I belonged.', 'I really appreciate your kindness and help.'] },
  19: { name: 'Cindy', role: '', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#231c1c', hairStyle: 'long', top: '#f4f1e8', bottom: '#5a5148', shoes: '#20222c', build: 1 },
    letter: ['Dear Cindy,', 'Thank you for always answering my questions so patiently and for reassuring me whenever I was unsure.', 'You gave me the confidence to keep going, and working with you has been a real pleasure.'] },
  20: { name: 'Dabby', role: '', sex: 'f',
    costume: { skin: '#f1cca8', hair: '#4a3423', hairStyle: 'ponytail', top: '#e2792b', bottom: '#3a4660', shoes: '#f4f1e8', build: 1 },
    letter: ['Dear Dabby,', 'Thank you for all the fun chats and for always bringing such great energy to the office. Talking with you was always a highlight of my day, and your openness made me feel right at home.', 'Wishing you all the best on your graduate trainee journey!'] },
  21: { name: 'Serena', role: '', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#2b2320', hairStyle: 'long', top: '#7b5236', bottom: '#2c2f3d', collar: '#efe4c4', shoes: '#20222c', build: 1 },
    letter: ['Dear Serena,', 'Thank you for all the lovely coffee chats! They were some of the best breaks in my week, and I learned a lot from hearing about your journey as a graduate trainee.', 'I hope we keep in touch.'] },
  22: { name: 'Tiffany', role: '', sex: 'f',
    costume: { skin: '#f1cca8', hair: '#4a3423', hairStyle: 'long', top: '#c9b98a', bottom: '#5a606c', shoes: '#f4f1e8', build: 1 },
    letter: ['Dear Tiffany,', 'Thank you for the coffee chats and for all your advice on my CV and on life. Your honest tips were incredibly helpful, and I really enjoyed every conversation.', 'Let’s grab a coffee again soon!'] },
  /* my batch of interns, and the cool uncle across the second long table */
  53: { name: 'Natellie', role: 'Fellow intern, same batch', sex: 'f',
    costume: { skin: '#c99a72', hair: '#1f1b1d', hairStyle: 'long', top: '#c9a877', sleeves: 'long', collar: '#e9dfc8', bottom: '#5a5148', shoes: '#efe4c4', girth: 0.05, build: 1 },
    letter: ['Dear Natellie,', 'Thank you for all the chats and for always being up for a walk around the floor. I learned so much from you, and being in the same intern batch made this whole experience a lot more fun.', 'Terima kasih, and let’s keep in touch!'] },
  54: { name: 'Aafeef', role: 'Fellow intern, same batch', sex: 'm',
    costume: { skin: '#4a2a1c', hair: '#141216', hairStyle: 'short', beard: true, beardColor: '#141216', glasses: true, top: '#8fb3d6', bottom: '#5f7fa3', collar: '#f4f1e8', buttons: true, shoes: '#141216', build: 1 },
    letter: ['Dear Aafeef,', 'Thank you for always being so well dressed and so calm, whatever the day threw at us. And thank you for rescuing us from every IT and technical problem, every single time. We would have been lost without you.', 'Proud to have been in the same batch as you.'] },
  55: { name: 'Danny', role: '', sex: 'm',
    costume: { skin: '#efc6a2', hair: '#7a7570', hairStyle: 'short', glasses: true, top: '#6f7f5c', bottom: '#3f5873', shoes: '#f4f1e8', girth: 0.12, build: 1 },
    letter: ['Dear Danny,', 'Thank you for always recommending the best restaurants around the office. Thanks to you, lunch was never boring! And thank you for being such a nice uncle to all of us interns.', 'I owe you a meal at one of your spots!'] },
  14: { name: 'Hailay Lau', role: 'Fellow intern, same batch', sex: 'f',
    costume: { skin: '#f3d6be', hair: '#4a3423', hairStyle: 'long', top: '#d9d2c4', sleeves: 'long', bottom: '#1b1d24', shoes: '#f4f1e8', girth: -0.1, build: 1 },
    letter: ['Dear Hailay,', 'Thank you for all the energy you brought to our batch. From lunch runs to late-afternoon chats, you always made the day more fun.', 'Please be more confident in yourself, because you are better than you think. I don’t want to bump into you later washing dishes at the back of a restaurant!'] },
  11: { name: 'David', role: 'Intern, CIB Data & Analytics · seat 11 (that’s me)', sex: 'm',
    costume: { skin: '#f1cca8', hair: '#1f1b1d', hairStyle: 'short', top: '#bcd3e6', bottom: '#2f3a52', shoes: '#3a2a22', collar: '#f4f1e8', girth: -0.2, build: 1 },
    letter: ['Dear team,',
      'Thank you for welcoming the new kid on the floor. Every one of you taught me something, whether over a desk, a coffee or a cookie, and I am leaving a much better version of the person who first walked through that gate.',
      'Tap anyone on the floor to find the note I left for them.'] },
  13: { name: 'Hyejin', role: 'My reporting manager · seat 13', sex: 'f',
    costume: { skin: '#f3d2b6', hair: '#231c1c', hairStyle: 'long', glasses: true, top: '#e8e0cf', garment: 'none', bottom: '#3a3f4f', shoes: '#20222c', build: 1 },
    letter: ['Dear Hyejin,',
      'Thank you for being such a patient and thoughtful manager. You taught me to check every detail before delivering and to make sure my work is something people can rely on. That habit will stay with me.',
      'Thank you, too, for all the motivation along the way.'] },
  9: { name: 'Carly', role: 'Head of Data Analytics', sex: 'f',
    costume: { skin: '#f6dcc4', hair: '#b4432a', hairStyle: 'ponytail', glasses: true, top: '#2f9a94', sleeves: 'long', collar: '#ecc53a', sash: '#d9547a', bottom: '#e2792b', shoes: '#a8243a', build: 1 },
    letter: ['Dear Carly,', 'Thank you for having us interns help with the annual party. It was so much fun, and it made us feel like a real part of the team.', 'Thank you, too, for taking the time to connect with us every month, and for cheering up the whole workplace. You make this floor a brighter place to come to.'] },
  12: { name: 'Alex', role: 'Team head · seat 12', sex: 'm',
    costume: { skin: '#efc6a2', hair: '#4a3423', hairStyle: 'short', top: '#2a3556', bottom: '#2a3556', shoes: '#1b1d24', collar: '#f4f1e8', buttons: true, girth: 0.1, build: 1 },
    letter: ['Dear Alex,',
      'Thank you for leading the team with such grace and for always making time to guide me, both on my work and on my startup. Your encouragement gave me confidence I didn’t know I had.',
      'It has been an honour to learn under you, Captain.'] }
};
OFFICE.TEAM = TEAM;

var DEF = {
  id: 'office',
  title: 'Our floor',
  subtitle: 'CIB DATA & ANALYTICS',
  bounds: { x0: -10.2, y0: -5.4, x1: 22.5, y1: 6.2 },
  home: { x: 6.4, y: -1.2, w: 31 },
  nameSet: 'international',
  maxPx: 220,

  background: function (g, view, t, S) {
    var Kt = XS.kit, n = S.state.night || 0, mix = XS.col.mix;
    Kt.sky(g, view, { y0: -1, y1: 9, top: mix('#c4d6dc', '#141a35', n), bottom: mix('#efe3c6', '#3b3552', n), bands: 5 });
    if (n > 0.4) { g.alpha(n); Kt.stars(g, view, { n: 60, cell: 260 }); g.alpha(1); }
    /* the hills across the harbour, then the towers */
    var hill = mix('#a9b8b6', '#262b45', n);
    g.path(function (c) { c.moveTo(-6, 0.4); c.bezierCurveTo(-1, 2.6, 3, 3.2, 7, 2.2); c.bezierCurveTo(10, 1.5, 12, 2.9, 16, 3.3); c.bezierCurveTo(19, 3.6, 23, 2.2, 28, 1.0); c.bezierCurveTo(31, 2.4, 36, 2.0, 42, 1.6); c.bezierCurveTo(48, 1.2, 54, 2.0, 58, 1.0); c.lineTo(58, 0); c.lineTo(-6, 0); c.closePath(); }, { fill: hill, stroke: 'none' });
    /* the tall waisted TV tower on the Guangzhou side */
    if (S.id !== 'office') (function () { var cx = 47.6, tw = mix('#a9b5bb', '#2a3050', n * 0.9); g.path(function (c) { c.moveTo(cx - 0.75, 0.1); c.quadraticCurveTo(cx - 0.12, 4.4, cx - 0.55, 8.2); c.lineTo(cx + 0.35, 8.2); c.quadraticCurveTo(cx + 0.02, 4.4, cx + 0.75, 0.1); c.closePath(); }, { fill: tw, stroke: XS.col.alpha('#3a2a20', 0.4), lw: 'hair' }); for (var k = 1; k < 16; k++) { var yy = k * 0.5, hw = 0.12 + Math.abs(yy - 4.4) * 0.12; g.line(cx - hw, yy, cx + hw, yy + 0.25, { stroke: XS.col.alpha('#3a2a20', 0.25), lw: 'hair' }); } g.line(cx - 0.1, 8.2, cx - 0.1, 9.6, { stroke: XS.col.alpha('#3a2a20', 0.5), lw: 'fine' }); if (n > 0.3) g.circle(cx - 0.1, 9.6, 0.08, { fill: '#ff6a4a', stroke: 'none' }); })();
    g.rect(-6, -0.6, 64, 1.0, { fill: mix('#9fb9c2', '#1d2440', n), stroke: 'none' });
    var r = XS.rand(77), x = -5;
    var xEnd = S.id === 'office' ? 26 : 56; if (S.id !== 'office') x = 29;
    while (x < xEnd) {
      var w = r.range(0.7, 1.8), h = r.range(1.2, 4.6) * (r.chance(0.15) ? 1.45 : 1), col = mix(r.pick(['#b7c3c4', '#c3c8bd', '#a9b5bb', '#c9c1ae']), '#2a3050', n * 0.9);
      g.rect(x, 0.1, w, h, { fill: col, stroke: XS.col.alpha('#3a2a20', 0.35), lw: 'hair' });
      var rows = Math.floor(h / 0.28), cols = Math.max(2, Math.floor(w / 0.22));
      for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
        var lit = XS.hash(i * 31 + j, (x * 100) | 0) < 0.45;
        var wc = n > 0.3 ? (lit ? mix('#ffe9a3', '#fff3c9', 0.3) : '#3a4062') : XS.col.alpha('#56687f', 0.18);
        if (n > 0.3 || (i + j) % 2 === 0) g.rect(x + 0.08 + j * (w - 0.16) / cols, 0.25 + i * 0.28, (w - 0.16) / cols * 0.55, 0.13, { fill: wc, stroke: 'none', alpha: n > 0.3 ? n : 1 });
      }
      x += w + r.range(0.05, 0.5);
    }
  },

  tour: [
    { x: 6.4, y: -1.4, w: 32, title: 'Our floor', text: 'The floor where I spent my placement with CIB Data & Analytics. Tap anyone with a name tag to read the note I left for them.' },
    { x: 12.9, y: -1.55, w: 7, title: 'My desk, seat 11', text: 'Between Daphne and Alex, with Hyejin right behind me. Not a bad place to learn.' },
    { x: 7.7, y: -1.5, w: 6, title: 'Nicole and Mayo', text: 'Across the pillar, at the other long bench.' },
    { x: 8.5, y: -2.85, w: 7, title: 'The long table', text: 'Ana, Aafreen, Keru and Cindy, with a plate of cookies in the middle.' },
    { x: -2.6, y: -0.9, w: 10, title: 'The west room', text: 'Behind the glass wall: a meeting table and a shared desk, with a big window of its own.' },
    { x: 12.5, y: -3.2, w: 6.5, title: 'The snack corner', text: 'Where the afternoon energy came from.' },
    { x: -2.2, y: -3.1, w: 12, title: 'The pantry and the ramp', text: 'A small slope down to the pantry: a sink to fill your bottle, the coffee machine, two chat pods, and plenty of good conversations.' },
    { x: 17.7, y: -2.0, w: 7, title: 'Through the glass', text: 'Dabby, Serena and Tiffany, in the room behind the glass wall.' },
    { x: 2.8, y: -3.8, w: 7, title: 'The main gate', text: 'Where every day started. Try “My last day” in Actions.' }
  ],

  build: function (S) {
    var Kt = XS.kit, INK = XS.INK, st = S.state, mix = XS.col.mix, HK = S.id === 'office';
    st.night = 0;
    var F = function (col, w) { return { fill: col, stroke: INK, lw: w || 'fine' }; };
    function poly(g, pts, style) { g.poly(pts, style); }
    /* a box in plan: X0..X1, Y0 (north) .. Y1 (south), from height z0 to z1 */
    function box(g, X0, X1, Y0, Y1, z0, z1, top, front, side, lw) {
      var a = P(X0, Y1, z1), b = P(X1, Y1, z1), c = P(X1, Y0, z1), d = P(X0, Y0, z1);
      poly(g, [P(X1, Y1, z0), P(X1, Y0, z0), c, b], F(side || XS.col.shade(front, -0.12), lw));
      poly(g, [P(X0, Y1, z0), P(X1, Y1, z0), b, a], F(front, lw));
      poly(g, [a, b, c, d], F(top, lw));
    }
    OFFICE.box = box;
    function ground(Xs, Ys) { var o = []; for (var i = 0; i < Xs.length; i++) o.push(P(Xs[i], Ys[i], 0)); return o; }

    if (HK) {
    /* ======================= floor ======================= */
    S.back({ name: 'floor', z: -10 }, function (g) {
      var out = [P(XW, YF), P(XW, 2.2), P(0, Ywin(0))]; for (var X = 0.5; X <= 15; X += 0.5) out.push(P(X, Ywin(X)));
      out.push(P(18.2, 1.8), P(18.2, YF));
      g.poly(out, { fill: '#cfd2c4', stroke: INK, lw: 'obj' });
      /* carpet tiles */
      for (var Y = 1; Y < YF; Y += 1) { var x0 = Y >= 2.2 ? XW : 0; if (Y < 2.2) for (var X2 = 0; X2 <= 15; X2 += 0.25) if (Ywin(X2) < Y) { x0 = X2; break; } g.line(P(x0, Y)[0], P(x0, Y)[1], P(15, Y)[0], P(15, Y)[1], { stroke: XS.col.alpha('#7d6a58', 0.25), lw: 'hair' }); }
      for (var X3 = XW + 1; X3 < 15; X3 += 1) { var a = P(X3, X3 < 0 ? 2.2 : Ywin(X3)), b = P(X3, YF); g.line(a[0], a[1], b[0], b[1], { stroke: XS.col.alpha('#7d6a58', 0.2), lw: 'hair' }); }
      /* office B carpet */
      g.poly(ground([15.1, 18.2, 18.2, 15.1], [1.8, 1.8, YF, YF]), { fill: '#d4cdb8', stroke: 'none' });
      /* pantry tiles and the entrance strip */
      g.poly(ground([XW, 0, 0, XW], [2.2, 2.2, 5.0, 5.0]), { fill: '#d6d4c2', stroke: 'none' });
      g.poly(ground([XW, 0, 0, XW], [5.0, 5.0, YF, YF]), { fill: '#e9e1cc', stroke: INK, lw: 'fine' });
      for (var tY = 5.5; tY < YF; tY += 0.5) { var p0 = P(XW, tY), p1 = P(0, tY); g.line(p0[0], p0[1], p1[0], p1[1], { stroke: XS.col.alpha('#7d6a58', 0.35), lw: 'hair' }); }
      for (var tX = XW + 0.5; tX < -0.01; tX += 0.5) { var q0 = P(tX, 5), q1 = P(tX, YF); g.line(q0[0], q0[1], q1[0], q1[1], { stroke: XS.col.alpha('#7d6a58', 0.35), lw: 'hair' }); }
      /* carpet in the two chat pods */
      g.poly(ground([-6.4, 0, 0, -6.4], [5.0, 5.0, 6.18, 6.18]), { fill: '#c9cfc2', stroke: INK, lw: 'fine' });
      /* door swing of the west room */
      var wh = P(-0.4, 4.1);
      g.path(function (c) { var n = 12; c.moveTo(wh[0], wh[1]); for (var i = 0; i <= n; i++) { var aa = Math.PI * i / (2 * n), pp = P(-0.4 + Math.sin(aa) * 0.75, 4.1 + Math.cos(aa) * 0.75); c.lineTo(pp[0], pp[1]); } }, { stroke: XS.col.alpha('#3a2a20', 0.6), lw: 'hair', dash: [4, 3] });
      /* the ramp: striped, with an arrow down */
      g.poly(ground([0, 1.1, 1.1, 0], [5.0, 5.0, YF, YF]), { fill: '#bdb7a6', stroke: INK, lw: 'fine' });
      for (var rY = 5.2; rY < YF; rY += 0.22) { var r0 = P(0.05, rY), r1 = P(1.05, rY); g.line(r0[0], r0[1], r1[0], r1[1], { stroke: XS.col.alpha('#3a2a20', 0.35), lw: 'hair' }); }
      /* door swings of the main gate */
      var hinge1 = P(-0.9, YF), hinge2 = P(1.1, YF);
      g.path(function (c) { var n = 14; c.moveTo(hinge1[0], hinge1[1]); for (var i = 0; i <= n; i++) { var aa = Math.PI * i / (2 * n), pp = P(-0.9 + Math.cos(aa) * 1.0, YF - Math.sin(aa) * 1.0); c.lineTo(pp[0], pp[1]); } }, { stroke: XS.col.alpha('#a4492f', 0.8), lw: 'fine', dash: [5, 4] });
      g.path(function (c) { var n = 14; c.moveTo(hinge2[0], hinge2[1]); for (var i = 0; i <= n; i++) { var aa = Math.PI * i / (2 * n), pp = P(1.1 - Math.cos(aa) * 1.0, YF - Math.sin(aa) * 1.0); c.lineTo(pp[0], pp[1]); } }, { stroke: XS.col.alpha('#a4492f', 0.8), lw: 'fine', dash: [5, 4] });
      /* a doormat */
      g.poly(ground([-0.6, 0.8, 0.8, -0.6], [8.15, 8.15, 8.5, 8.5]), { fill: '#8a5a36', stroke: INK, lw: 'hair' });
      /* office B door swing */
      var dh = P(15.05, 8.1);
      g.path(function (c) { var n = 12; c.moveTo(dh[0], dh[1]); for (var i = 0; i <= n; i++) { var aa = Math.PI * i / (2 * n), pp = P(15.05 + Math.sin(aa) * 0.85, 8.1 - Math.cos(aa) * 0.85); c.lineTo(pp[0], pp[1]); } }, { stroke: XS.col.alpha('#3a2a20', 0.6), lw: 'hair', dash: [4, 3] });
    });

    /* after dark: the floor falls into shade except under the ceiling lights */
    var LIGHTS = [[-6.4, 3.6], [-2.6, 3.6], [-6.9, 7.2], [-2.4, 7.4], [-4.6, 5.6], [-1.6, 5.6], [0.55, 6.6], [3.4, 6.3], [5.7, 2.8], [8.0, 6.3], [11.8, 2.8], [12.1, 6.2], [9.0, 4.6], [3.0, 3.6], [14.5, 4.6], [16.7, 3.9], [16.8, 6.8]];
    S.back({ name: 'night floor', z: -9 }, function (g) {
      var n = st.night || 0; if (n < 0.02) return;
      var out = [P(XW, YF), P(XW, 2.2), P(0, Ywin(0))]; for (var X = 0.5; X <= 15; X += 0.5) out.push(P(X, Ywin(X)));
      out.push(P(18.2, 1.8), P(18.2, YF));
      g.poly(out, { fill: XS.col.alpha('#2a2440', 0.34 * n), stroke: 'none' });
      LIGHTS.forEach(function (L) { var c = P(L[0], L[1]); [[1.5, 0.05], [1.3, 0.05], [1.1, 0.06], [0.9, 0.06], [0.7, 0.07], [0.5, 0.07], [0.3, 0.07]].forEach(function (r) { g.ellipse(c[0], c[1], r[0], r[0] * K * 0.95, { fill: XS.col.alpha('#ffe7ae', r[1] * n), stroke: 'none' }); }); });
    });
    /* and the lights show up in the glass */
    S.back({ name: 'night reflections', z: -3 }, function (g) {
      var n = st.night || 0; if (n < 0.02) return;
      function streak(X, Yw, h, w) { g.poly([P(X, Yw, h), P(X + w, Yw, h), P(X + w, Yw, h + 0.09), P(X, Yw, h + 0.09)], { fill: XS.col.alpha('#ffe2a0', 0.5 * n), stroke: 'none' }); g.poly([P(X - 0.1, Yw, h - 0.06), P(X + w + 0.1, Yw, h - 0.06), P(X + w + 0.1, Yw, h + 0.15), P(X - 0.1, Yw, h + 0.15)], { fill: XS.col.alpha('#ffe2a0', 0.14 * n), stroke: 'none' }); }
      for (var X = XW + 0.75; X < -0.6; X += 1.4) { streak(X, 2.2, 1.95, 0.5); streak(X + 0.5, 2.2, 1.45, 0.35); }
      for (X = 0.95; X < 14.4; X += 1.5) { streak(X, Ywin(X + 0.3), 1.95, 0.55); streak(X + 0.6, Ywin(X + 0.8), 1.45, 0.35); }
      for (X = 15.6; X < 18; X += 1.3) streak(X, 1.8, 1.95, 0.5);
    });

    /* ======================= walls (cut and inked, the cutaway way) ======================= */
    S.back({ name: 'window wall', z: -5 }, function (g) {
      var n = st.night || 0, top = [], bot = [], X;
      for (X = 0; X <= 15.001; X += 0.25) { bot.push(P(X, Ywin(X), 0)); top.push(P(X, Ywin(X), WALL_H)); }
      var glass = bot.concat(top.slice().reverse());
      g.poly(glass, { fill: XS.col.alpha(mix('#cfe6ec', '#2a3456', n), 0.38), stroke: 'none' });
      g.polyline(top, { stroke: INK, lw: 'obj' }); g.polyline(bot, { stroke: INK, lw: 'obj' });
      for (X = 0; X <= 15.001; X += 1.5) { var a = P(X, Ywin(X), 0), b = P(X, Ywin(X), WALL_H); g.line(a[0], a[1], b[0], b[1], { stroke: '#56687f', lwWorld: 0.07 }); }
      /* sill and transom */
      var sill = [], tr = []; for (X = 0; X <= 15.001; X += 0.25) { sill.push(P(X, Ywin(X), 0.35)); tr.push(P(X, Ywin(X), 2.35)); }
      g.polyline(sill, { stroke: '#56687f', lw: 'fine' }); g.polyline(tr, { stroke: '#56687f', lw: 'fine' });
      /* the cut top of the facade */
      var cut = top.concat(top.map(function (p) { return [p[0], p[1] + 0.22]; }).reverse()); g.poly(cut, { cut: 'concrete', stroke: INK, lw: 'fine' });
      /* the straight window over the west room */
      var wr = [P(XW, 2.2, 0), P(0, 2.2, 0), P(0, 2.2, WALL_H), P(XW, 2.2, WALL_H)];
      g.poly(wr, { fill: XS.col.alpha(mix('#cfe6ec', '#2a3456', n), 0.38), stroke: INK, lw: 'obj' });
      for (X = XW; X <= 0.01; X += 1.4) { var w0 = P(X, 2.2, 0), w1 = P(X, 2.2, WALL_H); g.line(w0[0], w0[1], w1[0], w1[1], { stroke: '#56687f', lwWorld: 0.07 }); }
      var ws0 = P(XW, 2.2, 0.35), ws1 = P(0, 2.2, 0.35), wt0 = P(XW, 2.2, 2.35), wt1 = P(0, 2.2, 2.35); g.line(ws0[0], ws0[1], ws1[0], ws1[1], { stroke: '#56687f', lw: 'fine' }); g.line(wt0[0], wt0[1], wt1[0], wt1[1], { stroke: '#56687f', lw: 'fine' });
      g.poly([P(XW, 2.2, WALL_H), P(0, 2.2, WALL_H), P(0, 2.2, WALL_H + 0.22), P(XW, 2.2, WALL_H + 0.22)], { cut: 'concrete', stroke: INK, lw: 'fine' });
      for (X = XW + 0.2; X < -0.5; X += 1.4) { g.poly([P(X, 2.2, WALL_H - 0.05), P(X + 1.0, 2.2, WALL_H - 0.05), P(X + 1.0, 2.2, WALL_H - 0.5), P(X, 2.2, WALL_H - 0.5)], { fill: XS.col.alpha('#f2ead6', 0.75), stroke: INK, lw: 'hair' }); }
      /* office B window */
      var ob = [P(15, 1.8, 0), P(18.2, 1.8, 0), P(18.2, 1.8, WALL_H), P(15, 1.8, WALL_H)];
      g.poly(ob, { fill: XS.col.alpha(mix('#cfe6ec', '#2a3456', n), 0.38), stroke: INK, lw: 'obj' });
      for (X = 15; X <= 18.21; X += 1.6) { var c0 = P(X, 1.8, 0), c1 = P(X, 1.8, WALL_H); g.line(c0[0], c0[1], c1[0], c1[1], { stroke: '#56687f', lwWorld: 0.07 }); }
      g.poly([P(15, 1.8, WALL_H), P(18.2, 1.8, WALL_H), P(18.2, 1.8, WALL_H + 0.22), P(15, 1.8, WALL_H + 0.22)], { cut: 'concrete', stroke: INK, lw: 'fine' });
      /* blinds, half down */
      for (X = 0.3; X < 15; X += 1.5) { var bb = []; for (var x2 = X; x2 <= X + 1.2; x2 += 0.2) bb.push(P(x2, Ywin(x2), WALL_H - 0.05)); var bl = bb.concat(bb.slice().reverse().map(function (p) { return [p[0], p[1] - 0.45]; })); g.poly(bl, { fill: XS.col.alpha('#f2ead6', 0.75), stroke: INK, lw: 'hair' }); }
    });
    S.back({ name: 'west wall', z: -4 }, function (g) {
      /* inner face of the west wall, cut at 2.8 m: a screen for the meeting table, a pinboard in the pantry */
      var n = st.night || 0;
      g.poly([P(XW, YF, 0), P(XW, 2.2, 0), P(XW, 2.2, WALL_H), P(XW, YF, WALL_H)], { fill: '#e9dfc8', stroke: INK, lw: 'obj' });
      g.poly([P(XW - 0.25, YF, WALL_H), P(XW - 0.25, 2.2, WALL_H), P(XW, 2.2, WALL_H), P(XW, YF, WALL_H)], { cut: 'concrete', stroke: INK, lw: 'fine' });
      g.poly([P(XW, 3.25, 1.0), P(XW, 4.75, 1.0), P(XW, 4.75, 1.85), P(XW, 3.25, 1.85)], { fill: '#262b3a', stroke: INK, lw: 'fine' });
      g.flat(function () { g.poly([P(XW, 3.35, 1.07), P(XW, 4.65, 1.07), P(XW, 4.65, 1.78), P(XW, 3.35, 1.78)], { fill: mix('#dcebee', '#9fe8d0', n * 0.5), stroke: 'none' }); });
      [[3.5, 1.15, 0.12, '#3f76b8'], [3.7, 1.15, 0.28, '#a4492f'], [3.9, 1.15, 0.2, '#3f76b8'], [4.1, 1.15, 0.4, '#a4492f'], [4.3, 1.15, 0.33, '#3f76b8']].forEach(function (b) { g.flat(function () { g.poly([P(XW, b[0], b[1]), P(XW, b[0] + 0.12, b[1]), P(XW, b[0] + 0.12, b[1] + b[2]), P(XW, b[0], b[1] + b[2])], { fill: b[3], stroke: 'none' }); }); });
      g.poly([P(XW, 6.0, 0.95), P(XW, 7.4, 0.95), P(XW, 7.4, 1.8), P(XW, 6.0, 1.8)], { fill: '#c99a5e', stroke: INK, lw: 'fine' });
      var notes = [[6.2, 1.55, '#ecc53a'], [6.55, 1.3, '#dc8ea0'], [6.9, 1.5, '#7fc3d2'], [7.1, 1.2, '#ecc53a'], [6.35, 1.1, '#f4f1e8']];
      notes.forEach(function (nn) { g.poly([P(XW, nn[0], nn[1]), P(XW, nn[0] + 0.22, nn[1]), P(XW, nn[0] + 0.22, nn[1] + 0.2), P(XW, nn[0], nn[1] + 0.2)], { fill: nn[2], stroke: INK, lw: 'hair' }); });
    });
    /* the south wall is cut at the floor: just the poché strip, with a gap for the gate */
    S.front({ name: 'south wall cut', z: 900 }, function (g) {
      function strip(X0, X1) { g.poly([P(X0, YF + 0.25, 0), P(X1, YF + 0.25, 0), P(X1, YF, 0.25), P(X0, YF, 0.25)], { cut: 'concrete', stroke: INK, lw: 'fine' }); }
      strip(XW - 0.25, -0.9); strip(1.1, 18.45);
      /* gate frame posts */
      [-0.9, 1.1].forEach(function (X) { g.poly([P(X - 0.06, YF, 0), P(X + 0.06, YF, 0), P(X + 0.06, YF, 0.6), P(X - 0.06, YF, 0.6)], F('#56687f')); });
      g.poly([P(18.2, YF + 0.25, 0), P(18.45, YF + 0.25, 0), P(18.45, 1.8, 0.25), P(18.2, 1.8, 0.25)], { cut: 'concrete', stroke: INK, lw: 'fine' });
    });

    /* ======================= glass walls (to the west room and to office B) =======================
       cut into depth segments, so people on either side sit in front of the panes behind them */
    function glassWall(X, edges, door, H) {
      H = H || 2.5;
      for (var k = 0; k < edges.length - 1; k++) (function (Ya, Yb, first, last) {
        S.mid({ name: 'glass wall ' + X + ' ' + Ya, z: Yb * 100 - 3 }, function (g) {
          g.poly([P(X, Yb, 0), P(X, Ya, 0), P(X, Ya, H), P(X, Yb, H)], { fill: XS.col.alpha('#cfe6ec', 0.22), stroke: 'none' });
          g.poly([P(X, Yb, 1.05), P(X, Ya, 1.05), P(X, Ya, 1.35), P(X, Yb, 1.35)], { fill: XS.col.alpha('#f4f1e8', 0.55), stroke: 'none' });
          var e = { stroke: INK, lw: 'fine' }, a0 = P(X, Ya, 0), a1 = P(X, Yb, 0), b0 = P(X, Ya, H), b1 = P(X, Yb, H);
          g.line(a0[0], a0[1], a1[0], a1[1], e); g.line(b0[0], b0[1], b1[0], b1[1], e);
          var m0 = P(X, Ya, 0), m1 = P(X, Ya, H); g.line(m0[0], m0[1], m1[0], m1[1], { stroke: '#56687f', lw: first ? 'fine' : 'hair' });
          if (last) { var n0 = P(X, Yb, 0), n1 = P(X, Yb, H); g.line(n0[0], n0[1], n1[0], n1[1], { stroke: '#56687f', lw: 'fine' }); if (door) door(g); }
        });
      })(edges[k], edges[k + 1], k === 0, k === edges.length - 2);
    }
    glassWall(15.0, [2.6, 3.4, 4.2, 5.0, 5.8, 6.6, 7.25], function (g) { g.poly([P(15, 7.3, 0), P(15.8, 7.55, 0), P(15.8, 7.55, 2.1), P(15, 7.3, 2.1)], { fill: XS.col.alpha('#cfe6ec', 0.35), stroke: INK, lw: 'fine' }); });
    glassWall(-0.4, [3.0, 3.55, 4.1], function (g) { g.poly([P(-0.4, 4.1, 0), P(0.13, 4.63, 0), P(0.13, 4.63, 2.1), P(-0.4, 4.1, 2.1)], { fill: XS.col.alpha('#cfe6ec', 0.35), stroke: INK, lw: 'fine' }); });

    /* ======================= the pillar ======================= */
    function pillar(name, X0, Y0, side) {
      S.mid({ name: name, z: (Y0 + side) * 100 + 1 }, function (g) {
        box(g, X0, X0 + side, Y0, Y0 + side, 0, WALL_H, '#d6cdb6', '#e9dfc8', '#d6cdb6', 'obj');
        g.poly([P(X0, Y0 + side, WALL_H), P(X0 + side, Y0 + side, WALL_H), P(X0 + side, Y0, WALL_H), P(X0, Y0, WALL_H)], { cut: 'stone', stroke: INK, lw: 'fine' });
      });
    }
    pillar('pillar', 8.55, 0.45, 0.8);           /* between the two benches, square */
    pillar('west corner pillar', -0.4, 2.2, 0.8); /* where the curve meets the west room */
    pillar('east corner pillar', 14.6, 1.8, 0.8); /* where the curve meets office B */
    }
    /* ======================= desks and the things on them ======================= */
    var LAM = '#efe8d6', LAMS = '#d3c8ad', EDGE = '#b9ad90';
    /* a slab whose outline is inked only where it is really an edge (so a table cut into depth slices shows no seams) */
    function slab(g, X0, X1, Y0, Y1, z0, z1, top, front, side, o) {
      o = o || {}; var e = { stroke: INK, lw: 'fine' };
      g.poly([P(X1, Y1, z0), P(X1, Y0, z0), P(X1, Y0, z1), P(X1, Y1, z1)], { fill: side, stroke: 'none' });
      var a = P(X1, Y1, z0), b = P(X1, Y0, z0); g.line(a[0], a[1], b[0], b[1], e);
      if (o.front !== false) g.poly([P(X0, Y1, z0), P(X1, Y1, z0), P(X1, Y1, z1), P(X0, Y1, z1)], { fill: front, stroke: INK, lw: 'fine' });
      var Yo = o.back === false ? Y0 - 0.03 : Y0; g.poly([P(X0, Y1, z1), P(X1, Y1, z1), P(X1, Yo, z1), P(X0, Yo, z1)], { fill: top, stroke: 'none' });
      var t0 = P(X0, Y0, z1), t1 = P(X0, Y1, z1), t2 = P(X1, Y0, z1), t3 = P(X1, Y1, z1);
      g.line(t0[0], t0[1], t1[0], t1[1], e); g.line(t2[0], t2[1], t3[0], t3[1], e); var u = P(X1, Y0, z0); g.line(u[0], u[1], t2[0], t2[1], e);
      if (o.back !== false) g.line(t0[0], t0[1], t2[0], t2[1], e);
      if (o.front !== false) g.line(t1[0], t1[1], t3[0], t3[1], e);
    }
    OFFICE.slab = slab;
    function leg(g, X, Y, h) { box(g, X - 0.03, X + 0.03, Y - 0.03, Y + 0.03, 0, h || 0.7, '#9aa3ad', '#8d939c', '#6f7684', 'hair'); }
    /* an upright cylinder standing on (X, Y) at height z: mugs, cups, pots, cookies */
    function cyl(g, X, Y, z, r, h, col, o) {
      o = o || {}; var c = P(X, Y, z), cx = c[0], cy = c[1], ry = r * K * 1.1;
      g.path(function (k) { k.moveTo(cx - r, cy + h); k.lineTo(cx - r, cy); k.ellipse(cx, cy, r, ry, 0, Math.PI, Math.PI * 2, false); k.lineTo(cx + r, cy + h); k.ellipse(cx, cy + h, r, ry, 0, 0, Math.PI, true); k.closePath(); }, { fill: col, stroke: INK, lw: 'hair' });
      g.path(function (k) { k.moveTo(cx + r * 0.35, cy + h * 0.15); k.lineTo(cx + r * 0.35, cy + h * 0.85); }, { stroke: XS.col.alpha('#2e2026', 0.18), lwWorld: r * 0.5 });
      g.ellipse(cx, cy + h, r, ry, { fill: o.top || XS.col.shade(col, 0.25), stroke: INK, lw: 'hair' });
      if (o.fill) g.ellipse(cx, cy + h, r * 0.78, ry * 0.7, { fill: o.fill, stroke: 'none' });
      if (o.handle) g.path(function (k) { k.moveTo(cx + r, cy + h * 0.8); k.bezierCurveTo(cx + r * 1.9, cy + h * 0.85, cx + r * 1.9, cy + h * 0.2, cx + r, cy + h * 0.28); }, { stroke: col, lwWorld: r * 0.32, minLw: 0.8 });
    }
    OFFICE.cyl = cyl;
    function mug(g, X, Y, col) { cyl(g, X, Y, 0.745, 0.042, 0.095, col, { fill: '#5a3a2e', handle: true }); }
    function cup(g, X, Y) { cyl(g, X, Y, 0.745, 0.04, 0.11, '#f4f1e8', { top: '#e9e4d6', fill: '#7b5236' }); var a = P(X, Y, 0.775); g.rect(a[0] - 0.042, a[1], 0.084, 0.03, { fill: '#8a5a36', stroke: 'none' }); }
    function pot(g, X, Y, z, big) { var r = big ? 0.22 : 0.085; cyl(g, X, Y, z, r, big ? 0.45 : 0.15, '#c86f48', { top: '#5a4630' }); var c = P(X, Y, z + (big ? 0.42 : 0.14)); if (big) { Kt.shrub(g, c[0] - 0.45, c[1], 0.9, { color: 'foliageDark' }); Kt.shrub(g, c[0] - 0.3, c[1] + 0.45, 0.6, { color: 'foliage' }); } else Kt.shrub(g, c[0] - 0.16, c[1] - 0.02, 0.32, { color: 'foliage' }); }
    function keyboard(g, X, Y) {
      slab(g, X - 0.21, X + 0.21, Y - 0.07, Y + 0.07, 0.745, 0.762, '#e3e6e8', '#c5cad0', '#aab3bd');
      for (var r = 0; r < 3; r++) { var Yr = Y - 0.045 + r * 0.045, a = P(X - 0.18, Yr, 0.763), b = P(X + 0.18, Yr, 0.763); g.line(a[0], a[1], b[0], b[1], { stroke: XS.col.alpha('#56687f', 0.55), lw: 'hair', dash: [1.5, 1.5] }); }
      var m = P(X + 0.32, Y, 0.745); g.ellipse(m[0], m[1] + 0.012, 0.03, 0.018, { fill: '#8d939c', stroke: INK, lw: 'hair' }); g.ellipse(m[0] - 0.006, m[1] + 0.017, 0.014, 0.007, { fill: '#c5cad0', stroke: 'none' });
    }
    function monitor(g, X, Y, face, n) {
      /* face +1: screen faces south (we see it); -1: we see its casing */
      var w = 0.56, z0 = 0.86, z1 = 1.22, d = 0.035;
      slab(g, X - 0.12, X + 0.12, Y - 0.09, Y + 0.05, 0.745, 0.755, '#6f7684', '#5d646b', '#4a505c');
      box(g, X - 0.025, X + 0.025, Y - 0.02, Y + 0.01, 0.755, z0 + 0.05, '#5d646b', '#4a505c', '#3b414d', 'hair');
      if (face > 0) {
        if (n > 0.02) { var gc = P(X, Y, (z0 + z1) / 2); g.circle(gc[0], gc[1], 0.46, { fill: XS.col.alpha('#aef0dc', 0.13 * n), stroke: 'none' }); g.circle(gc[0], gc[1], 0.3, { fill: XS.col.alpha('#d8fff2', 0.14 * n), stroke: 'none' }); }
        slab(g, X - w / 2, X + w / 2, Y - d, Y, z0, z1, '#3b414d', '#262b3a', '#2c3140');
        var s = [P(X - w / 2 + 0.025, Y, z0 + 0.03), P(X + w / 2 - 0.025, Y, z0 + 0.03), P(X + w / 2 - 0.025, Y, z1 - 0.025), P(X - w / 2 + 0.025, Y, z1 - 0.025)];
        g.flat(function () { g.poly(s, { fill: mix('#dcebee', '#9fe8d0', n * 0.6), stroke: 'none' }); });
        var hdr = [P(X - w / 2 + 0.025, Y, z1 - 0.07), P(X + w / 2 - 0.025, Y, z1 - 0.07), P(X + w / 2 - 0.025, Y, z1 - 0.025), P(X - w / 2 + 0.025, Y, z1 - 0.025)];
        g.flat(function () { g.poly(hdr, { fill: '#56687f', stroke: 'none' }); });
        for (var i = 0; i < 3; i++) { var l0 = P(X - w / 2 + 0.06, Y, z1 - 0.12 - i * 0.06), l1 = P(X - w / 2 + 0.06 + (0.1 + XS.hash(i, X * 10 | 0) * 0.14), Y, z1 - 0.12 - i * 0.06); g.line(l0[0], l0[1], l1[0], l1[1], { stroke: '#7d8590', lw: 'hair' }); }
        /* a tiny bar chart: it is the data team */
        for (var j = 0; j < 4; j++) { var hh = 0.03 + XS.hash(j, Y * 10 + X | 0) * 0.09, bx = X + 0.04 + j * 0.05; (function (bx, hh, j) { g.flat(function () { g.poly([P(bx, Y, z0 + 0.06), P(bx + 0.032, Y, z0 + 0.06), P(bx + 0.032, Y, z0 + 0.06 + hh), P(bx, Y, z0 + 0.06 + hh)], { fill: j % 2 ? '#a4492f' : '#3f76b8', stroke: 'none' }); }); })(bx, hh, j); }
      } else {
        slab(g, X - w / 2, X + w / 2, Y, Y + d, z0, z1, '#b1b9c0', '#a3abb3', '#8d939c');
        box(g, X - 0.1, X + 0.1, Y + d, Y + d + 0.04, z0 + 0.1, z0 + 0.24, '#a3abb3', '#9aa3ad', '#7d8590', 'hair');
      }
    }
    /* a laptop; the user sits on side `user` (-1 west, +1 east). It is turned 40 degrees towards the viewer so the screen reads
       (a plan-true laptop on a side table is only a sliver in this view). Drawn base, keys, then lid standing on the far edge. */
    function laptop(g, X, Y, user, n) {
      var a = 0.7, dx = user * Math.cos(a), dy = Math.sin(a), tx = -dy, ty = dx;            /* d: towards the user; t: along the hinge */
      function Q(u, v, z) { return P(X + dx * u + tx * v, Y + dy * u + ty * v, z); }        /* u along d, v along the hinge */
      var z0 = 0.745, z1 = 0.762, D = 0.15, W = 0.2, H = 0.24, back = -0.07;
      g.poly([Q(-D, -W, z0), Q(D, -W, z0), Q(D, W, z0), Q(-D, W, z0)], { fill: '#8d939c', stroke: INK, lw: 'hair' });
      g.poly([Q(-D, -W, z1), Q(D, -W, z1), Q(D, W, z1), Q(-D, W, z1)], { fill: '#d3d8dc', stroke: INK, lw: 'hair' });
      g.poly([Q(-D + 0.02, -W + 0.03, z1), Q(0.0, -W + 0.03, z1), Q(0.0, W - 0.03, z1), Q(-D + 0.02, W - 0.03, z1)], { fill: '#6f7684', stroke: 'none' });
      g.poly([Q(0.05, -0.06, z1), Q(0.11, -0.06, z1), Q(0.11, 0.06, z1), Q(0.05, 0.06, z1)], { fill: '#bfc5ca', stroke: 'none' });
      var lid = [Q(-D, -W, z1), Q(-D, W, z1), Q(-D + back, W, z1 + H), Q(-D + back, -W, z1 + H)];
      if (n > 0.02) { var gc = Q(-D + back * 0.5, 0, z1 + H / 2); g.circle(gc[0], gc[1], 0.34, { fill: XS.col.alpha('#aef0dc', 0.12 * n), stroke: 'none' }); g.circle(gc[0], gc[1], 0.2, { fill: XS.col.alpha('#d8fff2', 0.14 * n), stroke: 'none' }); }
      g.poly(lid, { fill: '#2c3140', stroke: INK, lw: 'fine' });
      var sc = [Q(-D + back * 0.1, -W + 0.025, z1 + 0.025), Q(-D + back * 0.1, W - 0.025, z1 + 0.025), Q(-D + back * 0.92, W - 0.025, z1 + H - 0.025), Q(-D + back * 0.92, -W + 0.025, z1 + H - 0.025)];
      g.flat(function () { g.poly(sc, { fill: mix('#dcebee', '#9fe8d0', n * 0.6), stroke: 'none' }); });
      var l0 = Q(-D + back * 0.75, -W + 0.06, z1 + H * 0.75), l1 = Q(-D + back * 0.75, W * 0.3, z1 + H * 0.75); g.line(l0[0], l0[1], l1[0], l1[1], { stroke: '#56687f', lw: 'hair' });
      for (var j = 0; j < 3; j++) (function (j) { var hh = 0.04 + XS.hash(j, (X * 10 + Y) | 0) * 0.07, v = -0.1 + j * 0.06; g.flat(function () { g.poly([Q(-D + back * 0.2, v, z1 + 0.04), Q(-D + back * 0.2, v + 0.035, z1 + 0.04), Q(-D + back * (0.2 + hh * 3), v + 0.035, z1 + 0.04 + hh), Q(-D + back * (0.2 + hh * 3), v, z1 + 0.04 + hh)], { fill: j % 2 ? '#a4492f' : '#3f76b8', stroke: 'none' }); }); })(j);
    }
    function cookies(g, X, Y) {
      var c = P(X, Y, 0.745); g.ellipse(c[0], c[1] + 0.004, 0.24, 0.24 * K * 1.1, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); g.ellipse(c[0], c[1] + 0.008, 0.17, 0.17 * K * 1.1, { fill: '#ebe5d6', stroke: 'none' });
      [[-0.07, -0.03, 0], [0.06, -0.04, 0], [0.0, 0.05, 0], [-0.01, -0.01, 0.017]].forEach(function (q, i) {
        cyl(g, X + q[0], Y + q[1], 0.75 + q[2], 0.065, 0.016, '#a8743f', { top: '#c08a4e' });
        var t = P(X + q[0], Y + q[1], 0.766 + q[2]); [[-0.025, 0.004], [0.02, 0.01], [0.005, -0.008]].forEach(function (d) { g.circle(t[0] + d[0], t[1] + d[1], 0.008, { fill: '#3a2420', stroke: 'none' }); });
      });
    }
    function sticky(g, X, Y, col) { slab(g, X, X + 0.1, Y, Y + 0.08, 0.745, 0.748, col, XS.col.shade(col, -0.15), XS.col.shade(col, -0.25)); }

    function bench(name, X0, X1, Y0, Y1, seatsX) {
      var Ym = (Y0 + Y1) / 2;
      S.mid({ name: name, z: Y1 * 100 }, function (g) {
        var nn = st.night || 0;
        [[X0 + 0.1, Y1 - 0.1], [X1 - 0.1, Y1 - 0.1], [X0 + 0.1, Y0 + 0.1], [X1 - 0.1, Y0 + 0.1], [X0 + 0.1, Ym], [X1 - 0.1, Ym]].forEach(function (L) { leg(g, L[0], L[1]); });
        slab(g, X0, X1, Y0, Y1, 0.70, 0.745, LAM, LAMS, EDGE);
        /* strictly back to front: far keyboards and mugs, the plant, far casings, the frosted spine, near screens, near keyboards */
        seatsX.forEach(function (X, i) { if (XS.hash(i * 7, X * 10 | 0) < 0.7) mug(g, X - 0.4, Y0 + 0.2, ['#f4f1e8', '#a4492f', '#3f76b8', '#ecc53a'][i % 4]); keyboard(g, X, Y0 + 0.24); });
        pot(g, X1 - 0.28, Y0 + 0.32, 0.745);
        seatsX.forEach(function (X) { monitor(g, X, Ym - 0.1, -1, nn); });
        slab(g, X0 + 0.1, X1 - 0.1, Ym - 0.012, Ym + 0.012, 0.745, 1.05, '#d5dfe0', XS.col.alpha('#c9d6d8', 0.75), '#b9c7c9');
        seatsX.forEach(function (X) { monitor(g, X, Ym + 0.12, 1, nn); });
        seatsX.forEach(function (X) { keyboard(g, X, Y1 - 0.24); });
        if (name === 'bench B') alexDesk(g);
      });
    }
    /* Alex's desk, seat 12: the captain's round shield propped against the screen divider, and his hammer standing on its head */
    function alexDesk(g) {
      var c = P(13.56, 2.99, 0.745 + 0.15), r = 0.15;
      g.ellipse(c[0] + 0.012, c[1] - 0.006, r, r, { fill: '#6e2a24', stroke: INK, lw: 'hair' });
      [[1, '#b8322a'], [0.78, '#efe8da'], [0.56, '#b8322a'], [0.36, '#2f4f8f']].forEach(function (q) { g.circle(c[0], c[1], r * q[0], { fill: q[1], stroke: q[0] === 1 ? INK : 'none', lw: 'hair' }); });
      g.path(function (k) { for (var i = 0; i < 10; i++) { var a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.14 : r * 0.33; k[i ? 'lineTo' : 'moveTo'](c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)); } k.closePath(); }, { fill: '#f4f1e8', stroke: 'none' });
      g.circle(c[0] - r * 0.35, c[1] + r * 0.4, r * 0.12, { fill: XS.col.alpha('#ffffff', 0.25), stroke: 'none' });
      box(g, 12.68, 12.92, 3.24, 3.38, 0.745, 0.87, '#8d939c', '#6f7684', '#5d646b', 'hair');
      cyl(g, 12.8, 3.31, 0.87, 0.02, 0.2, '#7b5236', { top: '#5a3a2e' });
      var w0 = P(12.8, 3.31, 0.95), w1 = P(12.8, 3.31, 1.03);
      for (var i = 0; i < 4; i++) { var y = w0[1] + (w1[1] - w0[1]) * i / 3; g.line(w0[0] - 0.022, y, w0[0] + 0.022, y + 0.012, { stroke: XS.col.alpha('#3a2420', 0.7), lw: 'hair' }); }
      var lp = P(12.8, 3.31, 1.07); g.path(function (k) { k.moveTo(lp[0], lp[1]); k.bezierCurveTo(lp[0] + 0.05, lp[1] + 0.06, lp[0] + 0.07, lp[1] - 0.02, lp[0] + 0.02, lp[1] - 0.04); }, { stroke: '#5a3a2e', lwWorld: 0.008, minLw: 0.6 });
    }
    if (HK) {
    bench('bench A', 3.2, 8.3, 1.9, 3.6, [3.8, 5.5, 7.2]);
    bench('bench B', 9.8, 13.7, 1.9, 3.6, [10.3, 11.7, 13.2]);

    /* desk C: one row of seats facing south, the snack counter in front of it */
    S.mid({ name: 'desk C', z: 660 }, function (g) {
      var nn = st.night || 0, X0 = 10.2, X1 = 14.0, Y0 = 5.7, Y1 = 6.5;
      [[X0 + 0.1, Y1 - 0.1], [X1 - 0.1, Y1 - 0.1], [X0 + 0.1, Y0 + 0.1], [X1 - 0.1, Y0 + 0.1]].forEach(function (L) { leg(g, L[0], L[1]); });
      slab(g, X0, X1, Y0, Y1, 0.70, 0.745, LAM, LAMS, EDGE);
      [10.7, 12.0, 13.4].forEach(function (X, i) { keyboard(g, X, Y0 + 0.2); if (i !== 1) mug(g, X + 0.45, Y0 + 0.3, ['#3f76b8', '#f4f1e8', '#a4492f'][i]); });
      [10.7, 12.0, 13.4].forEach(function (X) { monitor(g, X, Y1 - 0.2, -1, nn); });
    });
    S.mid({ name: 'snack corner', z: 735 }, function (g) {
      var X0 = 10.0, X1 = 14.1, Y0 = 6.75, Y1 = 7.35;
      box(g, X0, X1, Y0, Y1, 0, 0.92, '#e9dfc8', '#c99a5e', '#a87943', 'obj');
      for (var X = X0 + 0.5; X < X1; X += 0.68) { var a = P(X, Y1, 0.1), b = P(X, Y1, 0.82); g.line(a[0], a[1], b[0], b[1], { stroke: XS.col.alpha('#3a2a20', 0.6), lw: 'hair' }); var kn = P(X - 0.08, Y1, 0.7); g.circle(kn[0], kn[1], 0.018, { fill: '#6f7684', stroke: 'none' }); var kn2 = P(X + 0.08, Y1, 0.7); g.circle(kn2[0], kn2[1], 0.018, { fill: '#6f7684', stroke: 'none' }); }
      var jars = [[10.4, '#e2792b', 0.24], [10.75, '#ecc53a', 0.2], [11.1, '#a4492f', 0.26], [11.9, '#f4f1e8', 0.3], [12.4, '#7fc3d2', 0.2], [12.8, '#dc8ea0', 0.22], [13.3, '#c99a5e', 0.18]];
      jars.forEach(function (j) { cyl(g, j[0], 7.05, 0.92, 0.11, j[2], XS.col.mix(j[1], '#f4f1e8', 0.15), { top: '#3a2a20' }); var lb = P(j[0], 7.05, 0.92 + j[2] * 0.4); g.rect(lb[0] - 0.07, lb[1], 0.14, j[2] * 0.25, { fill: '#f4f1e8', stroke: 'none', alpha: 0.85 }); });
      var bw = P(13.72, 7.05, 0.92); g.ellipse(bw[0], bw[1] + 0.03, 0.26, 0.26 * K, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); [[-0.1, '#e2792b'], [0.01, '#c8402f'], [0.11, '#ecc53a'], [-0.04, '#8fb07a']].forEach(function (f, i) { g.circle(bw[0] + f[0], bw[1] + 0.08 + (i === 3 ? 0.06 : 0), 0.06, F(f[1], 'hair')); });
    });

    S.mid({ name: 'daphne bag', z: 361 }, function (g) {
      var b = P(9.98, 3.3, 0.745);
      slab(g, 9.9, 10.08, 3.2, 3.4, 0.745, 0.96, '#c0384a', '#a8243a', '#8a1f2f');
      g.arc(b[0] + 0.03, b[1] + 0.21, 0.09, 0, Math.PI, { stroke: '#3a2a20', lwWorld: 0.015 });
      [[0.0, '#ecc53a'], [0.11, '#7fc3d2']].forEach(function (d) { var x = b[0] + 0.14 + d[0], y = b[1] + 0.03; g.line(b[0] + 0.1, b[1] + 0.17, x, y + 0.1, { stroke: '#3a2a20', lw: 'hair' }); g.ellipse(x, y + 0.03, 0.04, 0.045, F(d[1], 'hair')); g.circle(x, y + 0.1, 0.035, F(d[1], 'hair')); var e = P(0, 0); g.circle(x - 0.012, y + 0.105, 0.006, { fill: '#3a2a20', stroke: 'none' }); g.circle(x + 0.012, y + 0.105, 0.006, { fill: '#3a2a20', stroke: 'none' }); });
    });

    }
    /* tables that people sit beside are cut into depth slices at each seat, so a person is always drawn over the part of the table behind them */
    function slicedTable(name, X0, X1, Y0, Y1, cuts, things) {
      var ys = [Y0].concat(cuts, [Y1]);
      for (var i = 0; i < ys.length - 1; i++) (function (Ya, Yb, first, last) {
        S.mid({ name: name + ' ' + Ya, z: Yb * 100 - 1 }, function (g) {
          var nn = st.night || 0;
          [[X0 + 0.1, Y0 + 0.1], [X1 - 0.1, Y0 + 0.1], [X0 + 0.1, Y1 - 0.1], [X1 - 0.1, Y1 - 0.1]].forEach(function (L) { if (L[1] > Ya && L[1] <= Yb) leg(g, L[0], L[1]); });
          slab(g, X0, X1, Ya, Yb, 0.70, 0.745, LAM, LAMS, EDGE, { front: last, back: first });
          things.forEach(function (t) { if (t[0] > Ya - (first ? 1 : 0) && t[0] <= Yb) t[1](g, nn); });
        });
      })(ys[i], ys[i + 1], i === 0, i === ys.length - 2);
    }
    if (HK) {
    /* the west room: meeting table A and desk B, built like the long tables (people west and east of them) */
    slicedTable('meeting table A', -8.15, -4.85, 2.9, 4.3, [], [
      [3.1, function (g) { [-7.55, -6.5, -5.45].forEach(function (X) { slab(g, X - 0.17, X + 0.17, 3.0, 3.22, 0.745, 0.755, '#f4f1e8', '#e9e4d6', '#d6d0c0'); }); }],
      [3.5, function (g) { cyl(g, -7.0, 3.45, 0.745, 0.035, 0.2, '#bfe0e4', { top: '#7fc3d2' }); cyl(g, -5.95, 3.5, 0.745, 0.035, 0.2, '#bfe0e4', { top: '#7fc3d2' }); }],
      [3.65, function (g) { var ph = P(-6.5, 3.6, 0.75); g.path(function (c) { c.moveTo(ph[0] - 0.15, ph[1]); c.lineTo(ph[0] + 0.15, ph[1]); c.lineTo(ph[0], ph[1] + 0.06); c.closePath(); }, F('#2c3140', 'hair')); pot(g, -5.1, 3.4, 0.745); }],
      [4.05, function (g, n) { laptop(g, -7.9, 3.9, -1, n); laptop(g, -6.15, 3.9, 1, n); laptop(g, -5.1, 3.9, 1, n); mug(g, -7.0, 3.95, '#ecc53a'); }]
    ]);
    slicedTable('desk B', -3.35, -1.85, 2.45, 4.8, [3.05, 4.25], [
      [3.33, function (g, n) { laptop(g, -3.1, 3.05, -1, n); laptop(g, -2.1, 3.05, 1, n); }],
      [3.75, function (g) { pot(g, -2.6, 3.65, 0.745); }],
      [3.98, function (g) { mug(g, -3.15, 3.9, '#3f76b8'); cup(g, -2.0, 3.85); }],
      [4.53, function (g, n) { laptop(g, -3.1, 4.25, -1, n); laptop(g, -2.1, 4.25, 1, n); }],
      [4.7, function (g) { sticky(g, -3.23, 4.5, '#ecc53a'); sticky(g, -3.09, 4.58, '#dc8ea0'); }]
    ]);
    S.mid({ name: 'west room plant', z: 246 }, function (g) { pot(g, XW + 0.3, 2.45, 0, true); });

    /* the long table, seats 16 to 19 */
    slicedTable('long table', 7.3, 8.8, 4.95, 7.8, [5.7, 7.2], [
      [5.98, function (g, n) { laptop(g, 7.55, 5.7, -1, n); laptop(g, 8.55, 5.7, 1, n); }],
      [6.55, function (g) { cookies(g, 7.95, 6.3); }],
      [6.95, function (g) { cup(g, 8.62, 6.9); }],
      [7.48, function (g, n) { laptop(g, 7.55, 7.2, -1, n); laptop(g, 8.55, 7.2, 1, n); }],
      [7.6, function (g) { sticky(g, 7.42, 7.48, '#ecc53a'); sticky(g, 7.56, 7.56, '#dc8ea0'); sticky(g, 7.4, 7.62, '#7fc3d2'); }]
    ]);
    /* the second long table, seats 53 to 56 */
    slicedTable('second long table', 2.7, 4.2, 4.95, 7.8, [5.7, 7.2], [
      [5.98, function (g, n) { laptop(g, 2.95, 5.7, -1, n); laptop(g, 3.95, 5.7, 1, n); }],
      [6.5, function (g) { pot(g, 3.45, 6.4, 0.745); }],
      [6.95, function (g) { mug(g, 2.9, 6.85, '#ecc53a'); }],
      [7.48, function (g, n) { laptop(g, 2.95, 7.2, -1, n); laptop(g, 3.95, 7.2, 1, n); }],
      [7.62, function (g) { slab(g, 3.6, 4.0, 7.45, 7.62, 0.745, 0.76, '#f4f1e8', '#e9e4d6', '#d6d0c0'); }]
    ]);
    /* office B table */
    slicedTable('office B table', 16.5, 17.3, 2.6, 5.25, [3.0, 3.9, 4.8], [
      [2.85, function (g) { pot(g, 17.05, 2.85, 0.745); }],
      [3.28, function (g, n) { laptop(g, 16.75, 3.0, -1, n); }],
      [3.6, function (g) { mug(g, 16.62, 3.55, '#3f76b8'); }],
      [4.18, function (g, n) { laptop(g, 16.75, 3.9, -1, n); }],
      [5.08, function (g, n) { laptop(g, 16.75, 4.8, -1, n); }],
      [5.1, function (g) { cup(g, 16.62, 5.1); }]
    ]);
    /* a tall plant and a printer in office B, a whiteboard by the pillar */
    S.mid({ name: 'office B plant', z: 760 }, function (g) { pot(g, 17.7, 7.6, 0, true); });
    S.mid({ name: 'printer', z: 160 }, function (g) { box(g, 13.9, 14.6, 1.0, 1.6, 0, 0.95, '#e9e4d6', '#c5cad0', '#a9b1b9', 'fine'); var s = P(14.0, 1.6, 0.8); g.rect(s[0], s[1], 0.25, 0.06, { fill: '#6df09a', stroke: 'none' }); });

    /* ======================= the pantry ======================= */
    S.mid({ name: 'pantry north wall', z: 500 }, function (g) {
      g.poly([P(XW, 5.0, 0), P(0, 5.0, 0), P(0, 5.0, 0.9), P(XW, 5.0, 0.9)], { fill: '#e9dfc8', stroke: INK, lw: 'obj' });
      g.poly([P(XW, 4.85, 0.9), P(0, 4.85, 0.9), P(0, 5.0, 0.9), P(XW, 5.0, 0.9)], { cut: 'concrete', stroke: INK, lw: 'fine' });
    });
    /* low walls of the pantry, cut at the top and sliced along their length so people on either side stay in depth order */
    function lowWall(name, X, Y0, Y1, H, step, zFixed) {
      for (var Ya = Y0; Ya < Y1 - 1e-6; Ya += step) (function (Ya, Yb, last) {
        S.mid({ name: name + ' ' + Ya.toFixed(2), z: zFixed || (Yb * 100 - 3) }, function (g) {
          g.poly([P(X, Yb, 0), P(X, Ya, 0), P(X, Ya, H), P(X, Yb, H)], { fill: '#e9dfc8', stroke: 'none' });
          var a0 = P(X, Ya, 0), a1 = P(X, Yb, 0), b0 = P(X, Ya, H), b1 = P(X, Yb, H), e = { stroke: INK, lw: 'fine' };
          g.line(a0[0], a0[1], a1[0], a1[1], e); g.line(b0[0], b0[1], b1[0], b1[1], e);
          g.poly([P(X - 0.12, Yb, H), P(X - 0.12, Ya, H), P(X, Ya, H), P(X, Yb, H)], { cut: 'concrete', stroke: 'none' });
          var c0 = P(X - 0.12, Ya, H), c1 = P(X - 0.12, Yb, H); g.line(c0[0], c0[1], c1[0], c1[1], e); if (last) g.line(c1[0], c1[1], b1[0], b1[1], e);
          if (last) { g.poly([P(X - 0.12, Yb, 0), P(X, Yb, 0), P(X, Yb, H), P(X - 0.12, Yb, H)], { fill: '#d9ceb4', stroke: INK, lw: 'fine' }); g.line(b1[0], b1[1], b1[0], b1[1] - H, e); }
        });
      })(Ya, Math.min(Y1, Ya + step), Ya + step >= Y1 - 1e-6);
    }
    /* the drinks counter along the west wall: the coffee machine at the far end, then a deep sink with two water-filling taps.
       The tall machine stands behind (north of) the sink, so nothing hides the tub. */
    S.mid({ name: 'drinks counter', z: 540 }, function (g) {
      box(g, -8.35, -7.3, 5.1, 7.95, 0, 0.92, '#e6e3d3', '#7fa5a0', '#6a8d88', 'fine');
      for (var Y = 5.5; Y < 7.95; Y += 0.6) { var a = P(-7.3, Y, 0.08), b = P(-7.3, Y, 0.84); g.line(a[0], a[1], b[0], b[1], { stroke: XS.col.alpha('#3a2a20', 0.5), lw: 'hair' }); }
      /* the coffee machine, with a drip tray and a cup under the spout, then a stack of cups and a jar of stirrers */
      box(g, -8.2, -7.65, 5.25, 5.75, 0.92, 1.5, '#3b414d', '#2c3140', '#22262f', 'fine');
      var scr = P(-7.65, 5.42, 1.3); g.rect(scr[0], scr[1], 0.05, 0.1, { fill: '#6df09a', stroke: 'none' });
      var sp = P(-7.65, 5.56, 1.16); g.rect(sp[0], sp[1], 0.1, 0.07, F('#8d939c', 'hair'));
      slab(g, -7.65, -7.45, 5.4, 5.7, 0.92, 0.95, '#8d939c', '#6f7684', '#5d646b');
      cyl(g, -7.55, 5.55, 0.95, 0.04, 0.09, '#f4f1e8', { top: '#e9e4d6', fill: '#5a3a2e' });
      [0, 1, 2].forEach(function (k) { cyl(g, -8.0, 6.0, 0.92 + k * 0.06, 0.05, 0.06, '#f4f1e8', { top: '#e9e4d6' }); });
      cyl(g, -7.65, 6.05, 0.92, 0.05, 0.12, '#c99a5e', { top: '#a87943' });
      /* the sink: a steel rim, a deep tub (we see its far wall and its wall-side wall), a drain */
      var X0 = -8.12, X1 = -7.5, Y0 = 6.45, Y1 = 7.4, zt = 0.925, zb = 0.77, dY = (zt - zb) / K, dX = dY * SH;
      g.poly([P(X0 - 0.07, Y0 - 0.07, zt), P(X1 + 0.07, Y0 - 0.07, zt), P(X1 + 0.07, Y1 + 0.07, zt), P(X0 - 0.07, Y1 + 0.07, zt)], { fill: '#d5dbe0', stroke: INK, lw: 'fine' });
      g.poly([P(X0, Y0, zt), P(X1, Y0, zt), P(X1, Y1, zt), P(X0, Y1, zt)], { fill: '#8f9aa5', stroke: INK, lw: 'hair' });
      g.poly([P(X0, Y0, zt), P(X1, Y0, zt), P(X1 - dX, Y0 + dY, zt), P(X0 + dX, Y0 + dY, zt)], { fill: '#b9c2cb', stroke: 'none' });
      g.poly([P(X0, Y0, zt), P(X0 + dX, Y0 + dY, zt), P(X0 + dX, Y1, zt), P(X0, Y1, zt)], { fill: '#a5afb9', stroke: 'none' });
      var e0 = P(X0 + dX, Y0 + dY, zt), e1 = P(X1 - dX, Y0 + dY, zt), e2 = P(X0 + dX, Y1, zt), e3 = P(X0, Y0, zt);
      g.line(e0[0], e0[1], e1[0], e1[1], { stroke: XS.col.alpha('#3a2a20', 0.45), lw: 'hair' }); g.line(e0[0], e0[1], e2[0], e2[1], { stroke: XS.col.alpha('#3a2a20', 0.45), lw: 'hair' }); g.line(e3[0], e3[1], e0[0], e0[1], { stroke: XS.col.alpha('#3a2a20', 0.45), lw: 'hair' });
      var dr = P(-7.72, 7.02, zt); g.ellipse(dr[0], dr[1], 0.045, 0.022, { fill: '#56606b', stroke: INK, lw: 'hair' });
      /* two goose-neck filling taps on the wall side of the rim, a bottle under one of them */
      [6.72, 7.12].forEach(function (Yt, i) {
        var b0 = P(-8.26, Yt, 0.92), t0 = P(-8.26, Yt, 1.3), e = P(-7.96, Yt, 1.24), n = P(-7.96, Yt, 1.17);
        g.ellipse(b0[0], b0[1], 0.05, 0.025, { fill: '#aab3bd', stroke: INK, lw: 'hair' });
        g.path(function (c) { c.moveTo(b0[0], b0[1]); c.lineTo(t0[0], t0[1]); c.bezierCurveTo(t0[0], t0[1] + 0.13, e[0], e[1] + 0.13, e[0], e[1]); c.lineTo(n[0], n[1]); }, { stroke: INK, lwWorld: 0.06 });
        g.path(function (c) { c.moveTo(b0[0], b0[1]); c.lineTo(t0[0], t0[1]); c.bezierCurveTo(t0[0], t0[1] + 0.13, e[0], e[1] + 0.13, e[0], e[1]); c.lineTo(n[0], n[1]); }, { stroke: '#b9c2cb', lwWorld: 0.038 });
        var k = P(-8.26, Yt + 0.12, 0.92); g.rect(k[0] - 0.02, k[1], 0.04, 0.07, F('#3f76b8', 'hair')); g.rect(k[0] - 0.04, k[1] + 0.07, 0.08, 0.02, F('#3f76b8', 'hair'));
        if (i === 0) cyl(g, -7.96, Yt + 0.02, zb + 0.02, 0.04, 0.2, '#bfe0e4', { top: '#7fc3d2' });
      });
      cyl(g, -7.42, 6.3, 0.92, 0.05, 0.22, '#bfe0e4', { top: '#7fc3d2' });
      cyl(g, -7.9, 7.72, 0.92, 0.08, 0.18, '#c8402f', { top: '#3b414d' });
    });
    /* the two chat pods along the north wall: sofas face each other across a small table, a wall on either side */
    function sofa(name, Xa, Xb, backWest, z) {
      var Y0 = 5.12, Y1 = 6.05, C = '#4f7f86', CF = '#41686e', CS = '#355a60';
      S.mid({ name: name + ' seat', z: 505 }, function (g) {
        box(g, Xa, Xb, Y0, Y1, 0, 0.45, '#5f9097', CF, CS, 'fine');
        if (backWest) box(g, Xa, Xa + 0.14, Y0, Y1, 0.45, 0.9, '#5f9097', C, CS, 'fine');
      });
      if (!backWest) S.mid({ name: name + ' back', z: z }, function (g) { box(g, Xb - 0.14, Xb, Y0, Y1, 0.45, 0.9, '#5f9097', C, CS, 'fine'); });
    }
    sofa('pod 1 west sofa', -6.38, -5.88, true); sofa('pod 1 east sofa', -4.2, -3.7, false, 566);
    sofa('pod 2 west sofa', -3.38, -2.88, true); sofa('pod 2 east sofa', -0.62, -0.12, false, 566);
    S.mid({ name: 'pod tables', z: 559 }, function (g) {
      [[-5.45, -4.6], [-2.2, -1.3]].forEach(function (t, i) {
        [[t[0] + 0.08, 5.82], [t[1] - 0.08, 5.82], [t[0] + 0.08, 5.38], [t[1] - 0.08, 5.38]].forEach(function (L) { leg(g, L[0], L[1], 0.5); });
        slab(g, t[0], t[1], 5.3, 5.9, 0.5, 0.55, '#c99a5e', '#a87943', '#8b5e34');
        cyl(g, t[0] + 0.25, 5.55, 0.55, 0.042, 0.095, i ? '#ecc53a' : '#f4f1e8', { fill: '#5a3a2e', handle: true });
        cyl(g, t[1] - 0.3, 5.65, 0.55, 0.04, 0.11, '#f4f1e8', { top: '#e9e4d6', fill: '#7b5236' });
      });
    });
    lowWall('pod divider', -3.4, 5.0, 6.18, 0.9, 2, 504);
    lowWall('pod east wall', 0, 5.0, 6.18, 0.9, 2, 615);
    /* the high table: a solid block for a quick standing coffee */
    S.mid({ name: 'high table', z: 670 }, function (g) {
      /* a solid block, a wooden top on it */
      box(g, -5.3, -4.8, 6.75, 8.4, 0, 1.0, '#e9dfc8', '#e9dfc8', '#d6cbb1', 'fine');
      var k0 = P(-4.8, 8.4, 0.08), k1 = P(-4.8, 6.75, 0.08); g.line(k0[0], k0[1], k1[0], k1[1], { stroke: XS.col.alpha('#3a2a20', 0.45), lw: 'hair' });
      slab(g, -5.33, -4.77, 6.72, 8.43, 1.0, 1.05, '#c99a5e', '#a87943', '#8b5e34');
      cyl(g, -5.1, 7.0, 1.05, 0.04, 0.11, '#f4f1e8', { top: '#e9e4d6', fill: '#7b5236' });
      cyl(g, -4.98, 7.85, 1.05, 0.042, 0.095, '#3f76b8', { fill: '#5a3a2e', handle: true });
      var pl = P(-5.05, 7.45, 1.05); g.ellipse(pl[0], pl[1], 0.15, 0.07, F('#f4f1e8', 'hair'));
    });
    /* the normal table, three chairs a side */
    S.mid({ name: 'pantry table', z: 829 }, function (g) {
      [[-3.1, 6.75], [-1.7, 6.75], [-3.1, 8.2], [-1.7, 8.2]].forEach(function (L) { leg(g, L[0], L[1]); });
      slab(g, -3.2, -1.6, 6.65, 8.3, 0.70, 0.745, '#efe8d6', '#d9cfb8', '#c4b99f');
      cookies(g, -2.4, 7.45); cup(g, -2.9, 7.0); mug(g, -1.85, 7.95, '#a4492f'); pot(g, -2.0, 6.95, 0.745);
    });
    [6.95, 7.5, 8.05].forEach(function (Y, k) {
      var w = P(-3.65, Y), e = P(-1.15, Y);
      S.mid({ name: 'pantry chair w' + k, z: Y * 100 }, function (g) { Kt.chair(g, w[0] - 0.08, w[1], { facing: 1, color: 'timberDark' }); });
      S.mid({ name: 'pantry chair e' + k, z: 831 + k }, function (g) { Kt.chair(g, e[0] + 0.08, e[1], { facing: -1, color: 'timberDark' }); });
    });
    /* small table lamps in the pods, on the high table and on the snack counter; after dark they glow */
    [[-4.75, 5.4, 0.55, 560], [-1.45, 5.4, 0.55, 560], [-5.05, 6.95, 1.05, 671], [11.5, 7.05, 0.92, 736]].forEach(function (L, i) {
      S.mid({ name: 'table lamp ' + i, z: L[3] }, function (g) {
        var n = st.night || 0, X = L[0], Y = L[1], b = P(X, Y, L[2]), sh = P(X, Y, L[2] + 0.2);
        if (n > 0.02) { g.ellipse(b[0], b[1], 0.42, 0.42 * K, { fill: XS.col.alpha('#fff0c4', 0.3 * n), stroke: 'none' }); g.circle(sh[0], sh[1] + 0.07, 0.36, { fill: XS.col.alpha('#ffe7ae', 0.2 * n), stroke: 'none' }); g.circle(sh[0], sh[1] + 0.07, 0.2, { fill: XS.col.alpha('#fff0c4', 0.28 * n), stroke: 'none' }); }
        g.ellipse(b[0], b[1], 0.06, 0.03, { fill: '#3b414d', stroke: INK, lw: 'hair' });
        g.line(b[0], b[1], sh[0], sh[1], { stroke: '#3b414d', lwWorld: 0.02 });
        g.path(function (c) { c.moveTo(sh[0] - 0.06, sh[1] + 0.15); c.lineTo(sh[0] + 0.06, sh[1] + 0.15); c.lineTo(sh[0] + 0.11, sh[1]); c.lineTo(sh[0] - 0.11, sh[1]); c.closePath(); }, { fill: mix('#e8c36a', '#fff3c9', n), stroke: INK, lw: 'hair' });
      });
    });
    /* the wall between the ramp and the long table, cut low */
    /* sliced along its length: it stands in front of people walking down the ramp, behind the people at the long table */
    lowWall('ramp wall', 1.3, 5.0, YF, 0.9, 0.6);

    }
    if (!HK) {
    /* ======================= Guangzhou: a meeting room across the border ======================= */
    (function () {
      var X0 = GZ, X1 = GZ + 9.2, Y0 = 1.8, Y1 = YF;
      S.back({ name: 'gz floor', z: -10 }, function (g) {
        g.poly([P(X0, Y1), P(X0, Y0), P(X1, Y0), P(X1, Y1)], { fill: '#d6d3c3', stroke: INK, lw: 'obj' });
        for (var Y = 2.5; Y < Y1; Y += 0.7) { var a = P(X0, Y), b = P(X1, Y); g.line(a[0], a[1], b[0], b[1], { stroke: XS.col.alpha('#7d6a58', 0.22), lw: 'hair' }); }
        for (var X = X0 + 0.7; X < X1; X += 0.7) { var c = P(X, Y0), d = P(X, Y1); g.line(c[0], c[1], d[0], d[1], { stroke: XS.col.alpha('#7d6a58', 0.18), lw: 'hair' }); }
        /* a rug under the table */
        g.poly([P(GZ + 2.6, 7.3), P(GZ + 6.8, 7.3), P(GZ + 6.8, 2.6), P(GZ + 2.6, 2.6)], { fill: XS.col.alpha('#a4492f', 0.18), stroke: XS.col.alpha('#a4492f', 0.45), lw: 'hair' });
      });
      S.back({ name: 'gz window wall', z: -5 }, function (g) {
        var n = st.night || 0;
        g.poly([P(X0, Y0, 0), P(X1, Y0, 0), P(X1, Y0, WALL_H), P(X0, Y0, WALL_H)], { fill: XS.col.alpha(mix('#cfe6ec', '#2a3456', n), 0.38), stroke: INK, lw: 'obj' });
        for (var X = X0; X <= X1 + 0.01; X += 1.53) { var a = P(X, Y0, 0), b = P(X, Y0, WALL_H); g.line(a[0], a[1], b[0], b[1], { stroke: '#56687f', lwWorld: 0.07 }); }
        var s0 = P(X0, Y0, 0.35), s1 = P(X1, Y0, 0.35); g.line(s0[0], s0[1], s1[0], s1[1], { stroke: '#56687f', lw: 'fine' });
        g.poly([P(X0, Y0, WALL_H), P(X1, Y0, WALL_H), P(X1, Y0, WALL_H + 0.22), P(X0, Y0, WALL_H + 0.22)], { cut: 'concrete', stroke: INK, lw: 'fine' });
        /* the west wall, its inside face, with a whiteboard */
        g.poly([P(X0, Y1, 0), P(X0, Y0, 0), P(X0, Y0, WALL_H), P(X0, Y1, WALL_H)], { fill: '#e9dfc8', stroke: INK, lw: 'obj' });
        g.poly([P(X0 - 0.25, Y1, WALL_H), P(X0 - 0.25, Y0, WALL_H), P(X0, Y0, WALL_H), P(X0, Y1, WALL_H)], { cut: 'concrete', stroke: INK, lw: 'fine' });
        g.poly([P(X0, 2.9, 0.95), P(X0, 5.1, 0.95), P(X0, 5.1, 2.0), P(X0, 2.9, 2.0)], { fill: '#f7f5ee', stroke: INK, lw: 'fine' });
        [[3.2, 1.75, 4.3, 1.75, '#3f76b8'], [3.2, 1.6, 3.9, 1.6, '#3a2a20'], [3.3, 1.3, 3.6, 1.45, '#a4492f'], [3.6, 1.45, 3.9, 1.25, '#a4492f'], [3.9, 1.25, 4.3, 1.55, '#a4492f']].forEach(function (L) { var a = P(X0, L[0], L[1]), b = P(X0, L[2], L[3]); g.line(a[0], a[1], b[0], b[1], { stroke: L[4], lw: 'fine' }); });
      });
      S.front({ name: 'gz south and east cut', z: 900 }, function (g) {
        g.poly([P(X0 - 0.25, Y1 + 0.25, 0), P(X1 + 0.25, Y1 + 0.25, 0), P(X1 + 0.25, Y1, 0.25), P(X0 - 0.25, Y1, 0.25)], { cut: 'concrete', stroke: INK, lw: 'fine' });
        g.poly([P(X1, Y1 + 0.25, 0), P(X1 + 0.25, Y1 + 0.25, 0), P(X1 + 0.25, Y0, 0.25), P(X1, Y0, 0.25)], { cut: 'concrete', stroke: INK, lw: 'fine' });
      });
      /* a screen on a stand at the head of the table, on a call with Hong Kong */
      S.mid({ name: 'gz screen', z: 240 }, function (g) {
        var X = GZ + 4.7, Y = 2.35, n = st.night || 0;
        box(g, X - 0.35, X + 0.35, Y - 0.2, Y + 0.2, 0, 0.06, '#6f7684', '#5d646b', '#4a505c', 'hair');
        box(g, X - 0.04, X + 0.04, Y - 0.03, Y + 0.03, 0.06, 1.0, '#6f7684', '#5d646b', '#4a505c', 'hair');
        slab(g, X - 0.75, X + 0.75, Y - 0.05, Y, 1.0, 1.85, '#3b414d', '#262b3a', '#2c3140');
        var sc = [P(X - 0.7, Y, 1.05), P(X + 0.7, Y, 1.05), P(X + 0.7, Y, 1.8), P(X - 0.7, Y, 1.8)];
        g.flat(function () { g.poly(sc, { fill: mix('#dcebee', '#9fe8d0', n * 0.5), stroke: 'none' }); });
        for (var i = 0; i < 3; i++) { var x0 = X - 0.62 + i * 0.42, tile = [P(x0, Y, 1.12), P(x0 + 0.38, Y, 1.12), P(x0 + 0.38, Y, 1.5), P(x0, Y, 1.5)];
          (function (tile, i, x0) { g.flat(function () { g.poly(tile, { fill: ['#7fa5a0', '#c9a0b5', '#bcd3e6'][i], stroke: 'none' }); }); var hd = P(x0 + 0.19, Y, 1.33); g.circle(hd[0], hd[1], 0.06, { fill: '#f1cca8', stroke: INK, lw: 'hair' }); g.rect(hd[0] - 0.09, hd[1] - 0.17, 0.18, 0.1, { fill: '#3a4660', stroke: 'none' }); })(tile, i, x0); }
        var tx = P(X, Y, 1.66); g.text('Hello from Hong Kong!', tx[0], tx[1], { size: 0.11, font: 'text', fill: '#3a2a20', flat: true });
      });
      slicedTable('gz table', GZ + 4.0, GZ + 5.4, 3.0, 6.9, [3.8, 5.0, 6.2], [
        [4.08, function (g, n) { laptop(g, GZ + 4.25, 3.8, -1, n); laptop(g, GZ + 5.15, 3.8, 1, n); }],
        [4.5, function (g) { cup(g, GZ + 4.3, 4.45); mug(g, GZ + 5.1, 4.4, '#a4492f'); }],
        [5.28, function (g, n) { laptop(g, GZ + 4.25, 5.0, -1, n); laptop(g, GZ + 5.15, 5.0, 1, n); }],
        [5.7, function (g) { var c = P(GZ + 4.7, 5.6, 0.745); g.ellipse(c[0], c[1] + 0.01, 0.26, 0.26 * K * 1.1, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); [[-0.1, '#e2792b'], [0.0, '#ecc53a'], [0.1, '#c8402f'], [-0.03, '#8fb07a']].forEach(function (f, i) { g.circle(c[0] + f[0], c[1] + 0.07 + (i === 3 ? 0.06 : 0), 0.06, F(f[1], 'hair')); }); }],
        [6.48, function (g, n) { laptop(g, GZ + 4.25, 6.2, -1, n); laptop(g, GZ + 5.15, 6.2, 1, n); }]
      ]);
      S.mid({ name: 'gz plants', z: 780 }, function (g) { pot(g, GZ + 8.5, 7.7, 0, true); });
      S.mid({ name: 'gz plant back', z: 200 }, function (g) { pot(g, GZ + 0.6, 2.2, 0, true); });
      var zl = P(GZ + 4.7, 8.35, 0.05); S.zone({ x: zl[0], y: zl[1], w: 4, title: 'Guangzhou', minPx: 14 });
    })();

    }
    /* ======================= people ======================= */
    var named = {};
    function seatChair(n, colour) {
      var s = SEATS[n], p = P(s[0], s[1]);
      S.mid({ name: 'chair ' + n, z: s[1] * 100 + 1 }, function (g) { Kt.chair(g, p[0] - s[2] * 0.08, p[1], { type: 'office', facing: s[2], color: colour || 'darkSteel' }); });
    }
    var EXTRAS = [1, 2, 3, 4, 7, 8, 15, 41, 42, 43, 44, 45, 46, 47, 48, 50, 51, 56];
    for (var n in SEATS) if ((+n >= 31 && +n <= 36) !== HK) seatChair(+n, 'darkSteel');

    function lastday() { return S.actionRunning('lastday') ? S.actionTime('lastday') : -1; }
    OFFICE.lastday = lastday;

    /* a few more things to do in a chair: the engine's own drink, phone and talk poses all stand up */
    (function () {
      var Q = XS.poses, sin = Math.sin;
      Q.sitDrink = function (P, t, u, st) { Q.sit(P, t, u, st); var c = XS.loop(t, 5.5, st.seed * 0.21), up = c < 0.12 ? XS.ease(c / 0.12) : c < 0.3 ? 1 : c < 0.42 ? 1 - XS.ease((c - 0.3) / 0.12) : 0; P.hnx = 0.22 - 0.1 * up; P.hny = 0.4 + 0.27 * up; P.head = -0.22 * up; P.prop = 'mug'; P.propA = Math.PI / 2 + 0.9 * up; };
      Q.sitPhone = function (P, t, u, st) { Q.sit(P, t, u, st); P.lean = -0.08; P.hnx = 0.17; P.hny = 0.48; P.head = 0.28; P.prop = 'phone'; P.propA = 1.2; };
      Q.sitStretch = function (P, t, u, st) { Q.sit(P, t, u, st); var j = 0.5 + 0.5 * sin(t * 1.3 + st.seed); P.lean = -0.14; P.hnx = 0.06; P.hny = 0.86 + 0.05 * j; P.hfx = -0.08; P.hfy = 0.84 + 0.05 * (1 - j); P.en = 1; P.ef = -1; P.head = -0.2; };
      Q.sitTalk = function (P, t, u, st) { Q.sit(P, t, u, st); var n = XS.noise(t * 1.7, st.seed + 3), n2 = XS.noise(t * 2.3 + 4, st.seed + 5); P.lean = 0.04; P.hnx = 0.13 + 0.05 * n; P.hny = 0.42 + 0.09 * n2; P.head = 0.08 * sin(t * 2.2 + st.seed); };
      Q.sitWrite = function (P, t, u, st) { Q.sit(P, t, u, st); P.lean = 0.12; P.hnx = 0.25 + 0.015 * sin(t * 7 + st.seed); P.hny = 0.43; P.hfx = 0.2; P.hfy = 0.42; P.head = 0.25; };
    })();
    if (HK) {
    /* neighbours who now and then turn to each other for a word (west seat first) */
    var CHAT = {}; [[1, 2], [7, 8], [47, 50], [48, 51]].forEach(function (pr, i) { CHAT[pr[0]] = [i, 1]; CHAT[pr[1]] = [i, -1]; });
    /* the meeting at table A: every so often seat 41 stands up to walk the room through the wall screen */
    var MEET = 54, SHOW = 17;
    function presenting(t) { var m = t % MEET; return m < SHOW ? m : -1; }
    EXTRAS.forEach(function (n, i) {
      var s = SEATS[n], p = P(s[0], s[1]), meeting = n >= 41 && n <= 46, far = n >= 41 && n <= 43, o = {};
      function pose(t) {
        var k = lastday(); if (k > 5 + i * 0.3 && k < 21) return s[1] < 6 && (i % 2) ? { pose: 'wave', facing: -1 } : { pose: 'clap', facing: -1 };
        /* always give the facing back: after the farewell wave it would otherwise stay turned west */
        var m = meeting ? presenting(t) : -1;
        if (m >= 0) {
          if (n !== 41) return { pose: 'sit', facing: -1 };                       /* everyone looks at the screen */
          if (m < 1 || m > SHOW - 1) return { pose: 'stand', facing: -1 };
          return { pose: (m % 6) < 3.2 ? 'point' : 'talk', facing: -1 };
        }
        var c = CHAT[n]; if (c && XS.hash(c[0] + 100, Math.floor(t / 11)) < 0.17) return { pose: 'sitTalk', facing: c[1] };
        var slot = Math.floor((t + n * 3.7) / 9), into = (t + n * 3.7) - slot * 9, h = XS.hash(n * 13 + 1, slot), ps;
        if (far) ps = h < 0.45 ? 'sit' : h < 0.7 ? 'sitWrite' : h < 0.88 ? 'sitTalk' : 'sitDrink';  /* notepads on the far side, not laptops */
        else ps = h < 0.5 ? 'type' : h < 0.6 ? 'sit' : h < 0.73 ? 'sitDrink' : h < 0.82 ? 'sitPhone' : h < 0.9 ? (into < 4.5 ? 'sitStretch' : 'type') : 'type';
        return { pose: ps, facing: s[2] };
      }
      /* the presenter steps out beside the chair, towards the screen */
      if (n === 41) o.at = function (t) { var m = presenting(t), e = m < 0 ? 0 : XS.ease(Math.max(0, Math.min(1, Math.min(m, SHOW - m)))); return [p[0] - 0.42 * e, p[1]]; };
      S.person(Object.assign({ at: p, facing: s[2], z: s[1] * 100 + 2, costume: XS.costume.office(400 + n * 17, { build: 1, child: false, prop: undefined }), seed: 900 + n, extra: true, pose: pose }, o));
    });

    /* two colleagues chatting in the first pod */
    [[-6.13, 1, 7311], [-3.95, -1, 7329]].forEach(function (q, i) {
      S.person({ at: P(q[0], 5.6), facing: q[1], z: 562, costume: XS.costume.office(q[2], { build: 1, child: false, prop: undefined }), seed: q[2], extra: true,
        pose: function (t) { var k = lastday(); if (k > 6 + i && k < 21) return { pose: 'wave', facing: -1 }; return { pose: 'sit', facing: q[1] }; } });
    });
    /* two people who are never at their desks */
    S.walker({ route: [P(13.95, 4.65), P(1.0, 4.65), P(0.55, 5.1), P(0.55, 6.42), P(-4.35, 6.42), P(-4.35, 7.4)], mode: 'pingpong', speed: 0.9, costume: XS.costume.office(4021, { build: 1, child: false, prop: undefined }), seed: 4021, extra: true, carry: undefined, prop: 'mug',
      stops: [{ i: 0, dur: 6, pose: 'talk' }, { i: 5, dur: 9, pose: 'drink' }] });
    S.walker({ route: [P(14.55, 4.8), P(14.55, 7.05)], mode: 'pingpong', speed: 0.7, costume: XS.costume.office(5133, { build: 1, child: false, prop: undefined }), seed: 5133, extra: true,
      stops: [{ i: 1, dur: 10, pose: 'eat' }, { i: 0, dur: 5, pose: 'stand' }] });

    }
    /* ---------- teammates: each has a looping day of small routines (typing, leaning back, chats, coffee and snack runs, desk visits).
       Routines run on their own clock, which stops while "My last day" plays, so everyone stops where they are and waves. ---------- */
    var paused = 0; S.onUpdate(function (t, dt) { if (S.actionRunning('lastday')) paused += dt; });
    var AISLE = 4.65, RAMP = 0.55, PANTRY = 5.95, SOUTH = 7.75;
    var toPantry = function (x0, stop, y) { return [[x0, AISLE], [RAMP, AISLE], [RAMP, PANTRY], [stop, y || PANTRY]]; };
    /* into the left column of the pantry: along the lane under the pods, down the side, in at the south end */
    var LANE = 6.42, LEFT = function (X, Y) { return [[RAMP, LANE], [-6.85, LANE], [-6.85, Y]]; };
    var fromB = function (Y) { return [[15.6, Y], [15.6, 7.7], [14.6, 7.7], [14.6, AISLE]]; };
    var ROUTINES = {
      5: [['type', 28], ['sit', 6], ['type', 18], ['go', [[5.5, AISLE], [RAMP, AISLE]].concat(LEFT(-6.85, 5.7))], ['drink', 10, -1], ['back'], ['type', 22]],
      6: [['type', 24], ['talk', 7, -1], ['type', 30], ['go', [[7.2, AISLE], [11.15, AISLE]]], ['talk', 8, 1], ['back'], ['type', 20]],
      10: [['type', 12], ['wave', 3], ['type', 22], ['go', [[10.3, AISLE], [14.6, AISLE], [14.6, SOUTH], [12.6, SOUTH]]], ['eat', 8, -1], ['back'], ['type', 10], ['wave', 3], ['type', 12]],
      9: [['type', 26], ['sitTalk', 7, -1], ['type', 20], ['sitDrink', 8], ['type', 24], ['sitPhone', 6], ['type', 18], ['sitTalk', 6, -1]],
      12: [['type', 30], ['talk', 6, -1], ['type', 26], ['go', [[13.2, AISLE], [RAMP, AISLE]].concat(LEFT(-6.85, 7.15))], ['drink', 9, -1], ['back'], ['type', 18]],
      13: [['type', 34], ['write', 7], ['type', 24], ['go', [[10.7, AISLE], [11.15, AISLE]]], ['point', 3, 1], ['talk', 6, 1], ['back'], ['type', 16]],
      16: [['type', 26], ['go', [[5.65, 5.7], [5.65, AISLE], [RAMP, AISLE], [RAMP, LANE], [-0.37, LANE], [-0.37, 5.6]]], ['sit', 10, -1], ['back'], ['type', 30]],
      17: [['type', 30], ['sit', 5], ['type', 18], ['go', [[5.65, 7.2], [5.65, AISLE], [11.1, AISLE]]], ['talk', 7, 1], ['back'], ['type', 22]],
      18: [['type', 26], ['go', [[9.5, AISLE], [14.6, AISLE], [14.6, SOUTH], [13.3, SOUTH]]], ['eat', 8, -1], ['back'], ['type', 30]],
      19: [['type', 32], ['go', [[9.5, 7.95], [5.65, 7.95], [5.65, AISLE], [RAMP, AISLE]].concat(LEFT(-6.85, 7.75))], ['drink', 10, -1], ['back'], ['type', 24]],
      20: [['type', 18], ['talk', 6, 1], ['type', 22], ['go', fromB(3.0).concat([[10.75, AISLE]])], ['talk', 8, -1], ['back'], ['type', 16]],
      21: [['type', 34], ['go', fromB(3.9).concat([[RAMP, AISLE], [RAMP, LANE], [-3.13, LANE], [-3.13, 5.6]])], ['sit', 11, 1], ['back'], ['type', 28]],
      53: [['type', 24], ['sitDrink', 8], ['type', 20], ['sitTalk', 7], ['type', 18], ['go', [[1.8, AISLE], [RAMP, AISLE]].concat(LEFT(-6.85, 5.7))], ['drink', 10, -1], ['back'], ['type', 16]],
      54: [['type', 30], ['sitPhone', 8], ['type', 26], ['sitTalk', 7, 1], ['type', 20], ['sit', 6]],
      55: [['type', 22], ['sitStretch', 5], ['type', 26], ['go', [[5.65, 5.7], [5.65, AISLE], [11.15, AISLE]]], ['talk', 8, 1], ['back'], ['type', 18], ['sitDrink', 8], ['type', 12]],
      14: [['type', 26], ['sitTalk', 7, -1], ['type', 22], ['sitStretch', 6], ['type', 18], ['go', [[12.0, AISLE], [RAMP, AISLE]].concat(LEFT(-6.85, 7.15))], ['drink', 9, -1], ['back'], ['type', 20]],
      22: [['type', 40], ['sit', 6], ['type', 20], ['go', fromB(4.8).concat([[12.75, AISLE]])], ['talk', 8, -1], ['back'], ['type', 18]],
      31: [['type', 28], ['talk', 6, 1], ['type', 20], ['go', [[36.4, 3.8], [35.0, 3.9]]], ['point', 4, -1], ['write', 6, -1], ['back'], ['type', 18]],
      32: [['type', 24], ['talk', 7, -1], ['type', 30], ['sit', 6], ['type', 16]],
      33: [['type', 30], ['sit', 5], ['type', 18], ['talk', 6, 1], ['type', 20]],
      34: [['type', 22], ['phone', 8, -1], ['type', 30], ['talk', 5, -1], ['type', 14]],
      35: [['type', 26], ['wave', 3, 1], ['type', 24], ['go', [[36.4, 6.2], [36.4, 7.4], [39.9, 7.4]]], ['talk', 7, -1], ['back'], ['type', 16]],
      36: [['type', 34], ['drink', 7, -1], ['type', 22], ['talk', 6, -1], ['type', 12]]
    };
    function routineTrack(n) {
      var s = SEATS[n], home = [s[0], s[1]], tr = new XS.Track(1.75), p0 = P(s[0], s[1]), path = null, wo = { speed: 1.05, flat: true };
      tr.at(p0[0], p0[1], s[2]);
      function walk(pts) { pts.forEach(function (q) { var w = P(q[0], q[1]); tr.walkTo([w], wo); }); }
      (ROUTINES[n] || [['type', 60]]).forEach(function (st) {
        if (st[0] === 'go') { path = st[1]; tr.hold(1.0, 'stand', { facing: s[2] }); walk(path); }
        else if (st[0] === 'back') { walk(path.slice().reverse().slice(1).concat([home])); tr.hold(0.8, 'stand', { facing: s[2] }); }
        else tr.hold(st[1], st[0], { facing: st[2] || s[2] });
      });
      return tr;
    }
    function teammate(n, o) {
      var s = SEATS[n], T = TEAM[n], c = Object.assign({}, T.costume), tr = routineTrack(n), tmp = {}, off = XS.hash(n, 9) * tr.T;
      var w0 = 3 + XS.hash(n, 5) * 2.5;
      function ev(t) { var tt = ((t - paused + off) % tr.T + tr.T) % tr.T; tr.eval(tt, tmp); return tmp; }
      var person = S.person(Object.assign({ name: T.name, role: T.role, sex: T.sex, costume: c, seed: 3000 + n, letter: T.letter, seat: n, routine: true, facing: s[2], z: s[1] * 100 + 2,
        at: function (t) { ev(t); return [tmp.x, tmp.y]; },
        pose: function (t) { var k = lastday(); ev(t); if (k > w0 && k < w0 + 15) return { pose: 'wave', facing: -1 };
          return { pose: tmp.pose, facing: tmp.facing, u: tmp.moving ? tmp.u : null }; } }, o || {}));
      named[n] = person; return person;
    }
    if (HK) { teammate(12); [5, 6, 9, 10, 13, 14, 16, 17, 18, 19, 20, 21, 22, 53, 54, 55].forEach(function (n) { teammate(n); }); }
    else [31, 32, 33, 34, 35, 36].forEach(function (n) { teammate(n); });

    if (HK) {
    /* David: a story on the action's clock. Seated at 11 until the action runs; then up, bag on, out of the gate. */
    var dS = SEATS[11];
    var story = S.story({ name: 'last day', loop: false, clock: function (t, S2) { return S2.actionRunning('lastday') ? S2.actionTime('lastday') : 0; },
      actors: { david: { name: TEAM[11].name, role: TEAM[11].role, sex: 'm', costume: TEAM[11].costume, z: dS[1] * 100 + 2, seed: 3011, letter: TEAM[11].letter, seat: 11 } },
      script: function (A) {
        var d = A.david, W = function (X, Y, o) { var p = P(X, Y); d.walkTo(p[0], p[1], Object.assign({ speed: 1.15 }, o || {})); };
        var p0 = P(dS[0], dS[1]);
        d.at(p0[0], p0[1], 1).pose('type', 0.6).note('At my desk, seat 11.').pose('sit', 1.2).face(-1).pose('stand', 1.0).prop('bag').note('Packing up on my last day.').pose('wave', 1.4)
          .note('Heading for the gate…');
        W(dS[0], 4.65); W(0.55, 4.65); W(0.55, 8.25);
        d.note('One last look back.').face(1).pose('wave', 2.2).face(-1);
        W(0.1, 9.6); d.hide(30);
      } });
    var david = story.people[0];
    named[11] = david; OFFICE.davidStory = story;

    }
    OFFICE.named = named;

    /* keep every walker in depth order: z follows the plan Y of its feet */
    S.onUpdate(function () {
      var L = S.items.mid, moved = false;
      for (var i = 0; i < S.people.length; i++) { var p = S.people[i]; if (p.ctrl.type !== 1 && !p.o.routine) continue; S._evalPerson(p); var Y = -p.wy / K, z = Y * 100 + 2; if (Math.abs(p.item.z - z) > 0.01) { p.item.z = z; moved = true; } }
      if (moved) L.sort(function (a, b) { return (a.z - b.z) || (a.seq - b.seq); });
    });

    /* name tags: paper pills laid out on screen so they never overlap; a short leader goes to the head when a pill had to move */
    var TAGS = OFFICE.tags = [];
    S.overlay({ name: 'name tags', labels: false }, function (c, W, H) {
      TAGS.length = 0; var cam = XS.rt.cam, px = cam.px; if (px < 13) return;
      var fs = Math.round(Math.max(12, Math.min(17, 10 + px * 0.07))), list = [], k;
      c.font = '400 ' + fs + 'px "Patrick Hand","Segoe Print","Bradley Hand",cursive'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (k in named) { var p = named[k]; if (!p || p.st.hidden) continue;
        var sit = p.st.pose === 'type' || p.st.pose === 'sit', hy = p.wy + (sit ? 1.36 : 1.82);
        list.push({ p: p, hx: (p.wx - cam.x) * px + W / 2, hy: H / 2 - (hy - cam.y) * px }); }
      list.sort(function (a, b) { return b.hy - a.hy; });
      var placed = [], h = fs + 9;
      list.forEach(function (o) {
        var w = c.measureText(o.p.name).width + 16, x = o.hx - w / 2, y = o.hy - 8 - h, moved = false;
        for (var it = 0; it < 8; it++) { var hit = null;
          for (var q = 0; q < placed.length; q++) { var b = placed[q]; if (x < b.x + b.w + 3 && x + w + 3 > b.x && y < b.y + b.h + 2 && y + h + 2 > b.y) { hit = b; break; } }
          if (!hit) break; y = hit.y - h - 3; moved = true; }
        if (x + w < -40 || x > W + 40 || y + h < -40 || y > H + 40) return;
        var sel = S.ui.following === o.p;
        if (moved) { c.strokeStyle = 'rgba(58,42,32,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(o.hx, y + h); c.lineTo(o.hx, o.hy - 3); c.stroke(); }
        c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, h / 2); else c.rect(x, y, w, h);
        c.fillStyle = sel ? '#a4492f' : 'rgba(249,242,224,.96)'; c.fill(); c.strokeStyle = '#3a2a20'; c.lineWidth = 1.2; c.stroke();
        c.fillStyle = sel ? '#f7efdc' : '#3a2a20'; c.fillText(o.p.name, x + w / 2, y + h / 2 + 1);
        placed.push({ x: x, y: y, w: w, h: h }); TAGS.push({ x: x, y: y, w: w, h: h, p: o.p });
      });
    });

    /* ======================= captions ======================= */
    if (HK) {
    var zc = function (X, Y, title, w) { var p = P(X, Y, 0.05); S.zone({ x: p[0], y: p[1], w: w || 4, title: title, minPx: 14 }); };
    zc(-4.4, 9.25, 'Pantry', 3); zc(0.25, 5.75, 'Ramp', 0.8); zc(0.1, 9.25, 'Main gate', 2.5); zc(12.05, 7.7, 'Snack corner', 4);

    }
    /* ======================= actions ======================= */
    if (HK) {
    S.action({ id: 'lastday', label: 'My last day', desc: 'Pack the bag, walk the floor one more time, and out through the gate.', duration: 24, cooldown: 2,
      camera: function (p, time) {
        var tt = time != null ? time : p * 24;
        if (tt < 4.5) { var a = P(12.2, 4.4); return { x: a[0], y: a[1] + 0.8, w: 7 }; }
        if (tt > 19.5) { var e = P(0.5, 6.3); return { x: e[0], y: e[1] + 0.6, w: 12 }; }
        var w = david.wx, h = david.wy; return { x: w, y: h + 0.9, w: 9 };
      } });
    }
    S.action({ id: 'evening', label: HK ? 'Evening in Central' : 'Evening in Tianhe', desc: HK ? 'The sun goes down over the harbour and the towers light up.' : 'The sun goes down over the Pearl River and the towers light up.', toggle: true,
      update: function (p, time, S2) { var target = 1, cur = st.night; if (Math.abs(cur - target) > 0.001) { st.night = Math.min(1, cur + 0.02); S2.redrawBackground(); S2.redrawStatic(); } },
      onEnd: function (S2) { st.night = 0; S2.redrawBackground(); S2.redrawStatic(); } });

    if (HK) {
    /* the farewell lettering, written on the floor near the gate at the end of the walk */
    S.fx({ name: 'farewell', bbox: false }, function (g) {
      var k = lastday(); if (k < 18.3) return; var a = Math.min(1, (k - 18.3) / 1.2), p = P(6.6, 8.3, 0);
      g.alpha(a); g.text('Thank you, team!', p[0], p[1] + 0.25, { size: 0.62, font: 'text', fill: '#a4492f', halo: 'rgba(247,239,220,0.9)', haloW: 7 }); g.alpha(1);
    });
    }
  }
};
XS.registerScene(DEF);
XS.registerScene(Object.assign({}, DEF, {
  id: 'guangzhou', title: 'Guangzhou', subtitle: 'GUANGZHOU MEETING ROOM',
  bounds: { x0: 31.5, y0: -5.4, x1: 50, y1: 9.5 },
  home: { x: 39.8, y: -1.1, w: 14 },
  tour: [
    { x: 39.8, y: -1.4, w: 14, title: 'Guangzhou', text: 'Benson, Charles, Jennifer, Jane, Rachel and Shirley, in their meeting room across the border. Tap anyone to read the note I left for them.' },
    { x: 36.6, y: -1.3, w: 6, title: 'The whiteboard', text: 'Where the plans get drawn, and redrawn.' },
    { x: 39.6, y: -0.9, w: 6, title: 'On a call with Hong Kong', text: 'Two offices, one team. The plane button takes you back to the Hong Kong floor.' }
  ]
}));

})();
