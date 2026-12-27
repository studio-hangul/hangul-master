# ハングルマスター · studio-hangul

韓国語学習者向けのハングル・韓国語ウェブアプリ（Part 1〜4 · Day 01–49 の 49日）。
発音カード（Part 1 音声72）・수채 발음 그림 16장・会話/表現/ポイント/もんだい（Part 2–4 音声560）・
クイズ（Part 1 140問＋総合、Part 2–4 各日10問＋Part 総合）を収録した、オフライン対応の PWA です。
v7.2 で 1 文字の 手書き判定（37 問: Part 1 の 単一字母 24＋単純音節 4、Part 2–4 の 空欄 9）を
Google Input Tools Handwriting API（`language: "ko"`）に 切かえました。
判定は 上位 3 候補（紛らわしい 文字が 上の 順位 なら 鏡像 として 誤答）で、オフライン・通信エラー の ときは
判定せずに 4択で 答える へ 案内します。`4択で 答える` 切かえ（2 回 つづけて おしい ときは 案内バナー）は そのままです。

## 構成 (v7.2)

- `index.html` — アプリ本体（単一HTML、CSS/JS 同梱）
- `content/part1.json` 〜 `content/part4.json` — 学習データ（SSOT: workbook_v3 の Python データから抽出）
- `audio/` — Part 1 音声 72ファイル（mp3、v6 から変更なし）
- `audio/p2/` `audio/p3/` `audio/p4/` — Part 2〜4 音声（各日 会話8・表現6・おまけ2）
- `assets/pron/` — 수채 발음 그림 16장（512px WebP q80）
- `manifest.json` / `sw.js` — PWA マニフェストとオフラインキャッシュ
  - `hm-shell-v7.2`（画面＋content JSON＋アイコン＋手書き判定エンジン）· `hm-p1-media-v1`（Part 1 音声＋発音の絵）
  - Google Input Tools の 手書き判定リクエスト（inputtools.google.com）は キャッシュせず いつも ネットワークへ そのまま 通します
  - `hm-p2-audio-v1` · `hm-p3-audio-v1` · `hm-p4-audio-v1`（Part を 初めて 開いた ときに 保存）
- `icons/` — アプリアイコン（192 / 512 / maskable / apple-touch-icon）
- `.nojekyll` — GitHub Pages でそのまま配信するための空ファイル

## ホーム画面への追加

- **iPad / iPhone (Safari)**: 共有ボタン → 「ホーム画面に追加」
- **Android (Chrome)**: メニュー → 「ホーム画面に追加」 / 「アプリをインストール」

## 保存 (localStorage — v6 互換)

- `day_done:01`〜`49` · `heard:<id>`（Part 1 カード ID / Part 2–4 は `heard:d15-d01` 形式）
- `quiz_best:01`〜`49` · `quiz_clear:01`〜`49` · `quiz_best:all`（Part 1 総合）· `quiz_best:all:p2`〜`p4`
- `sg_day` · `sg_tab`（`cards`=レッスン / `quiz` / `progress` / `home`）· `sg_speed`（`1` / `0.7`）
- ディープリンク: `?day=01~49&tab=lesson|quiz|progress|home`（旧 `tab=pron|sound|cards|card` も レッスンへ）、
  `#day=03&tab=pron` の ハッシュ形式も 対応
