// =============================================================
// サイトの中身はこのファイルだけで変えられます。
// 文章は { en: "...", ja: "..." } の形で英語と日本語を書きます（ページは毎回英語で開き、上のスイッチで切り替え）。
// 「TODO」と書いてあるところは、決まったら差し替えてください。
// 作品を増やすときは works の { ... } を1つコピーして書き換えるだけです（上から書いた順に表示）。
// =============================================================

export const brand = {
  name: "SHIBRAMS",
  // ロゴ画像（public/images/ に置いたもの）。空にするとロゴなしで文字だけになります。
  logoUrl: "/images/shibrams_logo.webp",
  tagline: "Games / XR / Visual",
  description: {
    en: "A creative label by akiRAM and soncho, making VR / XR games, films and 3D assets.",
    ja: "akiRAM と soncho の制作ブランド。VR / XR のゲームや映像、3Dアセットを作っています。",
  },
};

// media の種類（どれも16:9の枠に表示されます）
//   { type: "video", webm: "/images/xxx.webm", mp4: "/images/xxx.mp4", poster: "/images/xxx.webp" }
//       … 自動再生のループ動画。「視差効果を減らす」設定の人には poster の静止画を表示
//   { type: "image", src: "/images/xxx.webp" }   … 画像
//   { type: "youtube", id: "YouTubeの動画ID" }     … YouTube埋め込み
//   null                                           … タイトル入りの仮画像
// links の url が "" のものは「準備中」表示になります。
export const works = [
  {
    title: "ONI PANIC!",
    category: "MR Game",
    platform: "Meta Quest",
    // TODO: 発売日が決まったら確認・修正
    year: { en: "Coming Feb 3, 2027", ja: "2027年2月3日 発売予定" },
    description: {
      en: "A mixed reality action game for Meta Quest 3 / 3S, inspired by Setsubun. Throw lucky beans with your bare hands and chase the oni out of your own room!",
      ja: "節分をモチーフにした Meta Quest 3 / 3S 向けのMR（複合現実）アクションゲーム。素手で福豆を投げて、自分の部屋から鬼を追い出そう！",
    },
    credits: "akiRAM & soncho",
    media: { type: "image", src: "/images/onipanic.webp" },
    links: [
      // TODO: Meta Horizon Store のページが公開されたらURLを入れる
      { label: "Meta Horizon Store", url: "", primary: true },
    ],
  },
  {
    title: "SHOCK STICK",
    category: "VR Game",
    platform: "Resonite",
    year: "2025",
    description: {
      en: "A flashy VR wire-loop game. Winner of the MMC25 “Other-Misc” category.",
      ja: "派手な演出のVRイライラ棒。MMC25 “Other-Misc” 部門で優勝。",
    },
    credits: "akiRAM & soncho",
    media: {
      type: "video",
      webm: "/images/shock.webm",
      mp4: "/images/shock.mp4",
      poster: "/images/shock-poster.webp",
    },
    links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=fV47s69U8f0", primary: true }],
  },
  {
    title: "Train Light",
    category: "Short Film",
    platform: "Unreal Engine 5",
    year: "2025",
    description: {
      en: "A one-minute real-time film using UE5 Lumen. Featured at the UE5 Petit-Con.",
      ja: "UE5 の Lumen を使った1分間の映像。UE5ぷちコンの公式配信で紹介されました。",
    },
    credits: "akiRAM & soncho",
    media: {
      type: "video",
      webm: "/images/train_light.webm",
      mp4: "/images/train_light.mp4",
      poster: "/images/train_light-poster.webp",
    },
    links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=JxSERL5VrX4", primary: true }],
  },
  {
    title: "Interface Tail",
    category: "3D Assets",
    platform: "VRChat",
    year: "2022 – 2025",
    description: {
      en: "Avatar tails made of cables and connectors: RCA, PS/2, LAN, power plugs and more. Three packs released as “Connector Tail”. We built our own Unity tool to generate the many color and thickness variations, so the lineup can keep growing.",
      ja: "RCA・PS/2・LAN・電源プラグなど、いろいろなケーブル端子をモチーフにしたアバター用アクセサリー「端子しっぽ」。第3弾まで公開中。大量の色・太さ違いは自作のUnityツールで自動生成し、種類を増やしやすい制作フローにしています。",
    },
    credits: "akiRAM & soncho",
    media: {
      type: "video",
      webm: "/images/interface-tail.webm",
      mp4: "/images/interface-tail.mp4",
      poster: "/images/interface-tail-poster.webp",
    },
    links: [
      { label: "BOOTH", url: "https://akiram.booth.pm/items/7122979", primary: true },
      { label: "YouTube", url: "https://www.youtube.com/watch?v=RdOSJgLfRLQ" },
      { label: "Workflow", url: "/images/interface-tail-workflow.webp" },
    ],
  },
  {
    title: "BOOTH Shop",
    category: "3D Assets",
    platform: "VRChat / Resonite",
    year: "Ongoing",
    description: {
      en: "Accessories and world assets for VRChat and Resonite.",
      ja: "VRChat・Resonite 向けのアクセサリーやワールドアセットを配布・販売しています。",
    },
    credits: "akiRAM & soncho",
    media: {
      type: "video",
      webm: "/images/booth-shop.webm",
      mp4: "/images/booth-shop.mp4",
      poster: "/images/booth-shop-poster.webp",
    },
    links: [{ label: "BOOTH", url: "https://shibrams.booth.pm/", primary: true }],
  },
  {
    title: "CATCHER IN THE BEACH",
    category: "VR Game",
    platform: "Meta Quest / PC VR",
    year: { en: "Completed", ja: "完成" },
    description: {
      en: "A VR bean bag toss game on the beach. Free on itch.io.",
      ja: "ビーチが舞台のVR玉入れゲーム。itch.io で無料配布中。",
    },
    credits: "SHIBRAMS",
    media: { type: "youtube", id: "pnQUR8hd7Fs" },
    links: [
      { label: "itch.io", url: "https://shibrams.itch.io/catcher-in-the-beach", primary: true },
      { label: "YouTube", url: "https://www.youtube.com/watch?v=pnQUR8hd7Fs" },
    ],
  },
  {
    title: "Vket2024 Winter",
    category: "Booth",
    platform: "VRChat",
    year: "2024",
    description: {
      en: "Our booth at Virtual Market 2024 Winter.",
      ja: "バーチャルマーケット2024 Winter の出展ブース。",
    },
    credits: "akiRAM & soncho",
    media: { type: "image", src: "/images/vket2024winter.webp" },
    links: [],
  },
];

export const contact = {
  // TODO: 問い合わせ用のメールアドレスを「@の前」と「@の後」に分けて入れる
  //   例: info@example.com → user: "info", domain: "example.com"
  // クローラーに拾われにくいよう、ページ上ではクリックされたときに初めてアドレスを組み立てて表示します。
  email: { user: "shibrams.cg", domain: "gmail.com" },
  // TODO: X のアカウント（@なし）。使わないなら空のまま
  x: "",
};

// 画面の決まり文句（英語 / 日本語）
export const ui = {
  contactLead: { en: "Feel free to get in touch.", ja: "お問い合わせはこちらから。" },
  showEmail: { en: "Click to show", ja: "クリックで表示" },
  pending: { en: "Coming soon", ja: "準備中" },
  licenses: { en: "Licenses", ja: "ライセンス" },
};
