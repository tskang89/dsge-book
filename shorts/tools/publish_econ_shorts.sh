#!/bin/bash
# 완성된 쇼츠를 별도 공개 저장소 tskang89/econ-shorts 에 올린다.
# 웹사이트(GitHub Pages): index.html·posters/ 를 함께 갱신한다.
# 사용: bash shorts/tools/publish_econ_shorts.sh [econ-shorts 클론 경로, 기본 /home/user/econ-shorts]
set -e
D=$(cd "$(dirname "$0")/../.." && pwd); R=${1:-/home/user/econ-shorts}
[ -d "$R/.git" ] || git clone --depth 1 https://github.com/tskang89/econ-shorts "$R"
cd "$R"; git pull -q --rebase origin main || true
mkdir -p videos descriptions posters
for v in "$D"/shorts/videos/*.mp4; do s=$(basename "$v" .mp4)
  cmp -s "$v" "videos/$s.mp4" || cp "$v" "videos/$s.mp4"
  [ -f "posters/$s.jpg" ] && [ "posters/$s.jpg" -nt "videos/$s.mp4" ] || ffmpeg -loglevel error -y -ss 1.6 -i "videos/$s.mp4" -frames:v 1 -vf scale=360:-2 -q:v 4 "posters/$s.jpg"
  [ -f "$D/shorts/episodes/$s/upload.txt" ] && cp "$D/shorts/episodes/$s/upload.txt" "descriptions/$s.txt"; done
node "$D/shorts/tools/econ_shorts_site.js" "$D" "$R"
git add -A
git diff --cached --quiet && { echo "econ-shorts: 바뀐 것 없음"; exit 0; }
new=$(git diff --cached --name-only -- videos | sed 's#videos/##;s#\.mp4##' | tr '\n' ' ')
git commit -qm "영상 갱신: ${new:-목록·설명문}

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01THnBKshMBaonFkfppsfpoc"
for t in 1 2 3 4; do git -c push.negotiate=true push -q origin main && { echo "econ-shorts: 푸시 완료 ($new)"; exit 0; }; sleep $((t*4)); git pull -q --rebase origin main || true; done
exit 1
