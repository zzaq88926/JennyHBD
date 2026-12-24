/* ============================================================================
   BIRTHDAY SURPRISE CONFIGURATION（Jenny 24歲耶誕夜生日驚喜設定檔）
   ----------------------------------------------------------------------------
   所有可客製化的文字、通關密語、9個章節時間軸、拍立得照片、吹蠟燭親友祝福、
   派大星語錄與最後給以淇的生日信件都集中在這支檔案中，方便你隨時替換！
   ============================================================================ */

import musicTrack from "../assets/music.mp3";

// 親友祝福 20~28 素材匯入
import b20_1 from "../assets/20-1.jpg";
import b21_1 from "../assets/21-1小青蛙合照.jpeg";
import v22_1 from "../assets/22-1周周和乐乐.mp4";
import v23_1 from "../assets/23-1爱你的Rachael 和 Ally.mov";
import b24_1 from "../assets/14-1.jpg";
import v25_ashley from "../assets/Ashley.MOV";
import v26_harvie from "../assets/Harvie.mov";
import v27_vamshi_ramita from "../assets/Vamshi and Ramita❤️.MOV";
import v28_wyn_kit from "../assets/Wyn-Kit.mp4";

// 英國讀書日常 30-1~30-6（吹蠟燭時從蛋糕中心向四周散開特效）
import uk30_1 from "../assets/30-1英國自拍.JPG";
import uk30_2 from "../assets/30-2英國好朋友出遊.jpeg";
import uk30_3 from "../assets/30-3艾利瑞秋合照.jpeg";
import uk30_4 from "../assets/30-4外國帥哥合照.jpeg";
import uk30_5 from "../assets/30-5拍貼機.jpg";
import uk30_6 from "../assets/30-6出遊.jpeg";

// 回憶相簿 1~16 組真實照片匯入（每組 X-1 為封面）
import p1_1 from "../assets/1-1湯棧.JPG";
import p1_2 from "../assets/1-2第一次約會東豬東豬.jpg";

import p2_1 from "../assets/2-1宜蘭溫泉蛋.jpg";
import p2_2 from "../assets/2-2平安(超級大吵).jpg";
import p2_3a from "../assets/2-3第一次出遊宜蘭落雨松.jpg";
import p2_3b from "../assets/2-3吃玉米醜照.JPG";

import p3_1 from "../assets/3-1第一次一起唱歌.jpg";
import p3_2 from "../assets/3-2第一次CAM.jpg";
import p3_3 from "../assets/3-3陪我來嚕大狗狗.jpg";

import p4_1 from "../assets/4-1愛睏包包.jpg";
import p4_2 from "../assets/4-2愛睏包包包.jpg";
import p4_3 from "../assets/4-3愛哭包.jpg";
import p4_4 from "../assets/4-4愛睏豬.jpeg";

import p6_1 from "../assets/6-1愛吃糖葫蘆.jpg";
import p6_2 from "../assets/6-2逢甲夕陽.jpg";
import p6_3 from "../assets/6-3高美濕地.jpeg";
import p6_4 from "../assets/6-4第一次滑輪.jpeg";
import p6_5 from "../assets/6-5熊熊超人.jpg";

import p7_1 from "../assets/7-1HIWIN畢業.jpg";

import p8_1 from "../assets/8-1雷門.jpg";
import p8_2 from "../assets/8-2無敵家.jpg";
import p8_3 from "../assets/8-3阿美恆丁.jpg";

import p9_1 from "../assets/9-1九又四分之三月台.jpg";
import p9_2 from "../assets/9-2巫師袍以淇.jpg";

import p10_1 from "../assets/10-1第一次跟爸媽吃飯響食.jpg";
import p10_2 from "../assets/10-2跟第二次爸媽吃飯(火鍋).jpeg";

import p11_1 from "../assets/11-1音樂祭大合照.jpg";
import p11_2 from "../assets/11-2第一次浮淺.jpg";
import p11_3 from "../assets/11-3音樂祭睡死.jpg";

