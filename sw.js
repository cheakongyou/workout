// Offline copy of the website. build.py fills in FILES: every file and the hash of its content.
// The page asks for the list (see page.js) and downloads the files; this worker serves them.
const FILES = {"apple-touch-icon.png":["9f4bfad35707",15689],"google-sans.woff":["e6fee530c4eb",199892],"icon-192.png":["0ef433d510f0",17069],"icon-512.png":["1d5bc4bf50d6",58156],"muscle/generated/day-1-upper-a-backdrop.webp":["a21456ffdaab",9904],"muscle/generated/day-1-upper-a-card.webp":["7189a6c9a72c",64326],"muscle/generated/day-1-upper-a-top-extended.webp":["a67ff740d6ea",72554],"muscle/generated/day-2-lower-a-backdrop.webp":["0e225d96a7f6",10398],"muscle/generated/day-2-lower-a-card.webp":["9dfb8eb3a502",72674],"muscle/generated/day-2-lower-a-top-extended.webp":["352b2644e153",77266],"muscle/generated/day-3-stretch-backdrop.webp":["4e4f261aebe8",9518],"muscle/generated/day-3-stretch-card-fit.webp":["aed7266ac32d",52382],"muscle/generated/day-3-stretch-top-extended.webp":["fbbc5c4e774f",63378],"muscle/generated/day-4-upper-b-backdrop.webp":["f9bf99624e3b",9964],"muscle/generated/day-4-upper-b-card.webp":["823a423b33e1",71110],"muscle/generated/day-4-upper-b-top-extended.webp":["71fec50f86a8",83962],"muscle/generated/day-5-lower-b-backdrop.webp":["95256b252402",9054],"muscle/generated/day-5-lower-b-card.webp":["82471591d290",70474],"muscle/generated/day-5-lower-b-top-extended.webp":["0f5e61d9eba3",82012],"muscle/generated/day-6-cardio-backdrop.webp":["e3889be54167",8864],"muscle/generated/day-6-cardio-card.webp":["6cad15398f48",45320],"muscle/generated/day-6-cardio-top-extended.webp":["310f31244221",55804],"muscle/generated/day-7-recovery-backdrop.webp":["159b435b90f7",8282],"muscle/generated/day-7-recovery-card.webp":["1d6e359a3e30",52120],"muscle/generated/day-7-recovery-top-extended.webp":["8e025c59507f",57976],"muscle/generated/section-bench-fly-approved.webp":["7ceb299bf209",59038],"muscle/generated/section-biceps-openai-focus.webp":["80b26489a3ed",31504],"muscle/generated/section-bss-gray-overlay-openai.webp":["383977e513ae",36742],"muscle/generated/section-calves-openai-focus-v2.webp":["677eaa99adff",41930],"muscle/generated/section-chest-openai-focus.webp":["f0c54fe31bb7",38810],"muscle/generated/section-crunch-openai.webp":["92db3293bdd6",97420],"muscle/generated/section-dead-bug-openai-focus.webp":["4b16fe8b1f2e",66838],"muscle/generated/section-goblet-gray-overlay-openai.webp":["297f9954ec4e",44976],"muscle/generated/section-hammer-approved.webp":["bdc5ff4fbc64",65442],"muscle/generated/section-incline-upper-chest.webp":["39904d7e8b8d",32886],"muscle/generated/section-lateral-openai-focus.webp":["07b434d6c1a9",34370],"muscle/generated/section-leg-raise-openai-focus.webp":["48db992908aa",44174],"muscle/generated/section-plank-openai-focus.webp":["68dd1581fb1a",34842],"muscle/generated/section-pullover-approved.webp":["590ee0543562",111866],"muscle/generated/section-rdl-gray-overlay-openai.webp":["da9dad19565e",48876],"muscle/generated/section-rear-delt-openai.webp":["b23eadefd7bc",107040],"muscle/generated/section-reverse-lunge-gray-overlay-openai.webp":["cc5590edd447",55656],"muscle/generated/section-row-openai-focus.webp":["c7fe77eef1e4",37316],"muscle/generated/section-shoulder-openai-focus.webp":["54d7c3fd8136",39942],"muscle/generated/section-single-leg-rdl-gray-overlay-openai.webp":["848b177cd8fd",46338],"muscle/generated/section-triceps-openai-focus.webp":["0ea5773828a8",51098],"routine/home-gym/arm-circles.jpg":["9af84a7a8c19",164492],"routine/home-gym/arm-circles.mp4":["1df5f40702b1",540840],"routine/home-gym/bodyweight-hip-hinge.jpg":["c70b1441a920",154842],"routine/home-gym/bodyweight-hip-hinge.mp4":["1fd8217a87b8",995877],"routine/home-gym/bodyweight-lunge-left.jpg":["f8044acc74d8",149302],"routine/home-gym/bodyweight-lunge-left.mp4":["a68cde64be14",1465088],"routine/home-gym/bodyweight-lunge.jpg":["efc183d510ca",146092],"routine/home-gym/bodyweight-lunge.mp4":["e831b45b158b",1436202],"routine/home-gym/bodyweight-squat.jpg":["297d3b703cec",157991],"routine/home-gym/bodyweight-squat.mp4":["0426d51a589a",1453434],"routine/home-gym/breathing.jpg":["d7a64d1ad687",187751],"routine/home-gym/breathing.mp4":["a34368285207",2883062],"routine/home-gym/cross-body-stretch-left.jpg":["1a49cb96dc00",179837],"routine/home-gym/cross-body-stretch-left.mp4":["63475f7ed3ba",710888],"routine/home-gym/cross-body-stretch.jpg":["16b01a28fcae",159641],"routine/home-gym/cross-body-stretch.mp4":["1269e5919eb8",797785],"routine/home-gym/downward-dog.jpg":["73767e046b70",109053],"routine/home-gym/downward-dog.mp4":["7e7121ef94a0",903813],"routine/home-gym/jog-treadmill.jpg":["46839b725d0e",201872],"routine/home-gym/jog-treadmill.mp4":["7dd727a5ad4f",1342034],"routine/home-gym/knee-lifts.jpg":["dc5c4c4b32e6",159070],"routine/home-gym/knee-lifts.mp4":["34122ece8657",1188096],"routine/home-gym/lunge-to-downward-dog-left.jpg":["412ffa25468b",141374],"routine/home-gym/lunge-to-downward-dog-left.mp4":["06c590988db4",2460677],"routine/home-gym/lunge-to-downward-dog.jpg":["89b65d8f04b9",141099],"routine/home-gym/lunge-to-downward-dog.mp4":["9ef10924cfa6",1863444],"routine/home-gym/side-bend-left.jpg":["f19667e892e5",175881],"routine/home-gym/side-bend-left.mp4":["d7333948ee33",784093],"routine/home-gym/side-bend.jpg":["c6a365264efe",169379],"routine/home-gym/side-bend.mp4":["f59ac09e7159",777150],"routine/home-gym/single-leg-rdl-left.jpg":["26c0c6f4a99b",158491],"routine/home-gym/single-leg-rdl-left.mp4":["4988993d1acd",1507565],"routine/home-gym/upper-mobility.jpg":["5459398ac800",151844],"routine/home-gym/upper-mobility.mp4":["c68f216e967d",1965158],"routine/home-gym/walk-treadmill.jpg":["ac5c5d293c88",201059],"routine/home-gym/walk-treadmill.mp4":["57bb5cf17f8c",1547322],"routine/home-gym/walk.jpg":["f80774247dd7",142447],"routine/home-gym/walk.mp4":["e65a1a080f79",985833],"routine/home-gym/yoga-lunge-left.jpg":["125a5ec0cd6f",170483],"routine/home-gym/yoga-lunge-left.mp4":["cad702e6b224",866979],"routine/home-gym/yoga-lunge.jpg":["37bf2f585444",159199],"routine/home-gym/yoga-lunge.mp4":["010dff7a9523",692570],"site.webmanifest":["5d59f558de87",625],"video/home-gym/barbell-bench-press.jpg":["8ef47f9f83d9",187097],"video/home-gym/barbell-bench-press.mp4":["bd068270787e",1139545],"video/home-gym/barbell-squat.jpg":["9ec5ccde04f1",157141],"video/home-gym/barbell-squat.mp4":["95d48a7b48bc",1981007],"video/home-gym/bent-over-row.jpg":["58d64c04978a",145309],"video/home-gym/bent-over-row.mp4":["0dad9ba9aa9c",781075],"video/home-gym/biceps-curl.jpg":["c5722b864fe3",172083],"video/home-gym/biceps-curl.mp4":["0b3fa3e2cadf",898742],"video/home-gym/bulgarian-split-squat.jpg":["ee3c7a3f2eec",141494],"video/home-gym/bulgarian-split-squat.mp4":["5962dc73607b",1083318],"video/home-gym/calf-raise.jpg":["6b016d9f8dc4",106354],"video/home-gym/calf-raise.mp4":["d20e4c3a4187",1122439],"video/home-gym/db-pullover.jpg":["3b2063939e1d",186059],"video/home-gym/db-pullover.mp4":["a934482a0a4b",2116401],"video/home-gym/dead-bug.jpg":["59db7070b805",144342],"video/home-gym/dead-bug.mp4":["890e23686e11",1695927],"video/home-gym/downward-dog-exit.mp4":["ffb68697e7c5",1683847],"video/home-gym/dumbbell-bent-over-row.jpg":["01f25552d214",168295],"video/home-gym/dumbbell-bent-over-row.mp4":["9091acd78e47",1044743],"video/home-gym/floor-fly.jpg":["aca4f6da5286",168938],"video/home-gym/floor-fly.mp4":["2b9ae2cfac75",1434221],"video/home-gym/floor-press.jpg":["aeed46c573e8",183171],"video/home-gym/floor-press.mp4":["df831e9ec4a0",989510],"video/home-gym/goblet-squat.jpg":["e70d95135c5b",121023],"video/home-gym/goblet-squat.mp4":["51f715162424",2477766],"video/home-gym/hammer-curl.jpg":["d2f430898227",157735],"video/home-gym/hammer-curl.mp4":["33d2985e0766",770406],"video/home-gym/incline-dumbbell-press.jpg":["758ab17ff6cf",155095],"video/home-gym/incline-dumbbell-press.mp4":["9f340acee3cf",1418569],"video/home-gym/lateral-raise.jpg":["9f34bcd1fc08",172474],"video/home-gym/lateral-raise.mp4":["10688202a080",1023623],"video/home-gym/lying-leg-raise.jpg":["0a90f84ab042",153858],"video/home-gym/lying-leg-raise.mp4":["296e431771ed",1078695],"video/home-gym/one-arm-row.jpg":["64fdccbc3d55",170010],"video/home-gym/one-arm-row.mp4":["67b9875bceb6",919823],"video/home-gym/overhead-triceps-ext.jpg":["9f1cc2c07df9",154452],"video/home-gym/overhead-triceps-ext.mp4":["4b9ee72a68d7",1106344],"video/home-gym/plank.jpg":["1a0cb2615530",141294],"video/home-gym/plank.mp4":["b8872a578b84",2728576],"video/home-gym/rdl.jpg":["317896209f5c",126303],"video/home-gym/rdl.mp4":["9ca1b596d75f",1876445],"video/home-gym/rear-delt-fly.jpg":["ac4092df29d6",171102],"video/home-gym/rear-delt-fly.mp4":["147a422fbd84",1156474],"video/home-gym/reverse-lunge.jpg":["3455d2bc33e0",127967],"video/home-gym/reverse-lunge.mp4":["3c8a6b971542",1053779],"video/home-gym/shoulder-press.jpg":["814185e298fe",155044],"video/home-gym/shoulder-press.mp4":["a30457bf895a",960198],"video/home-gym/single-leg-rdl.jpg":["fba287e7cb84",142405],"video/home-gym/single-leg-rdl.mp4":["5536cb8cd49c",4342952],"video/home-gym/weighted-crunch.jpg":["2c9cfb912a1d",134586],"video/home-gym/weighted-crunch.mp4":["d5125ef199b0",928700]};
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

