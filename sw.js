/* studio-hangul · ハングルマスター v7.2 — service worker
   caches (app prefix hm- only):
     hm-shell-v7.2    app shell + content JSON + icons (Google Input Tools 手書き判定 入り)
     hm-p1-media-v1   Part 1 audio (72) + watercolor pronunciation art (16 WebP)
     hm-p2-audio-v1   Part 2 audio (Day 15–23)
     hm-p3-audio-v1   Part 3 audio (Day 24–36)
     hm-p4-audio-v1   Part 4 audio (Day 37–49)
   Google Input Tools handwriting API (inputtools.google.com) is never cached:
   it is cross-origin POST and passes straight through to the network.
   Required files (shell + Part 1 media) abort the install when any fetch fails. */
const PREFIX = 'hm-';
const CACHE_SHELL = 'hm-shell-v7.2';
const CACHE_P1 = 'hm-p1-media-v1';
const PART_CACHES = { 2: 'hm-p2-audio-v1', 3: 'hm-p3-audio-v1', 4: 'hm-p4-audio-v1' };
const KNOWN = [CACHE_SHELL, CACHE_P1, PART_CACHES[2], PART_CACHES[3], PART_CACHES[4]];

const CORE = [
  './',
  './index.html',
  './manifest.json',
  './content/part1.json',
  './content/part2.json',
  './content/part3.json',
  './content/part4.json',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

const P1_MEDIA = [
  './audio/a.mp3',
  './audio/eo.mp3',
  './audio/o.mp3',
  './audio/u.mp3',
  './audio/eu.mp3',
  './audio/i.mp3',
  './audio/ya.mp3',
  './audio/yeo.mp3',
  './audio/yo.mp3',
  './audio/yu.mp3',
  './audio/ga.mp3',
  './audio/na.mp3',
  './audio/da.mp3',
  './audio/ra.mp3',
  './audio/gagu.mp3',
  './audio/gudu.mp3',
  './audio/ma.mp3',
  './audio/ba.mp3',
  './audio/sa.mp3',
  './audio/eomeoni.mp3',
  './audio/banana.mp3',
  './audio/ja.mp3',
  './audio/cha.mp3',
  './audio/ka.mp3',
  './audio/saja.mp3',
  './audio/moja.mp3',
  './audio/ta.mp3',
  './audio/pa.mp3',
  './audio/ha.mp3',
  './audio/chijeu.mp3',
  './audio/keopi.mp3',
  './audio/kka.mp3',
  './audio/tta.mp3',
  './audio/ppa.mp3',
  './audio/ssa.mp3',
  './audio/jja.mp3',
  './audio/oppa.mp3',
  './audio/ae.mp3',
  './audio/yae.mp3',
  './audio/e.mp3',
  './audio/ye.mp3',
  './audio/gae.mp3',
  './audio/wa.mp3',
  './audio/wae.mp3',
  './audio/wo.mp3',
  './audio/wi.mp3',
  './audio/ui.mp3',
  './audio/hoesa.mp3',
  './audio/gim.mp3',
  './audio/nun.mp3',
  './audio/bang.mp3',
  './audio/mul.mp3',
  './audio/guk.mp3',
  './audio/god.mp3',
  './audio/bap.mp3',
  './audio/kkot.mp3',
  './audio/kkoti.mp3',
  './audio/ot.mp3',
  './audio/osi.mp3',
  './audio/nat.mp3',
  './audio/itda.mp3',
  './audio/eopseoyo.mp3',
  './audio/sireoyo.mp3',
  './audio/gwaenchanayo.mp3',
  './audio/anjayo.mp3',
  './audio/ilgeoyo.mp3',
  './audio/neolbeoyo.mp3',
  './audio/salm.mp3',
  './audio/yeohaeng.mp3',
  './audio/gonghang.mp3',
  './audio/gimbap.mp3',
  './audio/hakgyo.mp3',
  './assets/pron/cons-alveolar.webp',
  './assets/pron/cons-back.webp',
  './assets/pron/cons-flap.webp',
  './assets/pron/cons-hiss.webp',
  './assets/pron/cons-lips.webp',
  './assets/pron/cons-open.webp',
  './assets/pron/vowel-a.webp',
  './assets/pron/vowel-eo.webp',
  './assets/pron/vowel-eu.webp',
  './assets/pron/vowel-i.webp',
  './assets/pron/vowel-o.webp',
  './assets/pron/vowel-u.webp',
  './assets/pron/vowel-ya.webp',
  './assets/pron/vowel-yeo.webp',
  './assets/pron/vowel-yo.webp',
  './assets/pron/vowel-yu.webp'
];

const PART_AUDIO = {
  2: [
  './audio/p2/d15-d01.mp3',
  './audio/p2/d15-d02.mp3',
  './audio/p2/d15-d03.mp3',
  './audio/p2/d15-d04.mp3',
  './audio/p2/d15-d05.mp3',
  './audio/p2/d15-d06.mp3',
  './audio/p2/d15-d07.mp3',
  './audio/p2/d15-d08.mp3',
  './audio/p2/d15-e01.mp3',
  './audio/p2/d15-e02.mp3',
  './audio/p2/d15-e03.mp3',
  './audio/p2/d15-e04.mp3',
  './audio/p2/d15-e05.mp3',
  './audio/p2/d15-e06.mp3',
  './audio/p2/d15-x01.mp3',
  './audio/p2/d15-x02.mp3',
  './audio/p2/d16-d01.mp3',
  './audio/p2/d16-d02.mp3',
  './audio/p2/d16-d03.mp3',
  './audio/p2/d16-d04.mp3',
  './audio/p2/d16-d05.mp3',
  './audio/p2/d16-d06.mp3',
  './audio/p2/d16-d07.mp3',
  './audio/p2/d16-d08.mp3',
  './audio/p2/d16-e01.mp3',
  './audio/p2/d16-e02.mp3',
  './audio/p2/d16-e03.mp3',
  './audio/p2/d16-e04.mp3',
  './audio/p2/d16-e05.mp3',
  './audio/p2/d16-e06.mp3',
  './audio/p2/d16-x01.mp3',
  './audio/p2/d16-x02.mp3',
  './audio/p2/d17-d01.mp3',
  './audio/p2/d17-d02.mp3',
  './audio/p2/d17-d03.mp3',
  './audio/p2/d17-d04.mp3',
  './audio/p2/d17-d05.mp3',
  './audio/p2/d17-d06.mp3',
  './audio/p2/d17-d07.mp3',
  './audio/p2/d17-d08.mp3',
  './audio/p2/d17-e01.mp3',
  './audio/p2/d17-e02.mp3',
  './audio/p2/d17-e03.mp3',
  './audio/p2/d17-e04.mp3',
  './audio/p2/d17-e05.mp3',
  './audio/p2/d17-e06.mp3',
  './audio/p2/d17-x01.mp3',
  './audio/p2/d17-x02.mp3',
  './audio/p2/d18-d01.mp3',
  './audio/p2/d18-d02.mp3',
  './audio/p2/d18-d03.mp3',
  './audio/p2/d18-d04.mp3',
  './audio/p2/d18-d05.mp3',
  './audio/p2/d18-d06.mp3',
  './audio/p2/d18-d07.mp3',
  './audio/p2/d18-d08.mp3',
  './audio/p2/d18-e01.mp3',
  './audio/p2/d18-e02.mp3',
  './audio/p2/d18-e03.mp3',
  './audio/p2/d18-e04.mp3',
  './audio/p2/d18-e05.mp3',
  './audio/p2/d18-e06.mp3',
  './audio/p2/d18-x01.mp3',
  './audio/p2/d18-x02.mp3',
  './audio/p2/d19-d01.mp3',
  './audio/p2/d19-d02.mp3',
  './audio/p2/d19-d03.mp3',
  './audio/p2/d19-d04.mp3',
  './audio/p2/d19-d05.mp3',
  './audio/p2/d19-d06.mp3',
  './audio/p2/d19-d07.mp3',
  './audio/p2/d19-d08.mp3',
  './audio/p2/d19-e01.mp3',
  './audio/p2/d19-e02.mp3',
  './audio/p2/d19-e03.mp3',
  './audio/p2/d19-e04.mp3',
  './audio/p2/d19-e05.mp3',
  './audio/p2/d19-e06.mp3',
  './audio/p2/d19-x01.mp3',
  './audio/p2/d19-x02.mp3',
  './audio/p2/d20-d01.mp3',
  './audio/p2/d20-d02.mp3',
  './audio/p2/d20-d03.mp3',
  './audio/p2/d20-d04.mp3',
  './audio/p2/d20-d05.mp3',
  './audio/p2/d20-d06.mp3',
  './audio/p2/d20-d07.mp3',
  './audio/p2/d20-d08.mp3',
  './audio/p2/d20-e01.mp3',
  './audio/p2/d20-e02.mp3',
  './audio/p2/d20-e03.mp3',
  './audio/p2/d20-e04.mp3',
  './audio/p2/d20-e05.mp3',
  './audio/p2/d20-e06.mp3',
  './audio/p2/d20-x01.mp3',
  './audio/p2/d20-x02.mp3',
  './audio/p2/d21-d01.mp3',
  './audio/p2/d21-d02.mp3',
  './audio/p2/d21-d03.mp3',
  './audio/p2/d21-d04.mp3',
  './audio/p2/d21-d05.mp3',
  './audio/p2/d21-d06.mp3',
  './audio/p2/d21-d07.mp3',
  './audio/p2/d21-d08.mp3',
  './audio/p2/d21-e01.mp3',
  './audio/p2/d21-e02.mp3',
  './audio/p2/d21-e03.mp3',
  './audio/p2/d21-e04.mp3',
  './audio/p2/d21-e05.mp3',
  './audio/p2/d21-e06.mp3',
  './audio/p2/d21-x01.mp3',
  './audio/p2/d21-x02.mp3',
  './audio/p2/d22-d01.mp3',
  './audio/p2/d22-d02.mp3',
  './audio/p2/d22-d03.mp3',
  './audio/p2/d22-d04.mp3',
  './audio/p2/d22-d05.mp3',
  './audio/p2/d22-d06.mp3',
  './audio/p2/d22-d07.mp3',
  './audio/p2/d22-d08.mp3',
  './audio/p2/d22-e01.mp3',
  './audio/p2/d22-e02.mp3',
  './audio/p2/d22-e03.mp3',
  './audio/p2/d22-e04.mp3',
  './audio/p2/d22-e05.mp3',
  './audio/p2/d22-e06.mp3',
  './audio/p2/d22-x01.mp3',
  './audio/p2/d22-x02.mp3',
  './audio/p2/d23-d01.mp3',
  './audio/p2/d23-d02.mp3',
  './audio/p2/d23-d03.mp3',
  './audio/p2/d23-d04.mp3',
  './audio/p2/d23-d05.mp3',
  './audio/p2/d23-d06.mp3',
  './audio/p2/d23-d07.mp3',
  './audio/p2/d23-d08.mp3',
  './audio/p2/d23-e01.mp3',
  './audio/p2/d23-e02.mp3',
  './audio/p2/d23-e03.mp3',
  './audio/p2/d23-e04.mp3',
  './audio/p2/d23-e05.mp3',
  './audio/p2/d23-e06.mp3',
  './audio/p2/d23-x01.mp3',
  './audio/p2/d23-x02.mp3'
  ],
  3: [
  './audio/p3/d24-d01.mp3',
  './audio/p3/d24-d02.mp3',
  './audio/p3/d24-d03.mp3',
  './audio/p3/d24-d04.mp3',
  './audio/p3/d24-d05.mp3',
  './audio/p3/d24-d06.mp3',
  './audio/p3/d24-d07.mp3',
  './audio/p3/d24-d08.mp3',
  './audio/p3/d24-e01.mp3',
  './audio/p3/d24-e02.mp3',
  './audio/p3/d24-e03.mp3',
  './audio/p3/d24-e04.mp3',
  './audio/p3/d24-e05.mp3',
  './audio/p3/d24-e06.mp3',
  './audio/p3/d24-x01.mp3',
  './audio/p3/d24-x02.mp3',
  './audio/p3/d25-d01.mp3',
  './audio/p3/d25-d02.mp3',
  './audio/p3/d25-d03.mp3',
  './audio/p3/d25-d04.mp3',
  './audio/p3/d25-d05.mp3',
  './audio/p3/d25-d06.mp3',
  './audio/p3/d25-d07.mp3',
  './audio/p3/d25-d08.mp3',
  './audio/p3/d25-e01.mp3',
  './audio/p3/d25-e02.mp3',
  './audio/p3/d25-e03.mp3',
  './audio/p3/d25-e04.mp3',
  './audio/p3/d25-e05.mp3',
  './audio/p3/d25-e06.mp3',
  './audio/p3/d25-x01.mp3',
  './audio/p3/d25-x02.mp3',
  './audio/p3/d26-d01.mp3',
  './audio/p3/d26-d02.mp3',
  './audio/p3/d26-d03.mp3',
  './audio/p3/d26-d04.mp3',
  './audio/p3/d26-d05.mp3',
  './audio/p3/d26-d06.mp3',
  './audio/p3/d26-d07.mp3',
  './audio/p3/d26-d08.mp3',
  './audio/p3/d26-e01.mp3',
  './audio/p3/d26-e02.mp3',
  './audio/p3/d26-e03.mp3',
  './audio/p3/d26-e04.mp3',
  './audio/p3/d26-e05.mp3',
  './audio/p3/d26-e06.mp3',
  './audio/p3/d26-x01.mp3',
  './audio/p3/d26-x02.mp3',
  './audio/p3/d27-d01.mp3',
  './audio/p3/d27-d02.mp3',
  './audio/p3/d27-d03.mp3',
  './audio/p3/d27-d04.mp3',
  './audio/p3/d27-d05.mp3',
  './audio/p3/d27-d06.mp3',
  './audio/p3/d27-d07.mp3',
  './audio/p3/d27-d08.mp3',
  './audio/p3/d27-e01.mp3',
  './audio/p3/d27-e02.mp3',
  './audio/p3/d27-e03.mp3',
  './audio/p3/d27-e04.mp3',
  './audio/p3/d27-e05.mp3',
  './audio/p3/d27-e06.mp3',
  './audio/p3/d27-x01.mp3',
  './audio/p3/d27-x02.mp3',
  './audio/p3/d28-d01.mp3',
  './audio/p3/d28-d02.mp3',
  './audio/p3/d28-d03.mp3',
  './audio/p3/d28-d04.mp3',
  './audio/p3/d28-d05.mp3',
  './audio/p3/d28-d06.mp3',
  './audio/p3/d28-d07.mp3',
  './audio/p3/d28-d08.mp3',
  './audio/p3/d28-e01.mp3',
  './audio/p3/d28-e02.mp3',
  './audio/p3/d28-e03.mp3',
  './audio/p3/d28-e04.mp3',
  './audio/p3/d28-e05.mp3',
  './audio/p3/d28-e06.mp3',
  './audio/p3/d28-x01.mp3',
  './audio/p3/d28-x02.mp3',
  './audio/p3/d29-d01.mp3',
  './audio/p3/d29-d02.mp3',
  './audio/p3/d29-d03.mp3',
  './audio/p3/d29-d04.mp3',
  './audio/p3/d29-d05.mp3',
  './audio/p3/d29-d06.mp3',
  './audio/p3/d29-d07.mp3',
  './audio/p3/d29-d08.mp3',
  './audio/p3/d29-e01.mp3',
  './audio/p3/d29-e02.mp3',
  './audio/p3/d29-e03.mp3',
  './audio/p3/d29-e04.mp3',
  './audio/p3/d29-e05.mp3',
  './audio/p3/d29-e06.mp3',
  './audio/p3/d29-x01.mp3',
  './audio/p3/d29-x02.mp3',
  './audio/p3/d30-d01.mp3',
  './audio/p3/d30-d02.mp3',
  './audio/p3/d30-d03.mp3',
  './audio/p3/d30-d04.mp3',
  './audio/p3/d30-d05.mp3',
  './audio/p3/d30-d06.mp3',
  './audio/p3/d30-d07.mp3',
  './audio/p3/d30-d08.mp3',
  './audio/p3/d30-e01.mp3',
  './audio/p3/d30-e02.mp3',
  './audio/p3/d30-e03.mp3',
  './audio/p3/d30-e04.mp3',
  './audio/p3/d30-e05.mp3',
  './audio/p3/d30-e06.mp3',
  './audio/p3/d30-x01.mp3',
  './audio/p3/d30-x02.mp3',
  './audio/p3/d31-d01.mp3',
  './audio/p3/d31-d02.mp3',
  './audio/p3/d31-d03.mp3',
  './audio/p3/d31-d04.mp3',
  './audio/p3/d31-d05.mp3',
  './audio/p3/d31-d06.mp3',
  './audio/p3/d31-d07.mp3',
  './audio/p3/d31-d08.mp3',
  './audio/p3/d31-e01.mp3',
  './audio/p3/d31-e02.mp3',
  './audio/p3/d31-e03.mp3',
  './audio/p3/d31-e04.mp3',
  './audio/p3/d31-e05.mp3',
  './audio/p3/d31-e06.mp3',
  './audio/p3/d31-x01.mp3',
  './audio/p3/d31-x02.mp3',
  './audio/p3/d32-d01.mp3',
  './audio/p3/d32-d02.mp3',
  './audio/p3/d32-d03.mp3',
  './audio/p3/d32-d04.mp3',
  './audio/p3/d32-d05.mp3',
  './audio/p3/d32-d06.mp3',
  './audio/p3/d32-d07.mp3',
  './audio/p3/d32-d08.mp3',
  './audio/p3/d32-e01.mp3',
  './audio/p3/d32-e02.mp3',
  './audio/p3/d32-e03.mp3',
  './audio/p3/d32-e04.mp3',
  './audio/p3/d32-e05.mp3',
  './audio/p3/d32-e06.mp3',
  './audio/p3/d32-x01.mp3',
  './audio/p3/d32-x02.mp3',
  './audio/p3/d33-d01.mp3',
  './audio/p3/d33-d02.mp3',
  './audio/p3/d33-d03.mp3',
  './audio/p3/d33-d04.mp3',
  './audio/p3/d33-d05.mp3',
  './audio/p3/d33-d06.mp3',
  './audio/p3/d33-d07.mp3',
  './audio/p3/d33-d08.mp3',
  './audio/p3/d33-e01.mp3',
  './audio/p3/d33-e02.mp3',
  './audio/p3/d33-e03.mp3',
  './audio/p3/d33-e04.mp3',
  './audio/p3/d33-e05.mp3',
  './audio/p3/d33-e06.mp3',
  './audio/p3/d33-x01.mp3',
  './audio/p3/d33-x02.mp3',
  './audio/p3/d34-d01.mp3',
  './audio/p3/d34-d02.mp3',
  './audio/p3/d34-d03.mp3',
  './audio/p3/d34-d04.mp3',
  './audio/p3/d34-d05.mp3',
  './audio/p3/d34-d06.mp3',
  './audio/p3/d34-d07.mp3',
  './audio/p3/d34-d08.mp3',
  './audio/p3/d34-e01.mp3',
  './audio/p3/d34-e02.mp3',
  './audio/p3/d34-e03.mp3',
  './audio/p3/d34-e04.mp3',
  './audio/p3/d34-e05.mp3',
  './audio/p3/d34-e06.mp3',
  './audio/p3/d34-x01.mp3',
  './audio/p3/d34-x02.mp3',
  './audio/p3/d35-d01.mp3',
  './audio/p3/d35-d02.mp3',
  './audio/p3/d35-d03.mp3',
  './audio/p3/d35-d04.mp3',
  './audio/p3/d35-d05.mp3',
  './audio/p3/d35-d06.mp3',
  './audio/p3/d35-d07.mp3',
  './audio/p3/d35-d08.mp3',
  './audio/p3/d35-e01.mp3',
  './audio/p3/d35-e02.mp3',
  './audio/p3/d35-e03.mp3',
  './audio/p3/d35-e04.mp3',
  './audio/p3/d35-e05.mp3',
  './audio/p3/d35-e06.mp3',
  './audio/p3/d35-x01.mp3',
  './audio/p3/d35-x02.mp3',
  './audio/p3/d36-d01.mp3',
  './audio/p3/d36-d02.mp3',
  './audio/p3/d36-d03.mp3',
  './audio/p3/d36-d04.mp3',
  './audio/p3/d36-d05.mp3',
  './audio/p3/d36-d06.mp3',
  './audio/p3/d36-d07.mp3',
  './audio/p3/d36-d08.mp3',
  './audio/p3/d36-e01.mp3',
  './audio/p3/d36-e02.mp3',
  './audio/p3/d36-e03.mp3',
  './audio/p3/d36-e04.mp3',
  './audio/p3/d36-e05.mp3',
  './audio/p3/d36-e06.mp3',
  './audio/p3/d36-x01.mp3',
  './audio/p3/d36-x02.mp3'
  ],
  4: [
  './audio/p4/d37-d01.mp3',
  './audio/p4/d37-d02.mp3',
  './audio/p4/d37-d03.mp3',
  './audio/p4/d37-d04.mp3',
  './audio/p4/d37-d05.mp3',
  './audio/p4/d37-d06.mp3',
  './audio/p4/d37-d07.mp3',
  './audio/p4/d37-d08.mp3',
  './audio/p4/d37-e01.mp3',
  './audio/p4/d37-e02.mp3',
  './audio/p4/d37-e03.mp3',
  './audio/p4/d37-e04.mp3',
  './audio/p4/d37-e05.mp3',
  './audio/p4/d37-e06.mp3',
  './audio/p4/d37-x01.mp3',
  './audio/p4/d37-x02.mp3',
  './audio/p4/d38-d01.mp3',
  './audio/p4/d38-d02.mp3',
  './audio/p4/d38-d03.mp3',
  './audio/p4/d38-d04.mp3',
  './audio/p4/d38-d05.mp3',
  './audio/p4/d38-d06.mp3',
  './audio/p4/d38-d07.mp3',
  './audio/p4/d38-d08.mp3',
  './audio/p4/d38-e01.mp3',
  './audio/p4/d38-e02.mp3',
  './audio/p4/d38-e03.mp3',
  './audio/p4/d38-e04.mp3',
  './audio/p4/d38-e05.mp3',
  './audio/p4/d38-e06.mp3',
  './audio/p4/d38-x01.mp3',
  './audio/p4/d38-x02.mp3',
  './audio/p4/d39-d01.mp3',
  './audio/p4/d39-d02.mp3',
  './audio/p4/d39-d03.mp3',
  './audio/p4/d39-d04.mp3',
  './audio/p4/d39-d05.mp3',
  './audio/p4/d39-d06.mp3',
  './audio/p4/d39-d07.mp3',
  './audio/p4/d39-d08.mp3',
  './audio/p4/d39-e01.mp3',
  './audio/p4/d39-e02.mp3',
  './audio/p4/d39-e03.mp3',
  './audio/p4/d39-e04.mp3',
  './audio/p4/d39-e05.mp3',
  './audio/p4/d39-e06.mp3',
  './audio/p4/d39-x01.mp3',
  './audio/p4/d39-x02.mp3',
  './audio/p4/d40-d01.mp3',
  './audio/p4/d40-d02.mp3',
  './audio/p4/d40-d03.mp3',
  './audio/p4/d40-d04.mp3',
  './audio/p4/d40-d05.mp3',
  './audio/p4/d40-d06.mp3',
  './audio/p4/d40-d07.mp3',
  './audio/p4/d40-d08.mp3',
  './audio/p4/d40-e01.mp3',
  './audio/p4/d40-e02.mp3',
  './audio/p4/d40-e03.mp3',
  './audio/p4/d40-e04.mp3',
  './audio/p4/d40-e05.mp3',
  './audio/p4/d40-e06.mp3',
  './audio/p4/d40-x01.mp3',
  './audio/p4/d40-x02.mp3',
  './audio/p4/d41-d01.mp3',
  './audio/p4/d41-d02.mp3',
  './audio/p4/d41-d03.mp3',
  './audio/p4/d41-d04.mp3',
  './audio/p4/d41-d05.mp3',
  './audio/p4/d41-d06.mp3',
  './audio/p4/d41-d07.mp3',
  './audio/p4/d41-d08.mp3',
  './audio/p4/d41-e01.mp3',
  './audio/p4/d41-e02.mp3',
  './audio/p4/d41-e03.mp3',
  './audio/p4/d41-e04.mp3',
  './audio/p4/d41-e05.mp3',
  './audio/p4/d41-e06.mp3',
  './audio/p4/d41-x01.mp3',
  './audio/p4/d41-x02.mp3',
  './audio/p4/d42-d01.mp3',
  './audio/p4/d42-d02.mp3',
  './audio/p4/d42-d03.mp3',
  './audio/p4/d42-d04.mp3',
  './audio/p4/d42-d05.mp3',
  './audio/p4/d42-d06.mp3',
  './audio/p4/d42-d07.mp3',
  './audio/p4/d42-d08.mp3',
  './audio/p4/d42-e01.mp3',
  './audio/p4/d42-e02.mp3',
  './audio/p4/d42-e03.mp3',
  './audio/p4/d42-e04.mp3',
  './audio/p4/d42-e05.mp3',
  './audio/p4/d42-e06.mp3',
  './audio/p4/d42-x01.mp3',
  './audio/p4/d42-x02.mp3',
  './audio/p4/d43-d01.mp3',
  './audio/p4/d43-d02.mp3',
  './audio/p4/d43-d03.mp3',
  './audio/p4/d43-d04.mp3',
  './audio/p4/d43-d05.mp3',
  './audio/p4/d43-d06.mp3',
  './audio/p4/d43-d07.mp3',
  './audio/p4/d43-d08.mp3',
  './audio/p4/d43-e01.mp3',
  './audio/p4/d43-e02.mp3',
  './audio/p4/d43-e03.mp3',
  './audio/p4/d43-e04.mp3',
  './audio/p4/d43-e05.mp3',
  './audio/p4/d43-e06.mp3',
  './audio/p4/d43-x01.mp3',
  './audio/p4/d43-x02.mp3',
  './audio/p4/d44-d01.mp3',
  './audio/p4/d44-d02.mp3',
  './audio/p4/d44-d03.mp3',
  './audio/p4/d44-d04.mp3',
  './audio/p4/d44-d05.mp3',
  './audio/p4/d44-d06.mp3',
  './audio/p4/d44-d07.mp3',
  './audio/p4/d44-d08.mp3',
  './audio/p4/d44-e01.mp3',
  './audio/p4/d44-e02.mp3',
  './audio/p4/d44-e03.mp3',
  './audio/p4/d44-e04.mp3',
  './audio/p4/d44-e05.mp3',
  './audio/p4/d44-e06.mp3',
  './audio/p4/d44-x01.mp3',
  './audio/p4/d44-x02.mp3',
  './audio/p4/d45-d01.mp3',
  './audio/p4/d45-d02.mp3',
  './audio/p4/d45-d03.mp3',
  './audio/p4/d45-d04.mp3',
  './audio/p4/d45-d05.mp3',
  './audio/p4/d45-d06.mp3',
  './audio/p4/d45-d07.mp3',
  './audio/p4/d45-d08.mp3',
  './audio/p4/d45-e01.mp3',
  './audio/p4/d45-e02.mp3',
  './audio/p4/d45-e03.mp3',
  './audio/p4/d45-e04.mp3',
  './audio/p4/d45-e05.mp3',
  './audio/p4/d45-e06.mp3',
  './audio/p4/d45-x01.mp3',
  './audio/p4/d45-x02.mp3',
  './audio/p4/d46-d01.mp3',
  './audio/p4/d46-d02.mp3',
  './audio/p4/d46-d03.mp3',
  './audio/p4/d46-d04.mp3',
  './audio/p4/d46-d05.mp3',
  './audio/p4/d46-d06.mp3',
  './audio/p4/d46-d07.mp3',
  './audio/p4/d46-d08.mp3',
  './audio/p4/d46-e01.mp3',
  './audio/p4/d46-e02.mp3',
  './audio/p4/d46-e03.mp3',
  './audio/p4/d46-e04.mp3',
  './audio/p4/d46-e05.mp3',
  './audio/p4/d46-e06.mp3',
  './audio/p4/d46-x01.mp3',
  './audio/p4/d46-x02.mp3',
  './audio/p4/d47-d01.mp3',
  './audio/p4/d47-d02.mp3',
  './audio/p4/d47-d03.mp3',
  './audio/p4/d47-d04.mp3',
  './audio/p4/d47-d05.mp3',
  './audio/p4/d47-d06.mp3',
  './audio/p4/d47-d07.mp3',
  './audio/p4/d47-d08.mp3',
  './audio/p4/d47-e01.mp3',
  './audio/p4/d47-e02.mp3',
  './audio/p4/d47-e03.mp3',
  './audio/p4/d47-e04.mp3',
  './audio/p4/d47-e05.mp3',
  './audio/p4/d47-e06.mp3',
  './audio/p4/d47-x01.mp3',
  './audio/p4/d47-x02.mp3',
  './audio/p4/d48-d01.mp3',
  './audio/p4/d48-d02.mp3',
  './audio/p4/d48-d03.mp3',
  './audio/p4/d48-d04.mp3',
  './audio/p4/d48-d05.mp3',
  './audio/p4/d48-d06.mp3',
  './audio/p4/d48-d07.mp3',
  './audio/p4/d48-d08.mp3',
  './audio/p4/d48-e01.mp3',
  './audio/p4/d48-e02.mp3',
  './audio/p4/d48-e03.mp3',
  './audio/p4/d48-e04.mp3',
  './audio/p4/d48-e05.mp3',
  './audio/p4/d48-e06.mp3',
  './audio/p4/d48-x01.mp3',
  './audio/p4/d48-x02.mp3',
  './audio/p4/d49-d01.mp3',
  './audio/p4/d49-d02.mp3',
  './audio/p4/d49-d03.mp3',
  './audio/p4/d49-d04.mp3',
  './audio/p4/d49-d05.mp3',
  './audio/p4/d49-d06.mp3',
  './audio/p4/d49-d07.mp3',
  './audio/p4/d49-d08.mp3',
  './audio/p4/d49-e01.mp3',
  './audio/p4/d49-e02.mp3',
  './audio/p4/d49-e03.mp3',
  './audio/p4/d49-e04.mp3',
  './audio/p4/d49-e05.mp3',
  './audio/p4/d49-e06.mp3',
  './audio/p4/d49-x01.mp3',
  './audio/p4/d49-x02.mp3'
  ]
};

async function cacheAllStrict(cacheName, urls) {
  const cache = await caches.open(cacheName);
  for (const u of urls) {
    const res = await fetch(new Request(u, { cache: 'reload' }));
    if (!res || !res.ok) throw new Error('precache failed: ' + u + ' ' + (res ? res.status : ''));
    await cache.put(u, res);
  }
}

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    /* required: any failure aborts the install (old cache stays active) */
    await cacheAllStrict(CACHE_SHELL, CORE);
    await cacheAllStrict(CACHE_P1, P1_MEDIA);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.indexOf(PREFIX) === 0 && KNOWN.indexOf(k) === -1)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* Part 2–4 audio: downloaded when that Part is first opened */
