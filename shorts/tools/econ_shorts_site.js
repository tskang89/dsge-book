// econ-shorts 웹사이트 생성: node econ_shorts_site.js <dsge-book 경로> <econ-shorts 경로>
// index.html(목록·검색·재생 창), README.md 를 쓴다. 썸네일(posters/*.jpg)·길이는 publish 스크립트가 만든다.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const [D, R] = process.argv.slice(2), dir = path.join(D, 'shorts/episodes'), SITE = 'https://tskang89.github.io/econ-shorts/';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const eps = [];
for (const s of fs.readdirSync(dir).sort()) {
  const f = path.join(dir, s, 'episode.js'), v = path.join(R, 'videos', s + '.mp4');
  if (!fs.existsSync(f) || !fs.existsSync(v)) continue;
  const m = fs.readFileSync(f, 'utf8').match(/Object\.assign\(EP,\s*(\{[\s\S]*?\}\})\);/), ep = Function('return ' + m[1])();
  const up = fs.existsSync(path.join(dir, s, 'upload.txt')) ? fs.readFileSync(path.join(dir, s, 'upload.txt'), 'utf8').split('\n\n') : [];
  let dur = 0; try {dur = +cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]).toString().trim()} catch (e) {}
  const p = ep.paper || {};
  eps.push({s, no: ep.no, t: ep.title, h: ep.hook || '', yt: (ep.yt && ep.yt.title || up[0] || '').replace(/\s*#\S+/g, '').trim(),
    d: (ep.yt && ep.yt.desc) || (up[1] || ''), a: p.authors || '', y: p.year || '', j: p.journal || '', pt: p.title || '', ko: p.ko || '',
    c: p.cite || '', u: p.url || '', tags: ((ep.yt && ep.yt.tags) || []).filter(x => x !== 'shorts' && x !== '경제'), dur: Math.round(dur)});
}
eps.sort((a, b) => b.no - a.no);
const AB = {'Quarterly Journal of Economics': 'QJE', 'American Economic Review': 'AER', 'Journal of Political Economy': 'JPE', 'Review of Economic Studies': 'REStud', 'Review of Economics and Statistics': 'REStat', 'Journal of Finance': 'JF', 'Journal of Economic Perspectives': 'JEP', 'Industrial and Labor Relations Review': 'ILR Review'};
for (const e of eps) e.ab = AB[e.j.replace(/^The /, '')] || '';
const journals = [...new Set(eps.map(e => e.j))].length;
const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>오늘의 경제 — 논문 한 편, 쇼츠 한 편</title>
<meta name="description" content="유명한 경제학 논문 하나를 세로 영상 한 편으로 쉽게 풀어 설명합니다.">
<meta property="og:title" content="오늘의 경제"><meta property="og:description" content="논문 한 편, 쇼츠 한 편 — 경제학 명논문 ${eps.length}편">
<meta property="og:image" content="${SITE}posters/${eps[0] ? eps[0].s : ''}.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
:root{--bg:#0a0f1a;--panel:#121a2a;--line:#22304a;--ink:#eef2f8;--mute:#93a1b8;--gold:#f2c14e;--teal:#6fcfb7}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--ink);font-family:"Noto Sans KR",system-ui,sans-serif}
a{color:inherit}
header{max-width:1200px;margin:0 auto;padding:56px 16px 24px}
.brand{display:flex;align-items:center;gap:14px;font-weight:900;font-size:15px;letter-spacing:.08em;color:var(--gold)}
.brand i{width:12px;height:12px;border-radius:50%;background:var(--gold);box-shadow:0 0 18px var(--gold)}
h1{font-size:clamp(34px,6vw,60px);line-height:1.1;margin:14px 0 12px;font-weight:900}
h1 em{font-style:normal;color:var(--gold)}
.lead{color:var(--mute);font-size:17px;max-width:640px;line-height:1.7;margin:0}
.stats{display:flex;gap:28px;margin-top:22px;color:var(--mute);font-size:14px}.stats b{display:block;color:var(--ink);font-size:26px;font-weight:900}
.bar{position:sticky;top:0;z-index:5;background:rgba(10,15,26,.88);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.bar>div{max-width:1200px;margin:0 auto;padding:12px 16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
input{flex:1;min-width:200px;background:var(--panel);border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:12px 14px;font:inherit;font-size:15px}
input:focus{outline:2px solid var(--gold);border-color:transparent}
.sort button{background:none;border:1px solid var(--line);color:var(--mute);border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;cursor:pointer}
.sort button.on{color:#10182a;background:var(--gold);border-color:var(--gold);font-weight:700}
main{max-width:1200px;margin:0 auto;padding:24px 16px 80px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:22px}
.card{cursor:pointer;background:none;border:0;padding:0;text-align:left;color:inherit;font:inherit;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch}
.thumb{position:relative;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:var(--panel);border:1px solid var(--line);transition:transform .2s,border-color .2s}
.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.card:hover .thumb,.card:focus-visible .thumb{transform:translateY(-4px);border-color:var(--gold)}
.no{position:absolute;left:10px;bottom:10px;background:rgba(10,15,26,.8);color:var(--gold);font-weight:900;font-size:13px;padding:4px 9px;border-radius:8px}
.len{position:absolute;right:10px;bottom:10px;background:rgba(10,15,26,.8);font-size:12px;padding:3px 8px;border-radius:7px}
.play{position:absolute;inset:0;display:grid;place-items:center;opacity:0;transition:opacity .2s;background:rgba(10,15,26,.35)}
.play span{width:64px;height:64px;border-radius:50%;background:var(--gold);display:grid;place-items:center}
.play span:after{content:"";border-left:20px solid #10182a;border-top:12px solid transparent;border-bottom:12px solid transparent;margin-left:5px}
.card:hover .play{opacity:1}
.card h3{font-size:17px;margin:12px 2px 4px;font-weight:700;line-height:1.35}
.card p{margin:0 2px;color:var(--mute);font-size:13px;line-height:1.5}
.empty{color:var(--mute);padding:40px 0;text-align:center;display:none}
dialog{border:0;padding:0;background:transparent;max-width:min(1000px,100vw);width:100%;color:var(--ink)}
dialog::backdrop{background:rgba(3,6,12,.86)}
.modal{display:grid;grid-template-columns:minmax(0,380px) 1fr;gap:28px;background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:22px;max-height:92vh;overflow:auto}
.modal video{width:100%;aspect-ratio:9/16;border-radius:14px;background:#000;display:block}
.meta .k{color:var(--gold);font-weight:900;font-size:14px}.meta h2{font-size:26px;margin:6px 0 4px;line-height:1.3}
.meta .hook{color:var(--mute);margin:0 0 18px}
.paper{border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:18px;font-size:14px;line-height:1.6}
.paper .j{display:inline-block;border:1px solid var(--gold);color:var(--gold);border-radius:999px;padding:1px 10px;font-size:12px;font-weight:700;margin-bottom:6px}
.paper i{color:var(--mute)}
.desc{font-size:15px;line-height:1.85;color:#d6deea;white-space:pre-line}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:14px}.tags span{font-size:12px;color:var(--teal);background:rgba(111,207,183,.1);padding:3px 9px;border-radius:999px}
.acts{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
.acts a,.acts button{font:inherit;font-size:14px;border:1px solid var(--line);background:none;color:var(--ink);border-radius:10px;padding:9px 14px;cursor:pointer;text-decoration:none}
.close{position:absolute;right:14px;top:10px;background:none;border:0;color:var(--ink);font-size:30px;cursor:pointer}
footer{max-width:1200px;margin:0 auto;padding:0 16px 48px;color:var(--mute);font-size:13px;line-height:1.8}
@media(max-width:720px){.grid{grid-template-columns:repeat(2,1fr);gap:14px}.card h3{font-size:15px}
 .modal{grid-template-columns:1fr;padding:14px;border-radius:0;max-height:100vh}.modal video{max-height:70vh;width:auto;margin:0 auto}dialog{max-width:100vw;max-height:100vh}}
</style></head><body>
<header><div class="brand"><i></i>오늘의 경제</div>
<h1>논문 한 편, <em>쇼츠 한 편</em></h1>
<p class="lead">유명한 경제학 논문 하나를 1~2분짜리 세로 영상으로 쉽게 풀어 설명합니다. 무엇을 물었고, 어떻게 확인했고, 무엇을 찾았는지를 중간 단계 빠짐없이 보여 줍니다.</p>
<div class="stats"><div><b>${eps.length}</b>편</div><div><b>${journals}</b>개 학술지</div><div><b>${Math.round(eps.reduce((a, e) => a + e.dur, 0) / 60)}</b>분</div></div></header>
<div class="bar"><div><input id="q" type="search" placeholder="제목, 저자, 학술지, 주제로 찾기 (예: 최저임금, QJE, 행동경제학)" aria-label="검색">
<div class="sort"><button data-o="new" class="on">최신순</button> <button data-o="old">1편부터</button></div></div></div>
<main><div class="grid" id="g"></div><p class="empty" id="none">찾는 영상이 없습니다.</p></main>
<dialog id="dlg"><div style="position:relative"><button class="close" aria-label="닫기" onclick="dlg.close()">×</button><div class="modal">
<video id="v" controls playsinline preload="metadata"></video><div class="meta" id="m"></div></div></div></dialog>
<footer>음악·효과음은 자체 합성, 음성은 합성 음성(Supertonic)입니다. 아이콘: <a href="https://github.com/microsoft/fluentui-emoji">Microsoft Fluent Emoji</a> (MIT).<br>
설명 그림 중 '개념 그림'이라고 적힌 것은 실제 수치가 아닙니다. 정확한 내용은 각 논문 원문을 확인해 주세요. · <a href="https://github.com/tskang89/econ-shorts">GitHub</a></footer>
<script>
const EPS=${JSON.stringify(eps).replace(/</g, '\\u003c')};
const $=s=>document.querySelector(s),g=$('#g'),dlg=$('#dlg'),v=$('#v'),m=$('#m');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mmss=d=>Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
let order='new';
function render(){const q=$('#q').value.trim().toLowerCase().split(/\\s+/).filter(Boolean);
 const list=EPS.filter(e=>{const hay=[e.t,e.h,e.yt,e.a,e.j,e.ab,e.pt,e.ko,e.y,e.tags.join(' '),e.d].join(' ').toLowerCase();return q.every(w=>hay.includes(w))})
  .sort((a,b)=>order==='new'?b.no-a.no:a.no-b.no);
 g.innerHTML=list.map(e=>\`<button class="card" data-s="\${e.s}"><div class="thumb"><img loading="lazy" src="posters/\${e.s}.jpg" alt=""><span class="no">#\${String(e.no).padStart(3,'0')}</span><span class="len">\${mmss(e.dur)}</span><div class="play"><span></span></div></div>
 <h3>\${esc(e.t)}</h3><p>\${esc(e.a)} · \${e.y}</p></button>\`).join('');
 $('#none').style.display=list.length?'none':'block'}
function open(s,push){const e=EPS.find(x=>x.s===s);if(!e)return;
 v.src='videos/'+e.s+'.mp4';v.poster='posters/'+e.s+'.jpg';
 m.innerHTML=\`<div class="k">#\${String(e.no).padStart(3,'0')}</div><h2>\${esc(e.t)}</h2><p class="hook">\${esc(e.h)}</p>
 <div class="paper"><span class="j">\${esc(e.j)} · \${e.y}</span><br><b>\${esc(e.a)}</b><br>“\${esc(e.pt)}”\${e.ko?'<br><i>'+esc(e.ko)+'</i>':''}\${e.c?'<br><i>'+esc(e.c)+'</i>':''}</div>
 <div class="desc">\${esc(e.d)}</div><div class="tags">\${e.tags.map(t=>'<span>#'+esc(t)+'</span>').join('')}</div>
 <div class="acts">\${e.u?'<a href="'+esc(e.u)+'" target="_blank" rel="noopener">논문 보기</a>':''}<a href="videos/\${e.s}.mp4" download>영상 내려받기</a><button id="cp">링크 복사</button></div>\`;
 $('#cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href.split('#')[0]+'#'+e.s);$('#cp').textContent='복사됨'};
 if(push!==false)history.replaceState(null,'','#'+e.s);dlg.showModal();v.play().catch(()=>{})}
dlg.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();history.replaceState(null,'',location.pathname)});
dlg.addEventListener('click',ev=>{if(ev.target===dlg)dlg.close()});
g.addEventListener('click',ev=>{const c=ev.target.closest('.card');if(c)open(c.dataset.s)});
$('#q').addEventListener('input',render);
document.querySelectorAll('.sort button').forEach(b=>b.onclick=()=>{order=b.dataset.o;document.querySelectorAll('.sort button').forEach(x=>x.classList.toggle('on',x===b));render()});
render();if(location.hash)open(decodeURIComponent(location.hash.slice(1)),false);
</script></body></html>
`;
fs.writeFileSync(path.join(R, 'index.html'), html);
fs.writeFileSync(path.join(R, '.nojekyll'), '');
let md = `# 오늘의 경제 — 논문 한 편, 쇼츠 한 편\n\n**웹사이트: ${SITE}**\n\n유명한 경제학 논문 하나를 세로 영상 한 편(모션 그래픽 + 한국어 음성)으로 풀어 설명하는 시리즈입니다. 지금까지 ${eps.length}편.\n\n- \`videos/\` 영상 · \`posters/\` 썸네일 · \`descriptions/\` 편별 설명문\n\n| 편 | 제목 | 논문 |\n|---|---|---|\n`;
for (const e of [...eps].sort((a, b) => a.no - b.no)) md += `| ${e.no} | [${e.t}](${SITE}#${e.s}) | ${e.a} (${e.y}), *${e.j}* |\n`;
fs.writeFileSync(path.join(R, 'README.md'), md);
console.log('site:', eps.length, 'episodes');
