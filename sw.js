// Offline copy of the website. build.py fills in FILES: every file and the hash of its content.
// The page asks for the list (see page.js) and downloads the files; this worker serves them.
const FILES = {"apple-touch-icon.png":["9f4bfad35707",15689],"google-sans.woff":["e6fee530c4eb",199892],"icon-192.png":["0ef433d510f0",17069],"icon-512.png":["1d5bc4bf50d6",58156],"muscle/generated/day-1-upper-a-backdrop.webp":["a21456ffdaab",9904],"muscle/generated/day-1-upper-a-card.webp":["7189a6c9a72c",64326],"muscle/generated/day-1-upper-a-top-extended.webp":["a67ff740d6ea",72554],"muscle/generated/day-2-lower-a-backdrop.webp":["0e225d96a7f6",10398],"muscle/generated/day-2-lower-a-card.webp":["9dfb8eb3a502",72674],"muscle/generated/day-2-lower-a-top-extended.webp":["352b2644e153",77266],"muscle/generated/day-3-stretch-backdrop.webp":["4e4f261aebe8",9518],"muscle/generated/day-3-stretch-card-fit.webp":["aed7266ac32d",52382],"muscle/generated/day-3-stretch-top-extended.webp":["fbbc5c4e774f",63378],"muscle/generated/day-4-upper-b-backdrop.webp":["f9bf99624e3b",9964],"muscle/generated/day-4-upper-b-card.webp":["823a423b33e1",71110],"muscle/generated/day-4-upper-b-top-extended.webp":["71fec50f86a8",83962],"muscle/generated/day-5-lower-b-backdrop.webp":["95256b252402",9054],"muscle/generated/day-5-lower-b-card.webp":["82471591d290",70474],"muscle/generated/day-5-lower-b-top-extended.webp":["0f5e61d9eba3",82012],"muscle/generated/day-6-cardio-backdrop.webp":["e3889be54167",8864],"muscle/generated/day-6-cardio-card.webp":["6cad15398f48",45320],"muscle/generated/day-6-cardio-top-extended.webp":["310f31244221",55804],"muscle/generated/day-7-recovery-backdrop.webp":["159b435b90f7",8282],"muscle/generated/day-7-recovery-card.webp":["1d6e359a3e30",52120],"muscle/generated/day-7-recovery-top-extended.webp":["8e025c59507f",57976],"muscle/generated/section-bench-fly-approved.webp":["7ceb299bf209",59038],"muscle/generated/section-biceps-openai-focus.webp":["80b26489a3ed",31504],"muscle/generated/section-bss-gray-overlay-openai.webp":["383977e513ae",36742],"muscle/generated/section-calves-openai-focus-v2.webp":["677eaa99adff",41930],"muscle/generated/section-chest-openai-focus.webp":["f0c54fe31bb7",38810],"muscle/generated/section-crunch-openai.webp":["92db3293bdd6",97420],"muscle/generated/section-dead-bug-openai-focus.webp":["4b16fe8b1f2e",66838],"muscle/generated/section-goblet-gray-overlay-openai.webp":["297f9954ec4e",44976],"muscle/generated/section-hammer-approved.webp":["bdc5ff4fbc64",65442],"muscle/generated/section-incline-upper-chest.webp":["39904d7e8b8d",32886],"muscle/generated/section-lateral-openai-focus.webp":["07b434d6c1a9",34370],"muscle/generated/section-leg-raise-openai-focus.webp":["48db992908aa",44174],"muscle/generated/section-plank-openai-focus.webp":["68dd1581fb1a",34842],"muscle/generated/section-pullover-approved.webp":["590ee0543562",111866],"muscle/generated/section-rdl-gray-overlay-openai.webp":["da9dad19565e",48876],"muscle/generated/section-rear-delt-openai.webp":["b23eadefd7bc",107040],"muscle/generated/section-reverse-lunge-gray-overlay-openai.webp":["cc5590edd447",55656],"muscle/generated/section-row-openai-focus.webp":["c7fe77eef1e4",37316],"muscle/generated/section-shoulder-openai-focus.webp":["54d7c3fd8136",39942],"muscle/generated/section-single-leg-rdl-gray-overlay-openai.webp":["848b177cd8fd",46338],"muscle/generated/section-triceps-openai-focus.webp":["0ea5773828a8",51098],"routine/home-gym/arm-circles.jpg":["de11a7aaa41c",171657],"routine/home-gym/arm-circles.mp4":["afbf48b45196",611767],"routine/home-gym/bodyweight-hip-hinge.jpg":["bd387500c52b",164460],"routine/home-gym/bodyweight-hip-hinge.mp4":["0bfa2ecb56a4",1070215],"routine/home-gym/bodyweight-lunge-left.jpg":["f4fe3ef945db",156992],"routine/home-gym/bodyweight-lunge-left.mp4":["14aa452b3b81",1535115],"routine/home-gym/bodyweight-lunge.jpg":["1cb439ac1783",154510],"routine/home-gym/bodyweight-lunge.mp4":["70c7c895cb63",1444091],"routine/home-gym/bodyweight-squat.jpg":["8073d219ffb0",166465],"routine/home-gym/bodyweight-squat.mp4":["5e7231123765",1562818],"routine/home-gym/breathing.jpg":["d6ed2d1555af",203283],"routine/home-gym/breathing.mp4":["8a32a3ae1169",2917788],"routine/home-gym/cross-body-stretch-left.jpg":["1443bb51ee6f",194566],"routine/home-gym/cross-body-stretch-left.mp4":["a80c0b7273ed",724045],"routine/home-gym/cross-body-stretch.jpg":["c16d4e08c333",166447],"routine/home-gym/cross-body-stretch.mp4":["f253e717a106",922590],"routine/home-gym/downward-dog.jpg":["a221632734ba",113688],"routine/home-gym/downward-dog.mp4":["4873400571be",1012974],"routine/home-gym/jog-treadmill.jpg":["63894d4f0ffe",169877],"routine/home-gym/jog-treadmill.mp4":["f9b41280ac75",1182179],"routine/home-gym/knee-lifts.jpg":["27551173a53f",168468],"routine/home-gym/knee-lifts.mp4":["2fe56a504f8b",1265963],"routine/home-gym/lunge-to-downward-dog-left.jpg":["809627263d44",112208],"routine/home-gym/lunge-to-downward-dog-left.mp4":["500374dab2ab",1741285],"routine/home-gym/lunge-to-downward-dog.jpg":["b97a917e53fb",113090],"routine/home-gym/lunge-to-downward-dog.mp4":["d2da71a632e8",1575703],"routine/home-gym/side-bend-left.jpg":["8e542edc4515",191025],"routine/home-gym/side-bend-left.mp4":["c5ee3074050c",806428],"routine/home-gym/side-bend.jpg":["ad5aac93e600",175526],"routine/home-gym/side-bend.mp4":["c95003c5132a",860011],"routine/home-gym/single-leg-rdl-left.jpg":["36651cbc1cb7",171889],"routine/home-gym/single-leg-rdl-left.mp4":["e7ba89463b45",1518904],"routine/home-gym/upper-mobility.jpg":["86c752c460e9",122914],"routine/home-gym/upper-mobility.mp4":["c6cdff67d81a",1703544],"routine/home-gym/walk-treadmill.jpg":["69a7cc24cc9f",170544],"routine/home-gym/walk-treadmill.mp4":["da3acf9d3f0d",1309122],"routine/home-gym/walk.jpg":["61cb24231da1",150548],"routine/home-gym/walk.mp4":["b704397ad61d",1038835],"routine/home-gym/yoga-lunge-left.jpg":["281404d923a9",185393],"routine/home-gym/yoga-lunge-left.mp4":["6435b3237626",893521],"routine/home-gym/yoga-lunge.jpg":["da7e05c49bb0",165434],"routine/home-gym/yoga-lunge.mp4":["0a28dd6ece24",760223],"site.webmanifest":["cb689421eecb",625],"video/home-gym/barbell-bench-press.jpg":["9415a7cfaa6e",198797],"video/home-gym/barbell-bench-press.mp4":["6c90ecc930a0",1132694],"video/home-gym/barbell-squat.jpg":["062c8f074c79",163144],"video/home-gym/barbell-squat.mp4":["7a7ff826d8af",2585933],"video/home-gym/bent-over-row.jpg":["dc90c1eed0bc",154809],"video/home-gym/bent-over-row.mp4":["ff04fe5c0243",728815],"video/home-gym/biceps-curl.jpg":["755ba686040f",181616],"video/home-gym/biceps-curl.mp4":["0d13fe5986c3",901763],"video/home-gym/bulgarian-split-squat.jpg":["6a9d7b2d33d8",145695],"video/home-gym/bulgarian-split-squat.mp4":["d993102a4df4",1385228],"video/home-gym/calf-raise.jpg":["6b016d9f8dc4",106354],"video/home-gym/calf-raise.mp4":["d20e4c3a4187",1122439],"video/home-gym/db-pullover.jpg":["3b2063939e1d",186059],"video/home-gym/db-pullover.mp4":["a934482a0a4b",2116401],"video/home-gym/dead-bug.jpg":["59db7070b805",144342],"video/home-gym/dead-bug.mp4":["890e23686e11",1695927],"video/home-gym/downward-dog-exit.mp4":["e1a1872cfdde",2016671],"video/home-gym/dumbbell-bent-over-row.jpg":["01f25552d214",168295],"video/home-gym/dumbbell-bent-over-row.mp4":["9091acd78e47",1044743],"video/home-gym/floor-fly.jpg":["aca4f6da5286",168938],"video/home-gym/floor-fly.mp4":["2b9ae2cfac75",1434221],"video/home-gym/floor-press.jpg":["aeed46c573e8",183171],"video/home-gym/floor-press.mp4":["df831e9ec4a0",989510],"video/home-gym/goblet-squat.jpg":["e70d95135c5b",121023],"video/home-gym/goblet-squat.mp4":["51f715162424",2477766],"video/home-gym/hammer-curl.jpg":["6b50dd69bebc",167378],"video/home-gym/hammer-curl.mp4":["96ae5d0153be",787774],"video/home-gym/incline-dumbbell-press.jpg":["d40140c8bdb5",158797],"video/home-gym/incline-dumbbell-press.mp4":["eda58c153bdc",1658439],"video/home-gym/lateral-raise.jpg":["98143ff47ce4",177204],"video/home-gym/lateral-raise.mp4":["ccda211ef928",1439790],"video/home-gym/lying-leg-raise.jpg":["ddcc39e1b3ae",159877],"video/home-gym/lying-leg-raise.mp4":["a51c7e9142cc",1016176],"video/home-gym/one-arm-row.jpg":["64fdccbc3d55",170010],"video/home-gym/one-arm-row.mp4":["67b9875bceb6",919823],"video/home-gym/overhead-triceps-ext.jpg":["12784bde3100",163969],"video/home-gym/overhead-triceps-ext.mp4":["88370f3b5763",1136706],"video/home-gym/plank.jpg":["1a0cb2615530",141294],"video/home-gym/plank.mp4":["b8872a578b84",2728576],"video/home-gym/rdl.jpg":["1f9b1cbbdee6",129128],"video/home-gym/rdl.mp4":["652d5b8a9b23",1783790],"video/home-gym/rear-delt-fly.jpg":["d8b278bfdc62",132759],"video/home-gym/rear-delt-fly.mp4":["967d0616a946",1183932],"video/home-gym/reverse-lunge.jpg":["a40e3e7dddf1",132976],"video/home-gym/reverse-lunge.mp4":["bccf501b36c1",1044113],"video/home-gym/shoulder-press.jpg":["991b15d00e10",124234],"video/home-gym/shoulder-press.mp4":["3b7176c27d28",1010132],"video/home-gym/single-leg-rdl.jpg":["8f638dfd307e",147411],"video/home-gym/single-leg-rdl.mp4":["25ae51cfbb18",5676892],"video/home-gym/weighted-crunch.jpg":["2c9cfb912a1d",134586],"video/home-gym/weighted-crunch.mp4":["d5125ef199b0",928700]};
const SHELL = ["apple-touch-icon.png", "google-sans.woff", "icon-192.png", "icon-512.png", "site.webmanifest"];
const CACHE = 'uweightwork';
const BASE = new URL('./', self.location).href;
const PAGE = BASE + 'index.html';
const keyOf = path => BASE + path + '?h=' + FILES[path][0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const have = new Set((await cache.keys()).map(request => request.url));
    await Promise.all(SHELL.filter(path => !have.has(keyOf(path))).map(path => cache.add(keyOf(path))));
    const page = await fetch(BASE, {cache: 'no-cache'});
    if (!page.ok) throw new Error('page ' + page.status);
    await cache.put(PAGE, page);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const current = new Set([PAGE, ...Object.keys(FILES).map(keyOf)]);
    for (const request of await cache.keys()) if (!current.has(request.url)) await cache.delete(request);
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'files') event.ports[0].postMessage(Object.keys(FILES).map(path => [keyOf(path), FILES[path][1]]));
});

