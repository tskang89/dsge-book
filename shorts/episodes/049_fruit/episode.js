/* 오늘의 경제 049 — 상대평가를 없앴더니 (v3: 부엉이 진행자·한 공간 카메라 이동·딸기밭·평균선·단가 표지판)
   논문: Bandiera, O., Barankay, I. & Rasul, I. (2005) "Social Preferences and the Response to Incentives: Evidence from Personnel Data",
         Quarterly Journal of Economics 120(3): 917–962. doi:10.1093/qje/120.3.917
   확인(2026-12-05, 원문 PDF는 이 세션에서 막힘 — QJE 초록(EconPapers), 작업 논문 초록, LSE·UCL 저장소 요약으로 확인):
   - 영국의 한 과일 농장 일꾼(과일 따기), 개인 생산성 = 시간당 딴 kg, 매일 기록
   - 상대평가: 1kg당 단가가 그날 밭의 평균 생산성에 따라 정해짐 → 내 노력이 동료에게 손해(부의 외부효과)
   - 개수제(piece rate)로 바꾼 뒤 평균적인 일꾼의 생산성 최소 50% 상승(초록)
   - 상대평가에서 일꾼들은 외부효과를 부분적으로 내부화, 친구와 함께 일할수록 더 그러함; 개수제에선 친구 관계가 생산성에 영향 없음
   - 서로 지켜볼 수 있을 때만 내부화 → 순수한 이타심은 배제(초록)
   - 작업 논문: 생산성 상승이 따기 품질 저하를 대가로 하지 않았음(설명란에만)
   막대·평균선·동전·단가 표지판은 개념 그림(실제 수치 아님). */
Object.assign(EP, {no: 49, style: "v2", title: "상대평가를 없앴더니", hook: "상대평가를 없앴더니 일을 더 잘했다?",
  bgm: {seed: 149, bpm: 100, mood: "bright"},
  paper: {journal: "Quarterly Journal of Economics", year: 2005, authors: "Oriana Bandiera, Iwan Barankay & Imran Rasul",
          title: "Social Preferences and the Response to Incentives: Evidence from Personnel Data", ko: "사회적 선호와 인센티브에 대한 반응",
          cite: "120(3): 917–962", url: "https://doi.org/10.1093/qje/120.3.917"},
  yt: {title: "상대평가를 없앴더니 일을 50% 더 했다? 딸기밭의 비밀 #경제 #shorts",
       desc: "연구진은 영국의 한 과일 농장에서 과일을 따는 일꾼들을 살펴봤다. 농장은 일꾼마다 한 시간에 몇 kg을 땄는지 매일 기록한다. 처음 임금은 상대평가(relative incentives) 방식이었다. 1kg당 단가가 그날 밭 전체의 평균에 따라 정해졌고, 평균이 높을수록 단가는 낮아졌다. 그래서 내가 더 많이 따면 평균이 올라가고 동료들이 받는 단가가 내려간다. 반대로 모두가 함께 덜 따면 단가가 올라가 임금은 크게 줄지 않는다. 시즌 도중 농장은 1kg당 단가를 미리 정해 두는 개수제(piece rate)로 바꿨다. 이제는 내가 더 따도 동료의 단가는 달라지지 않는다. 그러자 평균적인 일꾼의 생산성이 적어도 50% 높아졌다. 연구진은 상대평가에서 일꾼들이 동료에게 주는 손해를 의식해 덜 땄다고 해석했다. 친구와 함께 일할수록 이런 모습이 더 강했고, 개수제에서는 친구 관계가 생산성에 영향을 주지 않았다. 또 이런 배려는 일꾼끼리 서로 지켜볼 수 있을 때만 나타났다. 그래서 연구진은 이것이 순수한 이타심만으로는 설명되지 않는다고 결론지었다. 작업 논문에 따르면 생산성이 오르면서 따는 품질이 떨어지지는 않았다. (막대·평균선·동전·단가 표지판은 개념 그림이다.)",
       tags: ["경제", "노동경제학", "성과급", "상대평가", "인센티브", "shorts"]}});

