export const categories = ["便利商店","車站","購物","書店","蟹料理","洋食","咖啡","甜點","超市","藥妝","散步","機場巴士"];

export const places = [
  {
    "name": "FamilyMart 銀座みゆき通り店",
    "japanese": "ファミリーマート 銀座みゆき通り店",
    "area": "銀座",
    "kinds": [
      "便利商店"
    ],
    "address": "東京都中央区銀座5-9-13",
    "walk": {
      "minutes": 6,
      "meters": 450
    },
    "note": "銀座中央通一側的補給點。",
    "mapQuery": "ファミリーマート 銀座みゆき通り店",
    "official": "https://store.family.co.jp/points/77133",
    "hours": "24 小時"
  },
  {
    "name": "銀座站",
    "japanese": "銀座駅",
    "area": "銀座",
    "kinds": [
      "車站"
    ],
    "walk": {
      "minutes": 3,
      "meters": 220
    },
    "note": "C2 或 C3 步行約 3 分；拉大行李走數寄屋橋交差點改札的地面電梯專用口。可搭銀座線、丸之內線、日比谷線。",
    "mapQuery": "銀座駅 C2 出口",
    "official": "https://www.tokyometro.jp/station/ginza/accessibility/index.html"
  },
  {
    "name": "有樂町站銀座口",
    "japanese": "JR有楽町駅 銀座口",
    "area": "有樂町",
    "kinds": [
      "車站"
    ],
    "walk": {
      "minutes": 5,
      "meters": 360
    },
    "note": "飯店官網列步行約 5 分，山手線、京濱東北線。",
    "mapQuery": "有楽町駅 銀座口",
    "official": "https://www.ginza-bellevue.com/access/"
  },
  {
    "name": "日比谷站",
    "japanese": "日比谷駅",
    "area": "日比谷",
    "kinds": [
      "車站"
    ],
    "walk": {
      "minutes": 6,
      "meters": 430
    },
    "note": "千代田線直達乃木坂，亦可搭日比谷線及都營三田線。",
    "mapQuery": "日比谷駅 A13"
  },
  {
    "name": "GinzaNovo",
    "japanese": "GinzaNovo",
    "area": "銀座",
    "kinds": [
      "購物"
    ],
    "address": "東京都中央区銀座5-2-1",
    "walk": {
      "minutes": 3,
      "meters": 200
    },
    "note": "數寄屋橋旁商場，原東急 Plaza 銀座。",
    "mapQuery": "GinzaNovo 銀座"
  },
  {
    "name": "銀座三越",
    "japanese": "銀座三越",
    "area": "銀座",
    "kinds": [
      "購物"
    ],
    "address": "東京都中央区銀座4-6-16",
    "walk": {
      "minutes": 7,
      "meters": 520
    },
    "note": "銀座四丁目交叉口，可逛地下食品樓層。",
    "mapQuery": "銀座三越"
  },
  {
    "name": "GINZA SIX",
    "japanese": "GINZA SIX",
    "area": "銀座",
    "kinds": [
      "購物",
      "書店"
    ],
    "address": "東京都中央区銀座6-10-1",
    "walk": {
      "minutes": 7,
      "meters": 500
    },
    "note": "銀座六丁目百貨與銀座蔦屋書店。",
    "mapQuery": "GINZA SIX"
  },
  {
    "name": "蟹道樂 銀座八丁目店",
    "japanese": "かに道楽 銀座八丁目店",
    "area": "銀座",
    "kinds": [
      "蟹料理"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "從飯店往新橋方向走，餐廳在銀座ナイン 2 號館 2 樓。午間蟹御膳供應至 16:00。",
    "mapQuery": "かに道楽 銀座八丁目店",
    "address": "東京都中央区銀座8-7 ギンザナイン2号館 2F",
    "order": "紫翠御膳含蟹肉焗烤與蟹肉釜飯",
    "price": "紫翠 ¥4,180／人",
    "hours": "11:30–22:00，最後點餐 21:30",
    "official": "https://douraku.co.jp/kanto/ginza/",
    "menu": "https://douraku.co.jp/area/shop/menu/?category=3&shop_id=30"
  },
  {
    "name": "日比谷松本樓 日比谷本店",
    "japanese": "日比谷松本楼 日比谷本店",
    "area": "日比谷",
    "kinds": [
      "洋食"
    ],
    "walk": {
      "minutes": 15
    },
    "note": "走進日比谷公園，往園中央的大銀杏走。一樓供應咖哩與蛋包飯，室內午餐現場候位。",
    "mapQuery": "日比谷松本楼 日比谷本店",
    "address": "東京都千代田区日比谷公園1-2",
    "order": "牛肉咖哩、洋蔥牛肉醬蛋包飯",
    "price": "牛肉咖哩 ¥1,350，蛋包飯 ¥1,800 起",
    "official": "https://matsumotoro.co.jp/hibiya-access/",
    "menu": "https://matsumotoro.co.jp/restaurant-1fgrill/grill-lunch/"
  },
  {
    "name": "銀座 West 本店",
    "japanese": "銀座ウエスト 銀座本店",
    "area": "銀座",
    "kinds": [
      "咖啡",
      "甜點"
    ],
    "walk": {
      "minutes": 3
    },
    "note": "沿外堀通往銀座七丁目走。這間老喫茶店供應咖啡與西式糕點，內用現場候位。",
    "mapQuery": "銀座ウエスト 銀座本店",
    "address": "東京都中央区銀座7-3-6",
    "official": "https://www.ginza-west.com/hpgen/HPB/categories/17547.html"
  },
  {
    "name": "OK 超市 銀座店",
    "japanese": "オーケー 銀座店",
    "area": "銀座",
    "kinds": [
      "超市"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "位於 Marronnier Gate 銀座 2 地下，可買熟食、飲料與水果。",
    "mapQuery": "オーケー 銀座店",
    "address": "東京都中央区銀座3-2-1 マロニエゲート銀座2 B1・B2",
    "official": "https://ok-corporation.jp/shop/ginnza.html"
  },
  {
    "name": "松本清 銀座みゆき Ave. 店",
    "japanese": "マツモトキヨシ 銀座みゆきAve.店",
    "area": "銀座",
    "kinds": [
      "藥妝"
    ],
    "walk": {
      "minutes": 5
    },
    "note": "沿みゆき通り往中央通方向走，可補日用品與藥妝。",
    "mapQuery": "マツモトキヨシ 銀座みゆきAve.店",
    "official": "https://www.matsukiyococokara-online.com/map?kid=10001752"
  },
  {
    "name": "東京中城日比谷",
    "japanese": "東京ミッドタウン日比谷",
    "area": "日比谷",
    "kinds": [
      "購物",
      "散步"
    ],
    "walk": {
      "minutes": 7
    },
    "note": "可先逛商場，再步行前往日比谷公園。",
    "mapQuery": "東京ミッドタウン日比谷",
    "official": "https://www.hibiya.tokyo-midtown.com/jp/access/"
  },
  {
    "name": "東京帝國飯店 本館",
    "japanese": "帝国ホテル 東京 本館",
    "area": "日比谷",
    "kinds": [
      "機場巴士"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "12/29 回程搭利木津巴士的飯店。帶兩件大行李可先開步行導航，抵達後依訂位通知到乘車處。",
    "mapQuery": "帝国ホテル 東京 本館",
    "official": "https://www.imperialhotel.co.jp/tokyo/facility-access/direction"
  },
];
