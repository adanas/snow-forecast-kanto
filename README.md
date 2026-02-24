# 🏂 Snow Forecast Kanto

関東・甲信越エリアの主要スキー場の天気予報を一括で確認できる Web アプリケーションです。
各スキー場の現在の天気、最高/最低気温、降水確率、および積雪や予想降雪量の情報を一覧で把握することができます。

## ✨ 特徴

- **スキー場の天気一覧:** 関東・甲信越の主要スキー場の天気予報を直感的なカード形式で表示
- **詳細な雪情報:** その日の積雪量と追加の予想降雪量を確認可能
- **天気予報プレビュー:** 直近の2日間の天気に関する簡易プレビュー表示
- **スキー場公式サイト連携:** 各カードから直接スキー場の公式サイトや詳細ページへアクセス可能

## 🛠 使用技術

- [Vue 3](https://vuejs.org/) (Composition API / `<script setup>`)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide Vue Next](https://lucide.dev/) (アイコンの表示)
- 気象データ API: [Open-Meteo](https://open-meteo.com/) (無料で高精度な気象 API)

## 🚀 ローカル環境での起動方法

必要な Node.js 環境（推奨 v20 以降）がインストールされていることを確認した上で、以下の手順を実行してください。

```bash
# クローンしたディレクトリへ移動
cd snow-forecast-kanto （または workspace）

# 依存関係パッケージのインストール
npm install

# 開発用サーバーの起動
npm run dev
```

起動後、ターミナルに表示される URL（例: `http://localhost:5173/`）をブラウザで開いて確認してください。

## 📦 ビルド手順

本番向けのビルドを行う場合は以下のコマンドを実行します。

```bash
npm run build
```

`dist` ディレクトリ内にビルド済みの静的ファイルが生成されます。Vercel, Netlify, Cloudflare Pages などにデプロイして一般に公開することが可能です。
