# SHIBRAMS site

SHIBRAMS（akiRAM と soncho の制作ブランド）の1ページサイト。作りは akiRAM2/portfolio と同じ Vite + React。

## 中身を変える

`src/data.js` の `TODO` を埋めるだけです。文章は `{ en, ja }` で英語と日本語を書きます（ページは毎回英語で開き、右上のスイッチで切り替え。選択はどこにも保存しません）。空のままの項目は「準備中」と表示されます。

- ロゴ: `brand.logoUrl`（今は `public/images/shibrams_logo.webp`）。テーマカラーは `src/index.css` の `--accent`（#F0A500）
- 作品: `works`（1つコピーして書き換えれば増やせる。上から書いた順に表示）
- Oni Panic の画像・ストアURL: `works` の先頭
- 連絡先: `contact.email`（必要なら `contact.x`）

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
