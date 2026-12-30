# SHIBRAMS site

SHIBRAMS（akiRAM と soncho の制作ブランド）の1ページサイト。作りは akiRAM2/portfolio と同じ Vite + React。

## 中身を変える

`src/data.js` の `TODO` を埋めるだけです。空のままの項目は「準備中」と表示されます。

- ロゴ: `public/images/` に置いて `brand.logoUrl` にパス
- 作品: `works`（1つコピーして書き換えれば増やせる。先頭の作品は横長で大きく表示）
- Oni Panic の画像・ストアURL・プライバシーポリシーURL: `works` の先頭
- 連絡先: `contact.email`（必要なら `contact.x`）
- サイト全体のプライバシーポリシー: `privacyPolicyUrl`

## 手元で確認

```
npm install
npm run dev
```

## 公開（Cloudflare Pages）

Cloudflare のダッシュボードで Workers & Pages → Create → Pages → 「Connect to Git」から、GitHub の SHIBRAMS/portal を選びます（プライベートリポジトリのままで大丈夫です）。

| 項目 | 値 |
| --- | --- |
| Production branch | `main` |
| Framework preset | `React (Vite)`（または None） |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | （空のまま） |

- Node のバージョンは `.node-version`（22）で指定済みです。
- main に push するたびに自動で公開されます。
- 公開URLは `https://<プロジェクト名>.pages.dev`。独自ドメインは Pages プロジェクトの Custom domains で追加します。
- 1ページだけのサイトなので、`_redirects` などのルーティング設定は不要です。