const GOLD = "#f2c14e", BLUE = "#5ab0ff", TEAL = "#6fcfb7", CORAL = "#ff8a65", RED = "#e85d5d";
const WW = 4320;                       // 0 딸기밭 | 1080 상대평가 | 2160 개수제 | 3240 친구·시선
let WID = 0;
const halo = {stroke: "#10182a", "stroke-width": 8, "paint-order": "stroke"};

function farmWorld(el) {
  const w = {}, n = ++WID, id = k => k + n, U = k => `url(#${id(k)})`;
  w.layer = E("div", "a", null, {left: 0, top: 0, width: WW + "px", height: H + "px"}, el);
  const g = S("svg", {width: WW, height: H, viewBox: `0 0 ${WW} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible"}, w.layer);
  const d = S("defs", {}, g);
  const lg = (k, stops) => {const l = S("linearGradient", {id: id(k), x1: 0, y1: 0, x2: 0, y2: 1}, d);
    stops.forEach(([of, c, op]) => S("stop", {offset: of, "stop-color": c, "stop-opacity": op == null ? 1 : op}, l))};
  lg("sky", [[0, "#3a6ea8"], [1, "#9fd0e8"]]); lg("ground", [[0, "#5a8a3a"], [.18, "#3a6024"], [.34, "#1c3012"], [1, "#0c160a"]]);
  lg("sign", [[0, "#7a5030"], [1, "#4a2e18"]]);
  S("rect", {x: 0, y: 0, width: WW, height: 1060, fill: U("sky")}, g);
  for (let x = 0; x < WW; x += 540) S("ellipse", {cx: x + 270, cy: 1020, rx: 420, ry: 110, fill: "#6a9a5a", opacity: .7}, g);
  S("rect", {x: 0, y: 1040, width: WW, height: H - 1040, fill: U("ground")}, g);
  // 딸기 두둑(배경)
  const R = rng(49);
  for (let x = 0; x < WW; x += 70) {S("ellipse", {cx: x + 35, cy: 1060, rx: 44, ry: 26, fill: "#2f6a2a"}, g);
    if (R() < .6) S("circle", {cx: x + 20 + R() * 30, cy: 1058 + R() * 10, r: 7, fill: RED}, g)}
  // 0: 일꾼 셋 + 바구니 + 저울 기록
  w.pick = [[260, "woman"], [540, "man"], [820, "person"]].map(([x, k]) => ({x, im: img(w.layer, k, x, 1080, 220)}));
  w.berries = Array.from({length: 9}, () => img(w.layer, "strawberry", 0, 0, 46));
  w.baskets = w.pick.map(p => img(w.layer, "basket", p.x + 80, 1110, 80));
  w.clip = img(w.layer, "clipboard", 540, 640, 130); w.clip.style.opacity = 0;
  w.recT = ST(g, 540, 430, "", {"font-size": 54, "font-weight": 900, fill: GOLD, ...halo});
  w.recL = ST(g, 540, 500, "일꾼마다 · 매일 기록", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  // 1080: 상대평가 — 막대(시간당 kg) + 평균선 + 단가 표지판 + 동전
  const X = 1080;
  S("rect", {x: X + 250, y: 250, width: 580, height: 190, rx: 20, fill: U("sign")}, g);
  S("rect", {x: X + 530, y: 440, width: 20, height: 60, fill: "#4a2e18"}, g);
  w.sT = ST(g, X + 540, 320, "1kg당 단가", {"font-size": 44, "font-weight": 900, fill: "#fff"}, g);
  w.sV = ST(g, X + 540, 405, "", {"font-size": 64, "font-weight": 900, fill: GOLD}, g);
  w.lock = img(w.layer, "locked", X + 800, 330, 80); w.lock.style.opacity = 0;
  w.bars = [0, 1, 2, 3].map(i => {const x = X + 210 + i * 220;
    const bar = S("rect", {x: x - 45, y: 0, width: 90, height: 0, rx: 10, fill: i === 0 ? GOLD : TEAL}, g);
    const im = img(w.layer, ["woman", "man", "person", "woman"][i], x, 1090, 150);
    const coin = img(w.layer, "coin", x, 0, 64);
    ST(g, x, 1135, i === 0 ? "나" : "동료", {"font-size": 34, "font-weight": 900, fill: i === 0 ? GOLD : "#fff", ...halo});
    return {x, bar, im, coin}});
  w.avg = S("line", {x1: X + 120, x2: X + 960, y1: 0, y2: 0, stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "18 12", opacity: 0}, g);
  w.avgT = ST(g, X + 990, 0, "평균", {"font-size": 34, "font-weight": 900, fill: "#fff", "text-anchor": "end", opacity: 0, ...halo});
  w.relNote = ST(g, X + 540, 560, "", {"font-size": 40, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  // 2160: 개수제 비교 막대
  const Z = 2160;
  w.cmp = [["상대평가", 260, TEAL], ["개수제", 390, GOLD]].map(([t, h, c], i) => {const x = Z + 360 + i * 360;
    const bar = S("rect", {x: x - 90, y: 0, width: 180, height: 0, rx: 14, fill: c}, g);
    const lab = ST(g, x, 1135, t, {"font-size": 42, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    return {x, h, bar, lab}});
  w.cmpT = ST(g, Z + 540, 420, "시간당 딴 양", {"font-size": 40, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.up = ST(g, Z + 720, 560, "", {"font-size": 72, "font-weight": 900, fill: GOLD, ...halo});
  // 3240: 친구·시선
  const Y = 3240;
  w.cases = [[560, true], [960, false]].map(([y, see]) => {
    const pg = S("g", {opacity: 0}, g);
    S("rect", {x: Y + 90, y: y - 170, width: 900, height: 320, rx: 22, fill: "#0b1420", opacity: .45}, pg);
    const a = img(w.layer, "woman", Y + 300, y + 100, 160), b = img(w.layer, "man", Y + 780, y + 100, 160);
    if (!see) S("rect", {x: Y + 470, y: y - 120, width: 140, height: 230, rx: 40, fill: "#2f6a2a"}, pg);
    const eye = img(w.layer, see ? "eyes" : "cross_mark", Y + 540, y - 20, 80); eye.style.opacity = 0;
    const lab = ST(g, Y + 540, y - 125, see ? "서로 지켜볼 수 있다" : "서로 볼 수 없다", {"font-size": 38, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
    const res = ST(g, Y + 540, y + 192, see ? "→ 동료를 배려해 덜 땀" : "→ 배려 없음", {"font-size": 40, "font-weight": 900, fill: see ? CORAL : TEAL, opacity: 0, ...halo});
    return {y, see, a, b, eye, lab, res, pg}});
  w.big = ST(g, Y + 540, 720, "동료 손해 의식 → 덜 땀", {"font-size": 60, "font-weight": 900, fill: CORAL, opacity: 0, ...halo});
  w.bigB = img(w.layer, "basket", Y + 540, 980, 170); w.bigB.style.opacity = 0;
  w.hug = img(w.layer, "people_hugging", Y + 200, 360, 110); w.hug.style.opacity = 0;
  w.relH = ST(g, Y + 540, 200, "상대평가 시기", {"font-size": 44, "font-weight": 900, fill: "#fff", opacity: 0, ...halo});
  w.hugT = ST(g, Y + 600, 340, "친구와 함께일수록 더 강하게", {"font-size": 38, "font-weight": 900, fill: GOLD, opacity: 0, ...halo});
  // 앞쪽(흐린) 풀잎: 시차
  w.fg = E("div", "a", null, {left: 0, top: 0, width: WW * 1.3 + "px", height: H + "px", filter: "blur(8px)"}, el);
  const fs = S("svg", {width: WW * 1.3, height: H, style: "position:absolute;left:0;top:0;overflow:visible"}, w.fg);
  for (let x = 0; x < WW * 1.3; x += 900) {S("path", {d: `M${x},1920 Q${x + 60},1700 ${x + 20},1560 Q${x + 110},1720 ${x + 120},1920 Z`, fill: "#1d3a14"}, fs);
    S("path", {d: `M${x + 90},1920 Q${x + 200},1740 ${x + 240},1640 Q${x + 230},1780 ${x + 200},1920 Z`, fill: "#244a18"}, fs)}
  /* 상태 */
  w.pan = x => {w.layer.style.transform = `translateX(${-x}px)`; w.fg.style.transform = `translateX(${-x * 1.3 + 100}px)`};
  w.anim = lt => {w.pick.forEach((p, i) => imgAt(p.im, p.x, 1080 - 6 * Math.abs(Math.sin(lt * 3 + i)), 1, 0))};
  w.harvest = (lt, t0, tr) => {
    w.berries.forEach((b, i) => {const k = i % 3, v = ((lt - t0 - i * .3) % 1.2) / 1.2, on = lt > t0 + i * .3;
      b.style.opacity = on && v < .9 ? 1 : 0; const p = w.pick[k];
      imgAt(b, lerp(p.x - 40, p.x + 80, v), 1020 - 120 * Math.sin(v * Math.PI) + 60 * v, 1, v * 3)});
    w.clip.style.opacity = P(lt, tr, .3); w.recL.setAttribute("opacity", P(lt, tr + .3, .3));
    w.recT.textContent = lt > tr ? `시간당 ${lerp(0, 12, ease((lt - tr) / .8)).toFixed(1)} kg (예시)` : ""};
  // 상대평가: tIn 등장, tMe 나만 더, tAll 다 같이 덜 (단가·동전은 개념 그림)
  w.rel = (lt, tIn, tAvg, tMe, tAll) => {const base = [220, 200, 230, 210];
    const me = ease((lt - tMe) / 1) * (1 - ease((lt - tAll) / .6)), all = ease((lt - tAll) / 1.2);
    const hs = base.map((b, i) => (b + (i === 0 ? 180 * me : 0)) * (1 - .3 * all) * P(lt, tIn + i * .12, .4));
    const avg = hs.reduce((a, b) => a + b, 0) / 4, ay = 1000 - avg;
    w.bars.forEach((b, i) => {b.bar.setAttribute("y", 1000 - hs[i]); b.bar.setAttribute("height", hs[i]);
      imgAt(b.im, b.x, 1090 - 4 * Math.abs(Math.sin(lt * 3 + i)), 1, 0); b.im.style.opacity = P(lt, tIn + i * .12, .3);
      const rate = 215 / Math.max(avg, 1), pay = hs[i] * rate / 215; // 동전 크기 ∝ 단가×양 (개념)
      b.coin.style.opacity = P(lt, tAvg + .4, .3); imgAt(b.coin, b.x, 1000 - hs[i] - 50, clamp(.55 + .45 * pay * (i ? 1 : .85), .3, 1.6), 0)});
    const on = P(lt, tAvg, .3); w.avg.setAttribute("opacity", on); w.avgT.setAttribute("opacity", on);
    ["y1", "y2"].forEach(k => w.avg.setAttribute(k, ay)); w.avgT.setAttribute("y", ay - 16);
    w.sV.textContent = lt > tIn ? (lt > tMe ? (lt > tAll ? (all > .5 ? "▲ 올라감" : "") : (me > .5 ? "▼ 내려감" : "기준")) : "평균에 따라") : "";
    w.sV.setAttribute("fill", lt > tAll && all > .5 ? TEAL : (lt > tMe && me > .5 ? CORAL : GOLD));
    w.relNote.setAttribute("opacity", lt > tAll ? P(lt, tAll + .8, .3) : P(lt, tMe + .8, .3) * (lt > tMe ? 1 : 0));
    w.relNote.textContent = lt > tAll ? "다 같이 덜 따도 임금은 비슷" : "내가 더 따면 → 동료 임금↓";
    w.relNote.setAttribute("fill", lt > tAll ? TEAL : CORAL)};
  w.piece = (lt, tLock) => {w.lock.style.opacity = P(lt, tLock, .3);
    if (lt > tLock) {w.sV.textContent = "미리 고정"; w.sV.setAttribute("fill", GOLD)}};
  w.compare = (lt, t0, t1) => {w.cmpT.setAttribute("opacity", P(lt, t0, .3));
    w.cmp.forEach((c, i) => {const h = c.h * ease((lt - (i ? t1 : t0)) / .9); c.bar.setAttribute("y", 1000 - h); c.bar.setAttribute("height", h);
      c.lab.setAttribute("opacity", P(lt, i ? t1 : t0, .3))});
    w.up.textContent = lt > t1 + .5 ? "최소 +" + Math.round(lerp(0, 50, ease((lt - t1 - .5) / .8))) + "%" : ""};
  w.friends = (lt, tH, t0, t1, tR) => {w.relH.setAttribute("opacity", P(lt, tR == null ? -99 : tR, .3));w.hug.style.opacity = P(lt, tH, .3); w.hugT.setAttribute("opacity", P(lt, tH + .2, .3));
    const bo = P(lt, tR == null ? -99 : tR, .3) * (1 - P(lt, t0 - .3, .3)); w.big.setAttribute("opacity", bo); w.bigB.style.opacity = bo;
    w.cases.forEach((c, i) => {const s = i ? t1 : t0, on = P(lt, s, .3), po = P(lt, t0, .3);
      c.pg.setAttribute("opacity", po); c.a.style.opacity = po; c.b.style.opacity = po;
      c.lab.setAttribute("opacity", on); c.eye.style.opacity = P(lt, s + .3, .3); c.res.setAttribute("opacity", P(lt, s + 1.2, .3));
      [c.a, c.b].forEach((im, j) => imgAt(im, 3240 + (j ? 780 : 300), c.y + 100 - 4 * Math.abs(Math.sin(lt * 3 + j + i)), 1, 0))})};
  w.harvest(-99, 99, 99); w.rel(-99, 99, 99, 99, 99); w.compare(-99, 99, 99); w.friends(-99, 99, 99, 99, 99);
  return w;
}
const whip = (lt, t0, a, b, dd) => lerp(a, b, ease((lt - t0) / (dd || .7)));

/* 1. 질문 */
scene({id: "hook", lines: [
  ["상대평가를 없앴더니 **일을 더 잘했다?**", "상대평가를 없앴더니, 오히려 일을 더 잘했다면, 믿어지시나요?", "pop"],
  ["2005년 **QJE**에 실린 논문", "이천오 년에 나온 논문입니다."],
  ["저자: 반디에라·바랑카이·라술 교수", "이 논문은, 반디에라, 바랑카이, 라술, 세 교수가 썼습니다."]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.h = kin(hud, 120, "상대평가 없앴더니 **더 잘했다**?", 84);
    c.j = kin(hud, 120, "**2005** · QJE", 96);
    c.o = host(hud, "owl", {x: 140, y: 1280, s: .6});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1.12, 1, ease(lt / 2.4))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0); w.harvest(lt, .3, 99);
    kinUp(c.h, lt, .2, L[1] - .2); kinUp(c.j, lt, L[1] + .1);
    c.o.up(lt, {x: lerp(-200, 140, ease((lt - .3) / .7)), mood: lt < L[1] ? "skeptical" : "normal", look: [.7, -.4]});
  }
});

/* 2. 무대 */
scene({id: "setup", lines: [
  ["영국의 한 **과일 농장**, 과일 따는 일꾼들", "연구진은, 영국의 한 과일 농장에서, 과일을 따는 일꾼들을 살펴봤습니다.", "whoosh@0.1"],
  ["한 시간에 **몇 kg** 땄는지 일꾼마다 매일 기록", "농장은 일꾼마다, 한 시간에 몇 킬로그램을 땄는지, 매일 기록합니다."]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 820, s: lerp(1, 1.05, ease(lt / 5))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0); w.harvest(lt, 0, L[1] + .2);
    c.o.up(lt, {mood: "normal", look: [.7, -.5]});
  }
});

/* 3. 상대평가 규칙 */
scene({id: "relative", lines: [
  ["처음 임금: **상대평가**(Relative incentives)", "처음에 임금은, 상대평가 방식이었습니다.", "whoosh@0.1"],
  ["1kg당 단가는 그날 **밭 전체 평균**에 따라 정해짐", "일 킬로그램당 얼마를 줄지가, 그날 밭 전체의 평균에 따라 정해졌습니다."],
  ["평균이 높을수록 → **단가는 낮아진다**", "평균이 높을수록, 일 킬로그램당 단가는 낮아집니다."],
  ["내가 더 따면 → 평균↑ → **동료 단가↓**", "그래서 내가 더 많이 따면, 평균이 올라가고, 동료들이 받는 단가가 내려갑니다.", "pop"],
  ["반대로 **다 같이 덜 따면** → 단가↑, 임금은 비슷", "반대로 모두가 함께 덜 따면, 단가가 올라가서, 임금은 크게 줄지 않습니다."]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(whip(lt, 0, 0, 1080, .9)); w.rel(lt, .6, L[1] + .3, L[3] + .2, L[4] + .2);
    c.o.up(lt, {mood: lt > L[4] ? "skeptical" : (lt > L[3] ? "surprised" : "normal"), look: [.7, -.6]});
  }
});

/* 4. 개수제로 바꾸자 */
scene({id: "piece", lines: [
  ["시즌 도중 **개수제**(Piece rate)로 변경", "그런데 시즌 도중에, 농장이 방식을 바꿨습니다.", "whoosh@0.1"],
  ["1kg당 단가를 **미리 정해 둔다**", "일 킬로그램당 단가를 미리 정해 두는, 개수제입니다."],
  ["이제 내가 더 따도 **동료 단가는 그대로**", "이제는 내가 더 많이 따도, 동료의 단가는 달라지지 않습니다."],
  ["평균적인 일꾼의 생산성 **최소 50%↑**", "그러자 평균적인 일꾼의 생산성이, 적어도 오십 퍼센트 높아졌습니다.", "coin"]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 780, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.rel(lt, -9, -9, 99, 99); w.piece(lt, L[1] + .2);
    w.pan(lt < L[3] ? 1080 : whip(lt, L[3], 1080, 2160, .9)); w.compare(lt, L[3] + .5, L[3] + 1.2);
    c.o.up(lt, {mood: lt > L[3] + 1.5 ? "surprised" : "normal", look: [.7, -.6]});
  }
});

/* 5. 왜? 친구와 시선 */
scene({id: "why", lines: [
  ["상대평가에선 **동료를 배려해** 덜 땄다", "연구진은, 상대평가에서 일꾼들이, 동료에게 주는 손해를 의식해, 덜 땄다고 해석했습니다.", "whoosh@0.1"],
  ["**친구와 함께** 일할수록 더 강했다", "특히 친구와 함께 일할수록, 이런 모습이 더 강했습니다."],
  ["단, 서로 **지켜볼 수 있을 때만**", "그런데 이런 배려는, 일꾼끼리 서로 지켜볼 수 있을 때만 나타났습니다."],
  ["순수한 **이타심**만으로는 설명되지 않는다", "그래서 연구진은, 이것이 순수한 이타심만으로는, 설명되지 않는다고 결론지었습니다.", "ding"]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.o = host(hud, "owl", {x: 120, y: 1290, s: .55});
    return c;
  },
  cam(lt) {return {x: 540, y: 800, s: 1.02}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.compare(99, 0, 0); w.pan(whip(lt, 0, 2160, 3240, .9)); w.friends(lt, L[1] + .2, L[2] + .2, L[2] + 1.6, .6);
    c.o.up(lt, {mood: lt > L[3] ? "happy" : (lt > L[2] ? "skeptical" : "normal"), look: [.7, -.6]});
  }
});

/* 6. 마무리 */
scene({id: "outro", tail: .7, lines: [
  ["논문 제목: 〈**사회적 선호와 인센티브에 대한 반응**〉", "논문 제목은, 사회적 선호와, 인센티브에 대한 반응입니다.", "ding"],
  ["매일 하나씩, **오늘의 경제**", "구독하시고, 매일 하나씩 만나요."]],
  build(el, hud) {
    const c = {w: farmWorld(el)};
    c.dim = A(hud, 0, 0, "", "", {width: W + "px", height: H + "px", background: "rgba(8,12,22,.55)"});
    c.p = paperCard(hud, 400);
    c.f = CX(hud, 1000, "<span class='chip' style='background:#f2c14e;color:#10182a;border-color:#f2c14e'>구독하고 매일 하나씩 ▶</span>", "");
    c.o = host(hud, "owl", {x: 190, y: 1250, s: .85});
    return c;
  },
  cam(lt) {return {x: 540, y: 860, s: lerp(1.06, .98, ease(lt / 3))}},
  update(c, lt, L) {
    const w = c.w; w.anim(lt); w.pan(0); w.harvest(lt, -3, 99);
    c.dim.style.opacity = P(lt, 0, .5); ap(c.p, lt, .3, null, {s: .92}); ap(c.f, lt, L[1], null, {s: .7, back: true});
    c.o.up(lt, {mood: "happy", point: lt > L[1] ? .5 + .5 * Math.sin((lt - L[1]) * 6) : 0, look: [.5, -.6]});
  }
});
