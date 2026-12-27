# ハングルマスター · studio-hangul

韓国語学習者向けのハングル・韓国語ウェブアプリ — **無料体験版 Day 01–10（母音 21・子音 19）**。
公開ビルド `v7.3-trial10` は Day 01–10 だけを収録しています（Day 11–49 の学習データ・音声はこのデプロイに含みません）。

- 発音カード（Day 01–10 音声 48）・수채 발음 그림 16장（Day 01–10 で使用）
- 4択クイズ（Day 01–10 × 10問 = 100問 ＋ 総合 10問）
- 1 文字の 手書き判定（21 問: Day 01–10 の 単一字母・音節。v7.2 の Google Input Tools Handwriting API `language: "ko"` のまま）
  - 判定は 上位 3 候補（紛らわしい 文字が 上の 順位 なら 鏡像 として 誤答）。オフライン・通信エラー の ときは判定せずに `4択で 答える` へ 案内。
  - `4択で 答える` 切かえ（2 回 つづけて おしい ときは 案内バナー）も そのまま。
- 単一トラック `無料体験版 · Day 01–10`（Part 1–4 選択器は ありません）
- ホーム下の 案内カード:
  - `このWebアプリでは、Day 01〜10（母音21・子音19）を無料で公開しています。`
  - `Day 11〜49（パッチム・会話・旅行・交流）はPDF完全版に収録されています。`

## 構成 (v7.3-trial10)

- `index.html` — アプリ本体（単一HTML、CSS/JS 同梱）
- `content/part1.json` — Day 01–10 のみ（range `Day 01–10`, total_days 10）
- `audio/` — Day 01–10 で参照する 音声 48ファイルだけ（mp3）
- `assets/pron/` — 수채 발음 그림 16장（512px WebP q80、Day 01–10 で全部使用）
- `manifest.json` / `sw.js` — PWA マニフェストとオフラインキャッシュ
  - `hm-shell-v7.3-trial10`（画面＋`content/part1.json`＋アイコン）· `hm-p1-media-v2`（音声 48＋発音の絵 16）
  - activate で 既存の `hm-` 接頭辞 旧キャッシュ（`hm-shell-v7.2` · `hm-p1-media-v1` · `hm-p2-audio-v1`～`hm-p4-audio-v1` など）を削除
  - Google Input Tools の 手書き判定リクエスト（inputtools.google.com）は キャッシュせず いつも ネットワークへ そのまま 通します
- `icons/` — アプリアイコン（192 / 512 / maskable / apple-touch-icon）
- `.nojekyll` — GitHub Pages でそのまま配信するための空ファイル

## ホーム画面への追加

- **iPad / iPhone (Safari)**: 共有ボタン → 「ホーム画面に追加」
- **Android (Chrome)**: メニュー → 「ホーム画面に追加」 / 「アプリをインストール」

## 保存 (localStorage — v6 互換)

- `day_done:01`〜`10` · `heard:<id>`（Day 01–10 の カード ID）
- `quiz_best:01`〜`10` · `quiz_clear:01`〜`10` · `quiz_best:all`（Day 01–10 総合）
- `sg_day` · `sg_tab`（`cards`=レッスン / `quiz` / `progress` / `home`）· `sg_speed`（`1` / `0.7`）
- ディープリンク: `?day=01~10&tab=lesson|quiz|progress|home`（旧 `tab=pron|sound|cards|card` も レッスンへ）、
  `#day=03&tab=pron` の ハッシュ形式も 対応
- 範囲外の Day（`?day=11`〜`49` など）や 旧バージョンで保存された `sg_day` は、エラーにせず Day 01 へ もどします
  （`tab=quiz` のときは Day 選択画面）。

## ビルド・検証

- ビルド: `hangul-mini-app-build/build_v73_trial10.py`（v7.2 49日分の ソース・デプロイは `_v7.2_full_49d_backup_20261228/` に バックアップ）
- 検証: `hangul-mini-app-build/verify_v73_trial10.py` → `verify_v73_trial10_result.txt`