self.addEventListener('fetch', event => {
  const request = event.request, url = request.url.split(/[?#]/)[0];
  if (request.method !== 'GET' || !url.startsWith(BASE)) return;
  if (request.mode === 'navigate') {
    if (url === BASE || url === PAGE) event.respondWith(page(event));
    return;
  }
  const path = decodeURIComponent(url.slice(BASE.length));
  if (Object.hasOwn(FILES, path)) event.respondWith(file(request, keyOf(path)));
});

// The newest page when the connection answers quickly, else the saved one.
async function page(event) {
  const cache = await caches.open(CACHE);
  const fresh = fetch(BASE, {cache: 'no-cache'}).then(async response => {
    if (response.ok) await cache.put(PAGE, response.clone());
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  const saved = await cache.match(PAGE);
  if (!saved) return fresh;
  const late = new Promise(resolve => setTimeout(resolve, self.navigator.onLine === false ? 0 : 3000));
  const response = await Promise.race([fresh.catch(() => null), late]);
  return response?.ok ? response : saved;
}

// Safari asks for a video in byte ranges and only accepts a 206 answer.
async function file(request, key) {
  const saved = await (await caches.open(CACHE)).match(key);
  if (!saved) return fetch(request);
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!range || (!range[1] && !range[2])) return saved;
  const blob = await saved.blob(), size = blob.size;
  const start = range[1] ? +range[1] : Math.max(0, size - +range[2]);
  const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
  if (start > end) return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${size}`}});
  const type = saved.headers.get('Content-Type') || '';
  return new Response(blob.slice(start, end + 1, type), {status: 206, headers: {
    'Content-Type': type, 'Content-Length': String(end - start + 1),
    'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes'}});
}