import p12_1 from "../assets/12-1台南氣球.jpg";
import p12_2 from "../assets/12-2手斷掉的寶寶.jpg";
import p12_3 from "../assets/12-3一起買墨鏡.jpg";

import p13_1 from "../assets/13-1星海大橋我們合照.JPG";
import p13_2 from "../assets/13-2大連.jpg";
import p13_3 from "../assets/13-3大連橋上夜景.jpg";
import p13_4 from "../assets/13-4星海大橋絕美夕陽.jpg";
import p13_5 from "../assets/13-5梅花鹿可愛.jpg";

import p14_1 from "../assets/14-1大陸超籃晴天.jpeg";
import p14_2 from "../assets/14-2手勢愛心.jpeg";

import p15_1 from "../assets/15-1中街冰淇淋.jpeg";
import p15_2 from "../assets/15-2我在中街很想你.jpeg";
import p15_3 from "../assets/15-3派大星寶寶.jpeg";

import p16_1 from "../assets/16-1出發英國登機前哭哭.jpeg";

export interface BoardingPassConfig {
  /** 可通關的名字或暱稱（不分大小寫） */
  acceptedNames: string[];
  /** 通關後登機證上顯示的乘客名稱 */
  passengerDisplayName: string;
  /** 打字機提示文字 */
  typewriterPrompt: string;
  /** 點擊小提示按鈕時顯示的文字 */
  hintText: string;
  /** 航班與路線資訊 */
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  destinationTag: string;
  flightNumber: string;
  gate: string;
  seat: string;
  boardingDate: string;
}

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  location: string;
  badgeEmoji: string;
  description: string;
  accentColor: "pink" | "sky" | "gold" | "lime";
}

export interface PolaroidPhoto {
  id: string;
  /** 該組回憶的照片清單（第一張 X-1 為封面，支援多張自動與手動無限循環切換） */
  images: string[];
  date: string;
  location: string;
  caption: string;
  /** 點擊拍立得打開燈箱時顯示的完整小故事 */
  memoryNote: string;
  /** 拍立得自然微傾斜角度（建議 -3 到 +3） */
  tiltDeg: number;
}

export interface FriendBlessing {
  id: string;
  /** 親友稱呼（例如：爸媽＆弟弟、小青蛙） */
  senderName: string;
  /** 關係標籤（例如：UWE 英國摯友 🇬🇧、台灣溫暖後盾 🏡） */
  relationTag: string;
  /** 照片 URL（圖片祝福使用） */
  photoUrl?: string;
  /** 影片 URL（影片祝福使用，點開直接播放） */
  videoUrl?: string;
  /** 簡短溫馨的生日祝福 */
  message: string;
  /** 卡片顏色主題 */
  tagColor: "pink" | "sky" | "gold" | "lime";
}

export interface UkDailyPhoto {
  id: string;
  imageUrl: string;
  label: string;
}

export interface BirthdayLetterConfig {
  heading: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
  senderName: string;
  postscript: string;
}

export interface BirthdayConfig {
  musicUrl: string;
  musicTitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  boardingPass: BoardingPassConfig;
  timelineTitle: string;
  timelineSubtitle: string;
  timelineEvents: TimelineMilestone[];
  polaroidTitle: string;
  polaroidSubtitle: string;
  polaroids: PolaroidPhoto[];
  cakeTitle: string;
  cakeSubtitle: string;
  cakeWishGrantedTitle: string;
  cakeWishGrantedText: string;
  blessingsHeading: string;
  blessingsSubheading: string;
  wishBlessings: FriendBlessing[];
  ukDailyPhotos: UkDailyPhoto[];
  patrickQuotes: string[];
  letter: BirthdayLetterConfig;
  footerText: string;
}

