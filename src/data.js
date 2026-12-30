// =============================================================
// サイトの中身はこのファイルだけで変えられます。
// 「TODO」と書いてあるところを差し替えてください。
// 空文字 "" のままのリンクは、ページ上では「準備中」と表示されます。
// 作品を増やすときは works の { ... } を1つコピーして書き換えるだけです。
// =============================================================

export const brand = {
  name: "SHIBRAMS",
  // ロゴ画像（public/images/ に置いたもの）。空にするとロゴなしで文字だけになります。
  logoUrl: "/images/shibrams_logo.webp",
  tagline: "Games / XR / Visual",
  description:
    "SHIBRAMS（シブラムス）は akiRAM と soncho による共同の制作ブランドです。\nVR / XR のゲームや体験、映像、3Dアセットを作っています。",
  descriptionEn:
    "SHIBRAMS is a creative label by akiRAM and soncho, making VR / XR games, experiences, films and 3D assets.",
};

// media の種類
//   { type: "video",   src: "/images/xxx.mp4" }     … 自動再生のループ動画
//   { type: "image",   src: "/images/xxx.webp" }    … 画像（fit: "contain" を足すと切らずに全体を表示）
//   { type: "youtube", id: "YouTubeの動画ID" }      … YouTube埋め込み
//   null                                            … タイトル入りの仮画像
// links の url が "" のものは「準備中」表示になります。
export const works = [
  {
    title: "Oni Panic",
    subtitle: "オニパニック",
    category: "VR Game",
    platform: "Meta Quest",
    // TODO: 発売日が決まったら確認・修正
    year: "2027年2月3日（節分）リリース予定",
    description:
      "節分をテーマにした Meta Quest 向けの VR ゲーム。迫ってくる鬼に豆を投げて追い払おう！",
    descriptionEn:
      "A Setsubun-themed VR game for Meta Quest. Throw beans and drive the oni away! Coming February 3, 2027.",
    credits: "akiRAM & soncho",
    // TODO: キービジュアルを public/images/ に置いて { type: "image", src: "/images/onipanic.webp" } に
    media: null,
    links: [
      // TODO: Meta Horizon Store のページが公開されたらURLを入れる
      { label: "Meta Horizon Store", url: "", primary: true },
    ],
  },
  {
    title: "SHOCK STICK",
    category: "VR Game",
    platform: "Resonite (VR)",
    year: "2025",
    description:
      "派手な演出の VR イライラ棒ゲーム。Resonite の「どこでもアイテムを取り出せる」機能と組み合わせ、持ち運べる体感型ゲームとして作りました。国際コンペ MMC25 “Other-Misc” 部門で優勝。",
    descriptionEn:
      "A flashy, portable VR wire-loop game built in Resonite. Winner of the “Other-Misc” category at MMC25.",
    credits: "akiRAM (Director / Design / Sound), soncho (Course Editor / Particle) ほか",
    media: { type: "video", src: "/images/shock.mp4" },
    links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=fV47s69U8f0", primary: true }],
  },
  {
    title: "Train Light",
    category: "Short Film",
    platform: "Unreal Engine 5",
    year: "2025",
    description:
      "UE5 の Lumen を活かした1分間のリアルタイムレンダリング映像。1週間で制作し「UE5ぷちコン 映像編」に出品、公式配信でピックアップ作品として紹介されました。",
    descriptionEn:
      "A one-minute real-time short film using UE5 Lumen, made in one week for the UE5 Petit-Con. Featured on the official stream.",
    credits: "akiRAM (Visual / Lighting / Blueprint / Niagara), soncho (Storyboard / Scene Design)",
    media: { type: "video", src: "/images/train_light.mp4" },
    links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=JxSERL5VrX4", primary: true }],
  },
  {
    title: "BOOTH Shop",
    subtitle: "SHIBRAMS",
    category: "3D Assets",
    platform: "VRChat / Resonite",
    year: "Ongoing",
    description:
      "akiRAM と soncho が制作した VRChat・Resonite 向けのアクセサリーやワールドアセットを BOOTH で配布・販売しています。丸ノコヘイロー、サイドシールドサングラス、フィルムキーチェーン、ヴィンテージホーンスピーカーなど。",
    descriptionEn:
      "Accessories and world assets for VRChat and Resonite, made by akiRAM and soncho and available on BOOTH.",
    credits: "akiRAM & soncho",
    // fit: "contain" で画像を切らずに全体を表示（余白は background の色で埋める）
    media: { type: "image", src: "/images/booth-shop.webp", fit: "contain", background: "#f7c66b" },
    links: [{ label: "BOOTH", url: "https://shibrams.booth.pm/", primary: true }],
  },
  {
    title: "CATCHER IN THE BEACH",
    subtitle: "VR玉入れゲーム",
    category: "VR Game",
    platform: "Meta Quest / PC VR",
    year: "In development",
    // TODO: 紹介文はitch.ioの「VR bean bag toss game」から書き起こしたもの。必要なら書き足す
    description: "ビーチを舞台にした VR 玉入れゲーム。itch.io で Quest 版と PC VR 版を無料配布中。",
    descriptionEn: "A VR bean bag toss game on the beach. Free on itch.io for Meta Quest and PC VR.",
    credits: "SHIBRAMS",
    media: { type: "youtube", id: "pnQUR8hd7Fs" },
    links: [
      { label: "itch.io", url: "https://shibrams.itch.io/catcher-in-the-beach", primary: true },
      { label: "YouTube", url: "https://www.youtube.com/watch?v=pnQUR8hd7Fs" },
    ],
  },
  {
    title: "Vket2024 Winter",
    subtitle: "出展ブース",
    category: "Booth",
    platform: "VRChat / Virtual Market",
    year: "2024",
    // TODO: ブースの説明を書き足す（テーマ、展示した商品など）
    description:
      "バーチャルマーケット2024 Winter に SHIBRAMS として出展したブース。BOOTH で扱う VRChat 向けアクセサリーを展示しました。",
    descriptionEn:
      "Our booth at Virtual Market 2024 Winter, showcasing VRChat accessories from the SHIBRAMS BOOTH shop.",
    credits: "akiRAM & soncho",
    media: { type: "image", src: "/images/vket2024winter.webp" },
    links: [{ label: "BOOTH", url: "https://shibrams.booth.pm/", primary: true }],
  },
];

export const contact = {
  // TODO: 問い合わせ用のメールアドレスを「@の前」と「@の後」に分けて入れる
  //   例: info@example.com → user: "info", domain: "example.com"
  // クローラーに拾われにくいよう、ページ上ではクリックされたときに初めてアドレスを組み立てて表示します。
  email: { user: "", domain: "" },
  // TODO: X のアカウント（@なし）。使わないなら空のまま
  x: "",
};