// The saved page at once, so opening never waits for the connection. The newest page is fetched
// behind it and shows the next time the app is opened.
async function page(event) {
  const cache = await caches.open(CACHE);
  const fresh = fetch(BASE, {cache: 'no-cache'}).then(async response => {
    if (response.ok) await cache.put(PAGE, response.clone());
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  const saved = await cache.match(PAGE);
  return saved ? logoFirst(saved) : fresh;
}

// The phone draws nothing while it reads the scripts of the page. The part up to the opening logo
// is handed over first and the rest a moment later, so the logo is on the screen meanwhile.
async function logoFirst(saved) {
  const plain = saved.clone();
  try {
    const bytes = new Uint8Array(await saved.arrayBuffer()), mark = '</style><i></i></div>';
    const at = new TextDecoder('latin1').decode(bytes.subarray(0, 200000)).indexOf(mark);
    if (at < 0) return plain;
    const cut = at + mark.length;
    return new Response(new ReadableStream({
      async start(page) {
        page.enqueue(bytes.slice(0, cut));
        await new Promise(resolve => setTimeout(resolve, 90));
        page.enqueue(bytes.slice(cut));
        page.close();
      }
    }), {headers: {'Content-Type': 'text/html; charset=utf-8'}});
  } catch { return plain; }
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