export const birthdayConfig: BirthdayConfig = {
  // 背景音樂
  musicUrl: musicTrack,
  musicTitle: "12/24 耶誕生日旋律 ♪",

  // 主畫面 Hero 歡迎區
  heroBadge: "TPE ✈️ BRS • 12/24 耶誕夜 24 歲生日驚喜航班 🎄",
  heroTitle: "24 歲生日快樂，我的耶誕夜大寶寶 Jenny！",
  heroSubtitle:
    "從上銀實習、台中小窩、東京街頭到英國布里斯托——耶誕老公公請我把這份跨海的愛與想念，準時送到妳身邊 ❄️💕",

  // 第一幕：登機證通關閘門
  boardingPass: {
    acceptedNames: ["冰淇淋的淇"],
    passengerDisplayName: "Jenny 以淇（24 歲耶誕夜大寶寶 🎄）",
    typewriterPrompt: "哪個小貪吃鬼最愛吃冰淇淋？🍦",
    hintText:
      "小提示：5 個字喔～「冰淇淋的＿」🍦（就是去中街吃冰淇淋的那位小可愛！）",
    fromCode: "TPE",
    fromCity: "TAIWAN 台灣",
    toCode: "BRS",
    toCity: "UWE BRISTOL • 期待早日畢業歸來",
    destinationTag: "Jenny 的 24 歲耶誕生日派對 🎄",
    flightNumber: "XMAS-1224",
    gate: "STAR-24",
    seat: "1A（耶誕雪橇頭等艙）",
    boardingDate: "12/24 • 耶誕夜限定版 🎅",
  },

  // 第二幕 A：9 個章節的愛情飛行時間軸
  timelineTitle: "我們一起飛過的故事日誌",
  timelineSubtitle:
    "跟著小飛機一起往下滑，重溫我們從台灣到英國的每一個珍貴章節！",
  timelineEvents: [
    {
      id: "milestone-1",
      date: "Chapter 01 • 初次相遇",
      title: "當我們的世界開始有了交集",
      location: "上銀科技 ✨",
      badgeEmoji: "🌟",
      description:
        "還記得妳勇敢跳脫舒適圈、跑到上銀來實習嗎？那時候的妳總是笑得好誇張、好可愛哈哈！也因為我們都喜歡運動，漸漸開始一起吃飯、聊天，最後順其自然地牽起手在一起了。",
      accentColor: "pink",
    },
    {
      id: "milestone-2",
      date: "Chapter 02 • 快樂小日常",
      title: "家裡多了一隻可愛的小麻雀",
      location: "台中小窩 🏡",
      badgeEmoji: "🐦",
      description:
        "我們開始了同居生活，原本安靜的家一下子變得好熱鬧，每天都有隻小麻雀嘰嘰喳喳陪著我。一起去到處走走、吃美食、運動，偶爾一起下廚做飯，那段平凡卻每天都好開心的日子，真的好幸福！",
      accentColor: "lime",
    },
    {
      id: "milestone-3",
      date: "Chapter 03 • 遠距離的開始",
      title: "互相鼓勵，一起升級成為更好的我們",
      location: "台中 ↔ 高雄 🚄",
      badgeEmoji: "📚",
      description:
        "Jenny 從上銀畢業了，我們也各自考上了碩士，迎來第一次的遠距離。見面的時間少了好多、生活變得好忙碌，但真的很感謝總是體貼又溫柔的妳，常常不辭辛勞地搭車回台中找我。",
      accentColor: "sky",
    },
    {
      id: "milestone-4",
      date: "Chapter 04 • 第一次一起出國",
      title: "最互補的神仙旅伴！",
      location: "日本東京 🗼",
      badgeEmoji: "✈️",
      description:
        "第一次一起出國就飛去了東京！我們真的是超互補的完美旅伴，一個負責規劃路線，一個負責提供滿滿的情緒價值。就算走錯路、遇到小插曲也完全不會生氣，反而一起笑到不行，以後我們還要去好多好多國家玩喔！",
      accentColor: "gold",
    },
    {
      id: "milestone-5",
      date: "Chapter 05 • 磨合與成長",
      title: "越吵越認識彼此，也更懂得珍惜",
      location: "台中 ↔ 高雄 💕",
      badgeEmoji: "🤝",
      description:
        "課業、距離加上工作的壓力，那段時間我們吵過幾次架、鬧過不少不愉快。但正因為這樣，我們慢慢學會了更懂彼此的不容易：妳知道我是為妳好，我也學會多接住妳的情緒。現在連身邊朋友都好羨慕我們能互相體諒的相處模式，我們要繼續一起加油，愛妳愛妳喔！",
      accentColor: "pink",
    },
    {
      id: "milestone-6",
      date: "Chapter 06 • Jenny 勇敢追夢",
      title: "飛往英國 UWE Bristol 追夢去！",
      location: "台灣 ✈️ 英國布里斯托",
      badgeEmoji: "🛫",
      description:
        "看到妳成功拿到夢寐以求的留學資格，我真的超級為妳驕傲！去機場送機、看著妳拖著行李箱勇敢走進登機門時，心裡既捨不得又替妳開心。在布里斯托的妳越來越獨立、也越來越閃閃發光，真的太厲害了！",
      accentColor: "sky",
    },
    {
      id: "milestone-7",
      date: "Chapter 07 • 跨越時區",
      title: "相差 8 小時，卻從沒忘記彼此",
      location: "台灣 ↔ 英國 🌙",
      badgeEmoji: "💌",
      description:
        "我的早安剛好配上妳的晚安。雖然無論通話還是傳訊息的時間都比以前少了好多，常常只能靠留言聊天、傳傳日常照片參與彼此的生活，但就算隔著一片海、一萬公里的距離，我們的心永遠都牽掛著對方。",
      accentColor: "lime",
    },
    {
      id: "milestone-8",
      date: "Chapter 08 • 12/24 耶誕夜大日子",
      title: "24 歲生日快樂！學業也完成一半囉！",
      location: "英國 Bristol 🎄🎂",
      badgeEmoji: "🎅",
      description:
        "今天是 12/24 耶誕夜，也是我們耶誕夜寶寶 Jenny 的 24 歲生日！辛苦大寶寶在英國這麼努力，現在的妳廚藝大漲，還認識了好多可愛的好朋友，留學之路也悄悄撐過一半囉！今年耶誕爺爺特別請我把這份小禮物送到妳手上～",
      accentColor: "gold",
    },
    {
      id: "milestone-9",
      date: "Chapter 09 • 未完待續（敬請期待 ✨）",
      title: "期待我們的大寶寶畢業歸來！",
      location: "英國 ✈️ 回到台灣懷抱",
      badgeEmoji: "🎓",
      description:
        "接下來的這一頁，留給即將凱旋歸國的妳！我跟阿母、還有好多好朋友都超級想妳的～等妳順利畢業回來，我們又可以天天見面、一起吃好多好吃的、一起嘻嘻哈哈打鬧啦！",
      accentColor: "pink",
    },
  ],

  // 第二幕 B：拍立得回憶牆（1~16 組真實回憶，每組 X-1 為封面，支援自動與手動切換）
  polaroidTitle: "我們的拍立得回憶牆",
  polaroidSubtitle: "滑鼠移到照片上可以左右切換，點開還有我偷偷寫給妳的話喔 ✨",
  polaroids: [
    {
      id: "p1",
      images: [p1_1, p1_2],
      date: "Memory 01",
      location: "湯棧 • 東豬東豬",
      caption: "剛認識的第一次約會 🍲",
      memoryNote:
        "記得我們剛認識的時候嗎，第一次一起吃的餐廳、第一次的約會，肯定是我太貼心了讓妳迷戀上了吧呵呵。",
      tiltDeg: -2.5,
    },
    {
      id: "p2",
      images: [p2_1, p2_2, p2_3a, p2_3b],
      date: "Memory 02",
      location: "宜蘭 • 花蓮小旅行",
      caption: "第一次一起出遠門 🚗",
      memoryNote:
        "第一次一起出遠門玩，沒想到因為拍照吵架了兩次⋯⋯，但也更了解了對方喔。",
      tiltDeg: 2.2,
    },
    {
      id: "p3",
      images: [p3_1, p3_2, p3_3],
      date: "Memory 03",
      location: "KTV • CAM • 嚕大狗狗",
      caption: "無時無刻黏在一起的小黏人鬼 🐶",
      memoryNote:
        "開始融入雙方的生活、日常、穿搭、興趣，無時無刻都在一起，妳這個小黏人鬼。",
      tiltDeg: -1.8,
    },
    {
      id: "p4",
      images: [p4_1, p4_2, p4_3, p4_4],
      date: "Memory 04",
      location: "台中小窩 🏡",
      caption: "怎麼睡都睡不飽的小豬與愛哭包 🐷",
      memoryNote:
        "在我玩電腦的時候總有一隻小豬在補眠，好像怎麼睡都睡不飽哈哈，還有愛哭包，還好我也長大了有安慰得很好喔。",
      tiltDeg: 2.8,
    },
    {
      id: "p6",
      images: [p6_1, p6_2, p6_3, p6_4, p6_5],
      date: "Memory 06",
      location: "逢甲 • 高美濕地 • 台中",
      caption: "在台中的吃吃喝喝與美景 🌅",
      memoryNote:
        "在台中也一起吃了好多好吃的、一起看了好多美景、一起體驗了很多沒去過的地方。",
      tiltDeg: -2.2,
    },
    {
      id: "p7",
      images: [p7_1],
      date: "Memory 07",
      location: "HIWIN 上銀實習畢業 🎓",
      caption: "謝謝總是大老遠來找我的妳 🚄",
      memoryNote:
        "一年的實習也好快就結束了，我們也真的開啟了異地戀，謝謝妳總是體諒我，總是搭好遠的車回來找我。",
      tiltDeg: 1.8,
    },
    {
      id: "p8",
      images: [p8_1, p8_2, p8_3],
      date: "Memory 08",
      location: "日本東京 🗼",
      caption: "超級 J 人與超級 P 人的第一趟出國 ✈️",
      memoryNote:
        "第一次一起出國，雖然還是有吵架，但我們還是玩得好開心喔！一個超級 J 人，一個超級 P 人，非常速配。",
      tiltDeg: -2.6,
    },
    {
      id: "p9",
      images: [p9_1, p9_2],
      date: "Memory 09",
      location: "9¾ 月台 • 哈利波特 ⚡",
      caption: "巫師淇淇：「去去武器走~~~」🪄",
      memoryNote:
        "來了妳好期待的哈利波特變成巫師淇淇，「去去武器走~~~」。",
      tiltDeg: 2.5,
    },
    {
      id: "p10",
      images: [p10_1, p10_2],
      date: "Memory 10",
      location: "饗食 • 溫暖火鍋聚餐 🍲",
      caption: "連爸媽都超牽掛的寶貝 💕",
      memoryNote:
        "爸爸媽媽也很關心妳喔，每次打電話過來或我回家都會問我：以淇還好嗎？有習慣嗎？",
      tiltDeg: -1.6,
    },
    {
      id: "p11",
      images: [p11_1, p11_2, p11_3],
      date: "Memory 11",
      location: "台灣祭 • 浮潛 🎸",
      caption: "謝謝大寶陪我一起熱愛我的興趣 🤘",
      memoryNote:
        "兩個人都第一次來到台灣祭聽團喔～感謝大寶跟我一起喜歡我的興趣。",
      tiltDeg: 2.3,
    },
    {
      id: "p12",
      images: [p12_1, p12_2, p12_3],
      date: "Memory 12",
      location: "台南美食之旅 🕶️",
      caption: "吃飽飽又一起買了酷墨鏡 😎",
      memoryNote:
        "來到了美食之都台南，吃了好多好吃的還一起買了墨鏡喔～",
      tiltDeg: -2.4,
    },
    {
      id: "p13",
      images: [p13_1, p13_2, p13_3, p13_4, p13_5],
      date: "Memory 13",
      location: "大連 • 星海大橋 🌉",
      caption: "大連夕陽與我大大大幅成長的拍照技術 📸",
      memoryNote:
        "大連～我們來了！雖然這趟旅程很有味道，但看看！！我發現我時隔一年多，拍照技術可以說是大大大幅成長。",
      tiltDeg: 2.0,
    },
    {
      id: "p14",
      images: [p14_1, p14_2],
      date: "Memory 14",
      location: "瀋陽超藍晴天 ☀️",
      caption: "連老天都知道我們的未來一片光明 🫶",
      memoryNote:
        "瀋陽遇到的超美藍天，看來連老天都知道我們的未來一片光明喔嘿嘿。",
      tiltDeg: -2.0,
    },
    {
      id: "p15",
      images: [p15_1, p15_2, p15_3],
      date: "Memory 15",
      location: "中街冰淇淋 🍦",
      caption: "冰淇淋的淇吃冰淇淋 🍧",
      memoryNote:
        "冰淇淋的淇吃冰淇淋，我在台灣好想妳～～～～",
      tiltDeg: 2.4,
    },
    {
      id: "p16",
      images: [p16_1],
      date: "Memory 16",
      location: "桃園機場 • 飛往英國 ✈️",
      caption: "快點回來找我喔，別讓我等太久 🥹",
      memoryNote:
        "最後出發去英國前的大寶，我也好捨不得喔～看妳走進去我也都哭出來了，讀書加油快點回來找我喔～別讓我等太久呦。",
      tiltDeg: -1.8,
    },
  ],

  // 第三幕：許願吹蠟燭 + 親友祝福陸續跳出
  cakeTitle: "24 歲耶誕夜，許個生日願望吧！🎄",
  cakeSubtitle:
    "閉上眼睛，為妳的 24 歲許個大大的願望，然後吹熄蠟燭吧～（耶誕爺爺和 Arica 他們都有小驚喜藏在裡面喔！）",
  cakeWishGrantedTitle: "太棒了！24 歲的願望已經飛向耶誕星空囉 ✨",
  cakeWishGrantedText:
    "願我們的大寶寶生日快樂、在英國順順利利，平安健康地早日畢業歸來！",

  blessingsHeading: "叮咚！來自台灣家人 ＆ 英國好友們的驚喜祝福 💌",
  blessingsSubheading:
    "大家都有話想對 24 歲的 Jenny 說喔～點選卡片可以放大看祝福或直接播放影片！",

  // 親友祝福 20~23（含圖片與影片祝福）
  wishBlessings: [
    {
      id: "b20",
      senderName: "爸媽 ＆ 弟弟",
      relationTag: "台灣溫暖後盾 🏡",
      photoUrl: b20_1,
      message: "爸媽弟弟希望 17 健康平安快樂，早點完成學業！",
      tagColor: "gold",
    },
    {
      id: "b21",
      senderName: "小青蛙 🐸",
      relationTag: "台灣超級摯友 💖",
      photoUrl: b21_1,
      message:
        "Jenny 生日大快樂🎂！哎呦喂第一次在英國過生日是不是超級冷，希望你在英國過得快樂！然後煮飯不會煮請打給我，有事也 call 我🤓我不知道你男友要用什麼，但反正我也好期待，希望你在英國打籃球也驚艷全場💪祝 24 歲愉快🫶🫶🫶",
      tagColor: "lime",
    },
    {
      id: "b22",
      senderName: "周周 ＆ 樂樂",
      relationTag: "專屬祝福影片 🎬",
      videoUrl: v22_1,
      message: "點擊卡片，馬上播放周周＆樂樂給妳的生日驚喜影片！🎥✨",
      tagColor: "pink",
    },
    {
      id: "b23",
      senderName: "愛妳的 Rachael ＆ Ally",
      relationTag: "UWE 英國摯友影片 JB",
      videoUrl: v23_1,
      message: "點擊卡片，直接看 Rachael 和 Ally 為妳錄製的生日祝福影片！🎥💕",
      tagColor: "sky",
    },
    {
      id: "b24",
      senderName: "英國好友 🫶🏻",
      relationTag: "暖心生日祝福 🇬🇧",
      photoUrl: b24_1,
      message:
        "To :77\n恭喜妳又老一歲啦！雖然認識時間不長但是很開心可以認識你們這對情侶檔，在英國萬事小心，事事順利🫶🏻\n㊗️妳生日大快樂🎂要天天開心🥳跟竣博幸福快樂🎊",
      tagColor: "pink",
    },
    {
      id: "b25",
      senderName: "Ashley",
      relationTag: "專屬祝福影片 🎬",
      videoUrl: v25_ashley,
      message: "點擊卡片，馬上播放 Ashley 給妳的生日驚喜影片！🎥✨",
      tagColor: "gold",
    },
    {
      id: "b26",
      senderName: "Harvie",
      relationTag: "專屬祝福影片 🎬",
      videoUrl: v26_harvie,
      message: "點擊卡片，馬上播放 Harvie 給妳的生日驚喜影片！🎥✨",
      tagColor: "lime",
    },
    {
      id: "b27",
      senderName: "Vamshi ＆ Ramita ❤️",
      relationTag: "專屬祝福影片 🎬",
      videoUrl: v27_vamshi_ramita,
      message: "點擊卡片，馬上播放 Vamshi 和 Ramita 給妳的生日驚喜影片！🎥💕",
      tagColor: "pink",
    },
    {
      id: "b28",
      senderName: "Wyn-Kit",
      relationTag: "專屬祝福影片 🎬",
      videoUrl: v28_wyn_kit,
      message: "點擊卡片，馬上播放 Wyn-Kit 給妳的生日驚喜影片！🎥✨",
      tagColor: "sky",
    },
  ],

  // 英國讀書日常 30-1~30-6（吹熄蠟燭瞬間從蛋糕中向四周散開特效）
  ukDailyPhotos: [
    { id: "uk1", imageUrl: uk30_1, label: "英國自拍 ✨" },
    { id: "uk2", imageUrl: uk30_2, label: "好朋友出遊 JB" },
    { id: "uk3", imageUrl: uk30_3, label: "艾利瑞秋合照 💕" },
    { id: "uk4", imageUrl: uk30_4, label: "校園日常 😎" },
    { id: "uk5", imageUrl: uk30_5, label: "可愛拍貼機 📸" },
    { id: "uk6", imageUrl: uk30_6, label: "快樂出遊 🌸" },
  ],

  // 派大星點擊互動語錄
  patrickQuotes: [
    "Jenny 24 歲生日快樂！請問美乃滋算是一種耶誕禮物嗎？🎺🎄",
    "今天派大星也說妳可以多吃兩塊蛋糕喔～🍰🍰",
    "耶誕夜出生的以淇，一定是比奇堡最閃亮的星星！⭐",
    "聽說大寶寶已經撐過一半了耶，派大星幫妳拍拍手！👏💕",
    "英國冬天好冷，不許變成小笨蛋感冒喔，要吃飽穿暖！🧣",
  ],

  // 第四幕：手寫生日信件（保留你的真誠口吻與可愛稱呼並優化流暢度）
  letter: {
    heading: "一封漂洋過海的耶誕航空信 🎄",
    salutation: "To 小朋友以淇：",
    paragraphs: [
      "今天是哪個大寶寶的 24 歲生日呀～生日快樂！！剛好是妳最喜歡的耶誕夜呢 🎄✨",
      "好可惜今年沒辦法當面買蛋糕給妳這個小貪吃鬼吃，所以我特別請 Arica 他們先代替我幫妳好好慶祝、把我的份一起吃掉囉！",
      "不知不覺我們已經一起撐過一半了耶，真的好想現在就穿越時差、給妳一個大大的抱抱。我不在身邊的日子裡，妳這個小笨蛋一定要好好照顧自己喔——記得穿暖暖、吃飽飽，把自己養得白白胖胖變成可愛小豬也沒關係！",
      "好啦，妳知道我不太會講什麼肉麻的話哈哈，但有妳在的每一天我都很珍惜。愛妳愛妳，24 歲生日大快樂，也祝我們的大寶寶在英國一切順順利利，早日畢業回來找我喔！！",
    ],
    signOff: "永遠愛妳的，",
    senderName: "在台灣想妳的大男孩 💕",
    postscript: "P.S. 今天派大星也說妳可以多吃兩塊蛋糕喔～～ 🍰🍰",
  },

  footerText:
    "12/24 耶誕夜快樂 • 為 24 歲的 Jenny 以淇用心打造 🎄🎂✨",
};
