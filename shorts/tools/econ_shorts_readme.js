// econ-shorts 저장소 README 생성: node econ_shorts_readme.js <episodes 디렉터리> > README.md
const fs = require('fs'), path = require('path');
const dir = process.argv[2], B = 'https://github.com/tskang89/econ-shorts', a = [];
for (const s of fs.readdirSync(dir).sort()) {
  const f = path.join(dir, s, 'episode.js'), v = path.join(dir, '..', 'videos', s + '.mp4');
  if (!fs.existsSync(f) || !fs.existsSync(v)) continue;
  const m = fs.readFileSync(f, 'utf8').match(/Object\.assign\(EP,\s*(\{[\s\S]*?\}\})\);/);
  a.push({slug: s, ...Function('return ' + m[1])()});
}
let s = `# 오늘의 경제 — 세로 쇼츠\n\n유명한 경제학 논문 하나를 한 편의 세로 영상(모션 그래픽 + 한국어 음성)으로 풀어 설명하는 시리즈입니다.\n\n- \`videos/\` — 영상(mp4, 1080×1920)\n- \`descriptions/\` — 편별 유튜브 제목·설명문\n\n지금까지 ${a.length}편.\n\n| 편 | 제목 | 논문 | 영상 | 설명 |\n|---|---|---|---|---|\n`;
for (const e of a) {const p = e.paper || {};
  s += `| ${e.no} | ${e.title} | ${p.authors} (${p.year}), *${p.journal}* | [보기](videos/${e.slug}.mp4) · [mp4](${B}/raw/main/videos/${e.slug}.mp4) | [설명](descriptions/${e.slug}.txt) |\n`}
s += `\n음악·효과음: 자체 합성 / 음성: 합성 음성(Supertonic) / 아이콘: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT)\n`;
process.stdout.write(s);
