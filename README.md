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

## 公開（GitHub Pages ＋ Cloudflare DNS）

main に push すると GitHub Actions（`.github/workflows/deploy.yml`）がビルドして GitHub Pages に公開します。
公開URLは https://shibrams.3dcg.love/ （`public/CNAME` で指定）。

### GitHub 側（Settings → Pages）

- Source: `GitHub Actions`
- Custom domain: `shibrams.3dcg.love`
- 証明書が発行されたら `Enforce HTTPS` をオン

### Cloudflare 側（3dcg.love の DNS）

| Type | Name | Target | Proxy |
| --- | --- | --- | --- |
| CNAME | `shibrams` | `shibrams.github.io` | DNS only（グレーの雲） |

GitHub が HTTPS の証明書を発行できるよう、プロキシはオフ（DNS only）にしておきます。

Node のバージョンは `.node-version`（22）で指定しています。
