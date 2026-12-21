# 한글 마스터 · studio-hangul

韓国語学習者向けのハングル入門ウェブアプリ（Part 1: Day 01–14）。
発音カード（72音声）と4択クイズ（140問＋総合10問）を収録した、オフライン対応のPWAです。

## 構成

- `index.html` — アプリ本体（単一HTML）
- `audio/` — 発音音声 72ファイル（mp3）
- `manifest.json` / `sw.js` — PWAマニフェストとオフラインキャッシュ
- `icons/` — アプリアイコン（192 / 512 / maskable / apple-touch-icon）
- `.nojekyll` — GitHub Pages でそのまま配信するための空ファイル

## ホーム画面への追加

- **iPad / iPhone (Safari)**: 共有ボタン → 「ホーム画面に追加」
- **Android (Chrome)**: メニュー → 「ホーム画面に追加」 / 「アプリをインストール」

## 保存

学習進捗（`day_done:01`〜`14`、`heard:*`、`quiz_best:*`、`quiz_clear:*`）は
ブラウザの `localStorage` に保存されます。storage が使えない環境ではメモリに
フォールバックします。