async function warmPart(part) {
  const name = PART_CACHES[part];
  const urls = PART_AUDIO[part];
  if (!name || !urls) return { ok: false, total: 0, cached: 0 };
  const cache = await caches.open(name);
  let cached = 0;
  for (const u of urls) {
    if (await cache.match(u)) { cached += 1; continue; }
    try {
      const res = await fetch(new Request(u, { cache: 'reload' }));
      if (res && res.ok) { await cache.put(u, res); cached += 1; }
    } catch (e) { /* keep going; badge shows progress */ }
  }
  return { ok: cached === urls.length, total: urls.length, cached: cached };
}

self.addEventListener('message', (ev) => {
  const data = ev.data || {};
  if (data.type !== 'warm-part') return;
  const port = ev.ports && ev.ports[0];
  const reply = (msg) => { if (port) port.postMessage(msg); };
  ev.waitUntil((async () => {
    if (data.part === 1) { reply({ ok: true, total: P1_MEDIA.length, cached: P1_MEDIA.length }); return; }
    try {
      const r = await warmPart(data.part);
      reply(r);
    } catch (e) {
      reply({ ok: false, total: 0, cached: 0 });
    }
  })());
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* Google Input Tools handwriting API: always pass straight to the network — never cache */
  if (url.hostname === 'inputtools.google.com') return;
  if (url.origin !== self.location.origin) return;

  /* page navigations: network-first, fall back to the cached app shell */
  if (req.mode === 'navigate') {
    ev.respondWith((async () => {
      const cache = await caches.open(CACHE_SHELL);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put('./index.html', fresh.clone()).catch(() => {});
        return fresh;
      } catch (e) {
        const shell = (await cache.match('./index.html', { ignoreSearch: true }))
          || (await cache.match('./', { ignoreSearch: true }))
          || (await caches.match('./index.html', { ignoreSearch: true }));
        return shell || Response.error();
      }
    })());
    return;
  }

  /* audio range requests (iOS Safari): network first; offline → proper 206 slice from cache */
  if (req.headers.has('range')) {
    ev.respondWith((async () => {
      try {
        return await fetch(req);
      } catch (e) {
        const hit = await caches.match(req.url, { ignoreSearch: true });
        if (!hit) throw e;
        try {
          const buf = await hit.arrayBuffer();
          const total = buf.byteLength;
          const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
          let start = m && m[1] ? parseInt(m[1], 10) : 0;
          let end = m && m[2] ? parseInt(m[2], 10) : total - 1;
          if (isNaN(start) || start < 0) start = 0;
          if (isNaN(end) || end >= total) end = total - 1;
          if (start > end) start = 0;
          const chunk = buf.slice(start, end + 1);
          return new Response(chunk, {
            status: 206,
            statusText: 'Partial Content',
            headers: {
              'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
              'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
              'Content-Length': String(chunk.byteLength),
              'Accept-Ranges': 'bytes'
            }
          });
        } catch (e2) {
          return hit;
        }
      }
    })());
    return;
  }

  /* everything else same-origin: cache-first across hm- caches, then network */
  ev.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: false });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        const shell = await caches.open(CACHE_SHELL);
        shell.put(req, res.clone()).catch(() => {});
      }
      return res;
    } catch (e) {
      return Response.error();
    }
  })());
});
