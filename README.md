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

## 公開（GitHub Pages）

プライベートリポジトリで Pages を使うには、Organization（SHIBRAMS）のプランが GitHub Team 以上である必要があります（Free はパブリックリポジトリのみ）。
Team の Organization では、リポジトリがプライベートでもサイト自体は誰でも見られます。

1. Settings → Pages → Source を「GitHub Actions」にする
2. Actions → 「Deploy to GitHub Pages」→ Run workflow
3. 独自ドメインを使うなら `public/CNAME` にドメインを1行で書き、DNS に CNAME（`shibrams.github.io`）を追加
4. 独自ドメインを使わず `https://shibrams.github.io/portal/` で公開するなら `vite.config.js` の `base` を `'/portal/'` に変える
5. 自動公開にしたいときは `.github/workflows/deploy.yml` の push のコメントを外す
