// 六本木生活圈；2026-12-08 擴充，步行時間為概估，節日營業另查。
export const categories = ["便利商店","藥妝","早餐","咖啡","牛舌","鰻魚","洋食","燒肉","拉麵","超市","購物","散步","燈飾","車站","甜點","老舖","ATM","牡蠣","海鮮","蟹料理","和食","鐵板燒","速食","定食","神社","文化","美術館","烏龍麵","麵包","展望台","工藝","下午茶","建築"];

export const places = [
  {
    "name": "FamilyMart 地下鐵六本木站店",
    "japanese": "ファミリーマート 地下鉄六本木駅店",
    "area": "六本木交差點",
    "kinds": [
      "便利商店"
    ],
    "walk": {
      "minutes": 2
    },
    "note": "3 號出口附近，24 小時，可買早餐、飲水。",
    "mapQuery": "ファミリーマート 地下鉄六本木駅店 港区六本木6-1-24",
    "address": "港区六本木6-1-24",
    "official": "https://map.yahoo.co.jp/v3/place/PEqA6L6ACxg"
  },
  {
    "name": "松本清 六本木店",
    "japanese": "マツモトキヨシ 六本木店",
    "area": "六本木交差點",
    "kinds": [
      "藥妝"
    ],
    "walk": {
      "minutes": 3
    },
    "note": "就在六本木交叉口，買日用品可與便利商店排在一起。",
    "mapQuery": "マツモトキヨシ 六本木店 港区六本木6-1-26",
    "address": "港区六本木6-1-26",
    "official": "https://www.matsukiyococokara-online.com/map?kid=10000440"
  },
  {
    "name": "Tully's Coffee 六本木店",
    "japanese": "タリーズコーヒー 六本木店",
    "area": "六本木交差點",
    "kinds": [
      "早餐",
      "咖啡"
    ],
    "walk": {
      "minutes": 3
    },
    "address": "東京都港区六本木5-1-3 ゴトウビルディング1ST 1F",
    "mapQuery": "タリーズコーヒー 六本木店 東京都港区 六本木5-1-3 ゴトウビルディング1ST 1F",
    "note": "地面層，早晨買咖啡與輕食方便。",
    "reference": "https://shop.tullys.co.jp/detail/1000675",
    "hours": "平日 07:00–21:00；週末 08:00–21:00",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "アマンド 六本木店",
    "japanese": "アマンド六本木店",
    "area": "六本木交差點",
    "kinds": [
      "咖啡",
      "甜點",
      "老舖",
      "洋食"
    ],
    "walk": {
      "minutes": 3
    },
    "address": "東京都港区六本木6-1-26",
    "mapQuery": "アマンド六本木店 東京都港区 六本木6-1-26",
    "note": "六本木交差點粉紅色招牌的昭和系咖啡洋菓子店，適合蛋糕、咖啡及懷舊洋食。",
    "reference": "https://www.roppongi-almond.jp/shop.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "炉家 YANEURA",
    "japanese": "炉家 YANEURA",
    "area": "六本木交差點",
    "kinds": [
      "和食",
      "海鮮"
    ],
    "walk": {
      "minutes": 4
    },
    "address": "東京都港区六本木4-10-5 日宝六本木410ビル 4F・5F",
    "mapQuery": "炉家 YANEURA 東京都港区六本木4-10-5",
    "note": "精緻爐端燒（炭火烤魚、當季蔬菜、土鍋飯），4F 吧檯適合兩人。午餐 ¥1,000–1,999；晚餐 ¥6,000–7,999／人；小菜費 ¥660，官網另列服務費10%。Tabelog 3.08（16則）。",
    "hours": "平日 11:30–15:00、18:00–翌02:00；週六及國定假日 18:00–翌02:00；週日休息",
    "official": "https://funholicjapan.co.jp/roka/",
    "reference": "https://tabelog.com/tokyo/A1307/A130701/13310812/",
    "caution": "步行為概估；午餐依食べログ店家資訊，官網僅列晚餐；聖誕及年末營業、服務費適用方式請確認。"
  },
  {
    "name": "六本木 Sicily",
    "japanese": "シシリア 六本木店（Sicilia）",
    "area": "六本木交差點",
    "kinds": [
      "洋食"
    ],
    "walk": {
      "minutes": 4
    },
    "note": "老派義式洋食，披薩、義大利麵。",
    "mapQuery": "シシリア 六本木店（Sicilia） 東京都港区六本木6-1-26 六本木天城ビル B1F",
    "address": "東京都港区六本木6-1-26 六本木天城ビル B1F",
    "reference": "https://app.notion.com/p/4247bd23412481cab766c3fcf071acbe"
  },
  {
    "name": "7-Eleven 六本木5丁目",
    "japanese": "セブンイレブン 港区六本木5-2-1",
    "area": "六本木東側",
    "kinds": [
      "便利商店",
      "ATM"
    ],
    "walk": {
      "minutes": 4
    },
    "address": "東京都港区六本木5-2-1",
    "mapQuery": "セブンイレブン 港区六本木5-2-1 東京都港区 六本木5-2-1",
    "note": "便利商店與 Seven Bank ATM，買熱食、飲水、早餐。",
    "hours": "24小時",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "ITALIAN & OYSTER SEASON",
    "japanese": "ITALIAN＆OYSTER SEASON 六本木",
    "area": "六本木東側",
    "kinds": [
      "牡蠣",
      "海鮮",
      "洋食"
    ],
    "walk": {
      "minutes": 4
    },
    "address": "東京都港区六本木5-1-11 三共無線六本木ビル2F",
    "mapQuery": "ITALIAN＆OYSTER SEASON 六本木 東京都港区 六本木5-1-11 三共無線六本木ビル2F",
    "note": "牡蠣義式料理，適合點加熱海鮮與義大利麵。",
    "hours": "一般營業 18:00 起",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "御曹司 きよやす邸",
    "japanese": "御曹司 きよやす邸 六本木店",
    "area": "六本木交差點",
    "kinds": [
      "蟹料理",
      "和食",
      "鐵板燒"
    ],
    "walk": {
      "minutes": 4
    },
    "address": "東京都港区六本木交差點附近",
    "mapQuery": "御曹司 きよやす邸 六本木店 東京都港区 六本木交差點附近",
    "note": "和式空間，活蟹、和牛鐵板燒，適合紀念日；預算較高。",
    "reference": "https://www.kiyoyasutei.com/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "叙々苑 六本木本店",
    "japanese": "叙々苑 六本木本店",
    "area": "六本木交差點",
    "kinds": [
      "燒肉"
    ],
    "walk": {
      "minutes": 5
    },
    "note": "燒肉候選，可點牛舌。",
    "mapQuery": "叙々苑 六本木本店 東京都港区六本木7-14-4 レム六本木ビル2F",
    "address": "東京都港区六本木7-14-4 レム六本木ビル2F",
    "reference": "https://app.notion.com/p/4237bd234124819a8383f694ff708e14"
  },
  {
    "name": "六本木站 4a 地面電梯",
    "japanese": "メトロシティ六本木",
    "area": "六本木交差點",
    "kinds": [
      "車站"
    ],
    "walk": {
      "minutes": 5
    },
    "note": "過六本木通，找 4a 的電梯標誌，進站後選 2 番線北千住方面。",
    "mapQuery": "メトロシティ六本木 港区六本木7-14-11",
    "address": "港区六本木7-14-11",
    "official": "https://www.tokyometro.jp/news/2021/212036.html"
  },
  {
    "name": "椿屋珈琲 六本木茶寮",
    "japanese": "椿屋珈琲 六本木茶寮",
    "area": "六本木交差點",
    "kinds": [
      "早餐",
      "咖啡",
      "甜點"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木6-2-35 2F",
    "mapQuery": "椿屋珈琲 六本木茶寮 東京都港区 六本木6-2-35 2F",
    "note": "大正浪漫風格、虹吸咖啡與蛋糕，想坐下休息可優先考慮；位於2F。",
    "reference": "https://www.towafood-net.co.jp/shops/4000-10/",
    "hours": "09:00–22:30",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "FamilyMart 六本木3丁目",
    "japanese": "ファミリーマート 六本木3-11-10",
    "area": "六本木東側",
    "kinds": [
      "便利商店"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木3-11-10",
    "mapQuery": "ファミリーマート 六本木3-11-10 東京都港区 六本木3-11-10",
    "note": "交差點東北側便利商店，回飯店前補貨。",
    "hours": "24小時",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "7-Eleven 六本木7丁目",
    "japanese": "セブンイレブン 六本木7-14-23",
    "area": "六本木交差點",
    "kinds": [
      "便利商店",
      "ATM"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木7-14-23",
    "mapQuery": "セブンイレブン 六本木7-14-23 東京都港区 六本木7-14-23",
    "note": "飯店北側補給點，有跨國提款需求可查 Seven Bank ATM。",
    "hours": "24小時",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "杉藥局 六本木店",
    "japanese": "スギ薬局 六本木店",
    "area": "六本木交差點",
    "kinds": [
      "藥妝"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木駅4a出口附近",
    "mapQuery": "スギ薬局 六本木店 東京都港区 六本木駅4a出口附近",
    "note": "由飯店常見問答確認的藥妝替代選擇。",
    "reference": "https://www.jalan.net/yad331404/qa/?distCd=01&screenId=UWW3071&smlCd=136802&yadNo=331404",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "六本木 かき心",
    "japanese": "牡蠣料理ダイニング 六本木 かき心",
    "area": "六本木東側",
    "kinds": [
      "牡蠣",
      "海鮮",
      "和食"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木3-10-11 青木ビルB1",
    "mapQuery": "牡蠣料理ダイニング 六本木 かき心 東京都港区 六本木3-10-11 青木ビルB1",
    "note": "牡蠣與松阪牛料理，可選烤牡蠣、牡蠣鍋等熟食。地下室；晚餐候選。",
    "hours": "一般營業 18:00 起",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "たんや又兵衛 六本木本店",
    "japanese": "たんや又兵衛 六本木本店",
    "area": "六本木東側",
    "kinds": [
      "牛舌",
      "燒肉",
      "老舖"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木3-13-8 斉藤ビル2F",
    "mapQuery": "たんや又兵衛 六本木本店 東京都港区 六本木3-13-8 斉藤ビル2F",
    "note": "高價位牛舌專門店，適合重視厚切牛舌及炭烤熟食。",
    "reference": "https://tabelog.com/tokyo/A1307/A130701/13001217/",
    "hours": "一般營業 17:30 起",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "祇園亭",
    "japanese": "祇園亭 六本木",
    "area": "六本木東側",
    "kinds": [
      "牛舌",
      "和食"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木3-13-8 斉藤ビル1F",
    "mapQuery": "祇園亭 六本木 東京都港区 六本木3-13-8 斉藤ビル1F",
    "note": "牛舌、壽喜燒與涮涮鍋；平日午餐候選。",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "北歐料理 Lilla Dalarna",
    "japanese": "北欧料理リラ・ダーラナ",
    "area": "六本木 Hills",
    "kinds": [
      "洋食",
      "老舖"
    ],
    "walk": {
      "minutes": 5
    },
    "address": "東京都港区六本木6-2-7 ダイカンビル2F",
    "mapQuery": "北欧料理リラ・ダーラナ 東京都港区 六本木6-2-7 ダイカンビル2F",
    "note": "北歐家庭料理，瑞典肉丸等熟食，與一般日式餐廳不同。",
    "reference": "https://tabelog.com/tokyo/A1307/A130701/13001956/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "仙台牛舌 青葉",
    "japanese": "仙台 牛たん 青葉 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "牛舌"
    ],
    "walk": {
      "minutes": 6
    },
    "note": "North Tower B1。牛舌御膳附麥飯、山藥泥、牛尾湯，11:00 開店。",
    "mapQuery": "仙台 牛たん 青葉 六本木ヒルズ店 港区六本木6-2-31",
    "address": "港区六本木6-2-31",
    "official": "https://www.royal-shoji.co.jp/shop/75/"
  },
  {
    "name": "FamilyMart 六本木 Hills",
    "japanese": "ファミリーマート 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "便利商店"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木6-2-31 ノースタワー B1",
    "mapQuery": "ファミリーマート 六本木ヒルズ店 東京都港区 六本木6-2-31 ノースタワー B1",
    "note": "商場地下層，逛街順便補給。",
    "reference": "https://www.roppongihills.com/gourmet_shops/shops_list.html",
    "hours": "06:00–24:00",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Daily Yamazaki 六本木4丁目",
    "japanese": "デイリーヤマザキ 六本木4-9-5",
    "area": "六本木交差點",
    "kinds": [
      "便利商店"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木4-9-5 1F",
    "mapQuery": "デイリーヤマザキ 六本木4-9-5 東京都港区 六本木4-9-5 1F",
    "note": "往東京中城方向的便利商店。",
    "hours": "24小時",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "明治屋 六本木超市",
    "japanese": "明治屋 六本木ストアー",
    "area": "六本木交差點",
    "kinds": [
      "超市",
      "購物"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木",
    "mapQuery": "明治屋 六本木ストアー 東京都港区 六本木",
    "note": "高級食品超市，適合購買水果、進口食品與伴手禮。",
    "reference": "https://www.ractive-roppongi.com/officialguide/index.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "唐吉訶德 六本木店",
    "japanese": "ドン・キホーテ六本木店",
    "area": "六本木東側",
    "kinds": [
      "購物",
      "藥妝",
      "超市"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木",
    "mapQuery": "ドン・キホーテ六本木店 東京都港区 六本木",
    "note": "零食、日用品、旅行用品與伴手禮，夜間購物候選。",
    "reference": "https://www.donki.com/store/shop_detail.php?shop_id=31",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Ostrea 牡蠣餐廳",
    "japanese": "オストレア 六本木店",
    "area": "六本木交差點",
    "kinds": [
      "牡蠣",
      "海鮮",
      "洋食"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木7-15-17 ユニ六本木ビル1F",
    "mapQuery": "オストレア 六本木店 東京都港区 六本木7-15-17 ユニ六本木ビル1F",
    "note": "牡蠣專門餐廳，優先點烤牡蠣、牡蠣熟食；地面層。",
    "reference": "https://ostrea.jp/roppongi",
    "hours": "平日晚餐；週末有午餐，節日以店家公告為準",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Shake Shack 六本木",
    "japanese": "シェイクシャック 六本木店",
    "area": "六本木 Hills",
    "kinds": [
      "洋食",
      "速食"
    ],
    "walk": {
      "minutes": 6
    },
    "address": "東京都港区六本木6-2-31 ノースタワー1F",
    "mapQuery": "シェイクシャック 六本木店 東京都港区 六本木6-2-31 ノースタワー1F",
    "note": "地面層漢堡店，簡單吃午餐或晚餐。",
    "reference": "https://shakeshack.jp/locations/roppongi/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "北海道牡蠣 5坪",
    "japanese": "5坪 六本木",
    "area": "六本木東側",
    "kinds": [
      "牡蠣",
      "海鮮"
    ],
    "walk": {
      "minutes": 7
    },
    "address": "東京都港区六本木3-8-10 じゃるだんビル4F",
    "mapQuery": "5坪 六本木 東京都港区 六本木3-8-10 じゃるだんビル4F",
    "note": "小型牡蠣餐廳，晚餐可選烤或蒸牡蠣。",
    "hours": "一般營業 18:00–23:00",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "だし茶漬け えん",
    "japanese": "だし茶漬け えん 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "和食",
      "早餐",
      "定食"
    ],
    "walk": {
      "minutes": 7
    },
    "address": "東京都港区六本木ヒルズ",
    "mapQuery": "だし茶漬け えん 六本木ヒルズ店 東京都港区 六本木ヒルズ",
    "note": "高湯茶泡飯及外帶飯糰，選熟食配料，適合不想吃太油時。",
    "reference": "https://www.roppongihills.com/gourmet_shops/0344.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "出雲大社東京分祠",
    "japanese": "出雲大社東京分祠",
    "area": "六本木交差點",
    "kinds": [
      "神社",
      "文化"
    ],
    "walk": {
      "minutes": 7
    },
    "address": "東京都港区六本木",
    "mapQuery": "出雲大社東京分祠 東京都港区 六本木",
    "note": "市中心的出雲信仰據點，可搭配往美術館方向散步。",
    "reference": "https://izumotaisya-tokyobunshi.com/access",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "小山登美夫畫廊",
    "japanese": "小山登美夫ギャラリー 六本木",
    "area": "六本木 Hills",
    "kinds": [
      "美術館",
      "文化"
    ],
    "walk": {
      "minutes": 7
    },
    "address": "東京都港区六本木6-5-24 complex665 2F",
    "mapQuery": "小山登美夫ギャラリー 六本木 東京都港区 六本木6-5-24 complex665 2F",
    "note": "當代藝術畫廊，先看展期與年末營業。",
    "reference": "https://tomiokoyamagallery.com/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "銀座 篝 六本木 Hills 店",
    "japanese": "銀座 篝 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "拉麵"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "雞白湯拉麵，逛 Hills 時可順路。",
    "mapQuery": "銀座 篝 六本木ヒルズ店 東京都港区六本木6-4-1 六本木ヒルズ メトロハット ハリウッドプラザ B2F",
    "address": "東京都港区六本木6-4-1 六本木ヒルズ メトロハット ハリウッドプラザ B2F",
    "reference": "https://app.notion.com/p/4237bd23412481ca91fdcc5672d12d50"
  },
  {
    "name": "毛利庭園",
    "japanese": "毛利庭園 六本木ヒルズ",
    "area": "六本木 Hills",
    "kinds": [
      "燈飾",
      "散步"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "沿池畔看燈，飯店步行可達。",
    "mapQuery": "毛利庭園 六本木ヒルズ"
  },
  {
    "name": "六本木站 1c 電梯",
    "japanese": "六本木ヒルズ メトロハット",
    "area": "六本木 Hills",
    "kinds": [
      "車站"
    ],
    "walk": {
      "minutes": 8
    },
    "note": "西麻布方面改札，往 Hills 館內電梯；設備時段 06:00–翌日 00:20。",
    "mapQuery": "六本木ヒルズ メトロハット",
    "official": "https://www.tokyometro.jp/station/roppongi/accessibility/index.html"
  },
  {
    "name": "つるとんたん 六本木",
    "japanese": "TsuruTonTan UDON NOODLE Brasserie 六本木",
    "area": "六本木交差點",
    "kinds": [
      "烏龍麵",
      "和食"
    ],
    "walk": {
      "minutes": 8
    },
    "address": "東京都港区六本木7-8-6 アクソール六本木7F",
    "mapQuery": "TsuruTonTan UDON NOODLE Brasserie 六本木 東京都港区 六本木7-8-6 アクソール六本木7F",
    "note": "大碗烏龍麵，咖哩或明太奶油口味；注意現行店址在7丁目。",
    "reference": "https://www.tsurutontan.co.jp/shop/roppongi/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "HARBS 六本木 Hills",
    "japanese": "ハーブス 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "甜點",
      "咖啡"
    ],
    "walk": {
      "minutes": 8
    },
    "address": "東京都港区六本木ヒルズ",
    "mapQuery": "ハーブス 六本木ヒルズ店 東京都港区 六本木ヒルズ",
    "note": "水果千層與季節蛋糕，下午茶候選。",
    "reference": "https://www.roppongihills.com/gourmet_shops/0160.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "六本木 Hills",
    "japanese": "六本木ヒルズ 森タワー",
    "area": "六本木 Hills",
    "kinds": [
      "購物",
      "散步"
    ],
    "walk": {
      "minutes": 9
    },
    "note": "依館內樓層圖找 North Tower、毛利庭園與櫸坂。",
    "mapQuery": "六本木ヒルズ 森タワー",
    "official": "https://www.roppongihills.com/floor_map/"
  },
  {
    "name": "Eggs ’n Things",
    "japanese": "エッグスンシングス 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "早餐",
      "咖啡",
      "洋食"
    ],
    "walk": {
      "minutes": 9
    },
    "address": "東京都港区六本木ヒルズ",
    "mapQuery": "エッグスンシングス 六本木ヒルズ店 東京都港区 六本木ヒルズ",
    "note": "全天早餐、班尼迪克蛋、鬆餅，適合早午餐。",
    "reference": "https://www.roppongihills.com/gourmet_shops/0544.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "候布雄麵包甜點精品店",
    "japanese": "ラ ブティック ドゥ ジョエル・ロブション 六本木ヒルズ店",
    "area": "六本木 Hills",
    "kinds": [
      "甜點",
      "早餐",
      "麵包",
      "購物"
    ],
    "walk": {
      "minutes": 9
    },
    "address": "東京都港区六本木ヒルズ",
    "mapQuery": "ラ ブティック ドゥ ジョエル・ロブション 六本木ヒルズ店 東京都港区 六本木ヒルズ",
    "note": "買可頌、法式麵包、常溫甜點回飯店；主要為外帶。",
    "reference": "https://www.robuchon.jp/shop-list/laboutique-roppongi-hills",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "候布雄法式餐廳",
    "japanese": "ラトリエ ドゥ ジョエル・ロブション",
    "area": "六本木 Hills",
    "kinds": [
      "洋食"
    ],
    "walk": {
      "minutes": 9
    },
    "address": "東京都港区六本木6-10-1 ヒルサイド2F",
    "mapQuery": "ラトリエ ドゥ ジョエル・ロブション 東京都港区 六本木6-10-1 ヒルサイド2F",
    "note": "高級法式料理；聖誕期間有特別菜單，預算與訂位先確認。",
    "reference": "https://www.robuchon.jp/shop-list/latelier",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "EX Garden Cafe",
    "japanese": "イーエックス ガーデン カフェ",
    "area": "六本木 Hills",
    "kinds": [
      "咖啡",
      "洋食"
    ],
    "walk": {
      "minutes": 9
    },
    "address": "東京都港区テレビ朝日本社1F",
    "mapQuery": "イーエックス ガーデン カフェ 東京都港区 テレビ朝日本社1F",
    "note": "挑高玻璃中庭，地面層、有綠意，毛利庭園散步後休息。",
    "reference": "https://www.roppongihills.com/gourmet_shops/0322.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Bricolage Bread & Co.",
    "japanese": "ブリコラージュ ブレッド アンド カンパニー 六本木",
    "area": "六本木 Hills",
    "kinds": [
      "早餐",
      "咖啡"
    ],
    "walk": {
      "minutes": 10
    },
    "note": "櫸坂通 1F，地面層有麵包、咖啡與內用座位。",
    "mapQuery": "ブリコラージュ ブレッド アンド カンパニー 六本木",
    "official": "https://www.roppongihills.com/gourmet_shops/0287.html"
  },
  {
    "name": "Precce Premium 超市",
    "japanese": "プレッセプレミアム 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "超市"
    ],
    "walk": {
      "minutes": 10
    },
    "note": "Galleria B1。可買水果、便當、熟食，公告營業 08:00–23:00。",
    "mapQuery": "プレッセプレミアム 東京ミッドタウン店",
    "official": "https://www.tokyo-midtown.com/jp/restaurants/SOP0000136/"
  },
  {
    "name": "東京中城（六本木）",
    "japanese": "東京ミッドタウン 六本木 ガレリア",
    "area": "東京中城",
    "kinds": [
      "購物",
      "散步"
    ],
    "walk": {
      "minutes": 10
    },
    "note": "Galleria 連接超市、鰻魚餐廳與 Midtown Garden。",
    "mapQuery": "東京ミッドタウン 六本木 ガレリア",
    "official": "https://www.tokyo-midtown.com/jp/"
  },
  {
    "name": "六本木櫸坂通",
    "japanese": "六本木けやき坂通り",
    "area": "六本木 Hills",
    "kinds": [
      "燈飾",
      "散步"
    ],
    "walk": {
      "minutes": 10
    },
    "note": "12/23 可與毛利庭園一起看。",
    "mapQuery": "六本木けやき坂通り"
  },
  {
    "name": "虎屋 東京中城",
    "japanese": "とらや 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "甜點",
      "咖啡",
      "老舖",
      "購物"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区赤坂9-7-4 ガレリアB1",
    "mapQuery": "とらや 東京ミッドタウン店 東京都港区 赤坂9-7-4 ガレリアB1",
    "note": "羊羹、和菓子及傳統工藝主題；地下層。",
    "reference": "https://www.tokyo-midtown.com/jp/sp/restaurants/SOP0000041/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Le Pain Quotidien",
    "japanese": "ル・パン・コティディアン 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "早餐",
      "咖啡",
      "麵包",
      "洋食"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン プラザ1F",
    "mapQuery": "ル・パン・コティディアン 東京ミッドタウン店 東京都港区 東京ミッドタウン プラザ1F",
    "note": "地面層比利時風麵包咖啡店，早午餐、開放式三明治。",
    "reference": "https://www.tokyo-midtown.com/jp/floor/1f/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "ukafe",
    "japanese": "ukafe 東京ミッドタウン",
    "area": "東京中城",
    "kinds": [
      "咖啡",
      "定食"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン ガレリア2F",
    "mapQuery": "ukafe 東京ミッドタウン 東京都港区 東京ミッドタウン ガレリア2F",
    "note": "輕食與咖啡，逛中城時可用。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Maison Kayser",
    "japanese": "メゾンカイザー 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "麵包",
      "早餐"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン ガレリアB1",
    "mapQuery": "メゾンカイザー 東京ミッドタウン店 東京都港区 東京ミッドタウン ガレリアB1",
    "note": "法式麵包及可頌，可外帶作隔日早餐。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "茅乃舍 東京中城",
    "japanese": "茅乃舎 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "購物",
      "老舖"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン ガレリアB1",
    "mapQuery": "茅乃舎 東京ミッドタウン店 東京都港区 東京ミッドタウン ガレリアB1",
    "note": "高湯包、調味料等日本料理伴手禮。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "JEAN-PAUL HÉVIN",
    "japanese": "ジャン＝ポール・エヴァン 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "甜點",
      "購物"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン ガレリアB1",
    "mapQuery": "ジャン＝ポール・エヴァン 東京ミッドタウン店 東京都港区 東京ミッドタウン ガレリアB1",
    "note": "法式巧克力及甜點伴手禮。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "東京中城 Tomod's",
    "japanese": "トモズ 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "藥妝"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区東京ミッドタウン B1",
    "mapQuery": "トモズ 東京ミッドタウン店 東京都港区 東京ミッドタウン B1",
    "note": "逛中城時順路買藥妝及日用品。",
    "reference": "https://www.tokyo-midtown.com/jp/floor/b1/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "森美術館",
    "japanese": "森美術館",
    "area": "六本木 Hills",
    "kinds": [
      "美術館",
      "文化"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区六本木6-10-1 森タワー53F",
    "mapQuery": "森美術館 東京都港区 六本木6-10-1 森タワー53F",
    "note": "當代藝術展覽，與高樓景觀及 Hills 逛街搭配。",
    "reference": "https://www.mori.art.museum/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "東京 City View",
    "japanese": "東京シティビュー",
    "area": "六本木 Hills",
    "kinds": [
      "展望台",
      "文化"
    ],
    "walk": {
      "minutes": 10
    },
    "address": "東京都港区六本木6-10-1 森タワー52F",
    "mapQuery": "東京シティビュー 東京都港区 六本木6-10-1 森タワー52F",
    "note": "室內展望台，可看東京塔及城市夜景；需另查票券。",
    "reference": "https://tcv.roppongihills.com/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "まるや本店",
    "japanese": "まるや本店 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "鰻魚"
    ],
    "walk": {
      "minutes": 11
    },
    "note": "名古屋式鰻魚飯三吃，可與中城逛街排在同一餐。",
    "mapQuery": "まるや本店 東京ミッドタウン店 東京都港区赤坂9-7-4 東京ミッドタウン ガーデンテラス 3F",
    "address": "東京都港区赤坂9-7-4 東京ミッドタウン ガーデンテラス 3F",
    "reference": "https://app.notion.com/p/4247bd2341248195b522c4eb82039899"
  },
  {
    "name": "深川製磁茶室",
    "japanese": "FUKAGAWA-SEIJI 1894 ROYAL KILN & TEA",
    "area": "東京中城",
    "kinds": [
      "咖啡",
      "甜點",
      "工藝",
      "購物"
    ],
    "walk": {
      "minutes": 11
    },
    "address": "東京都港区東京ミッドタウン ガレリア3F",
    "mapQuery": "FUKAGAWA-SEIJI 1894 ROYAL KILN & TEA 東京都港区 東京ミッドタウン ガレリア3F",
    "note": "用有田燒瓷器體驗茶飲，亦可欣賞陶瓷，適合安靜休息。",
    "reference": "https://www.tokyo-midtown.com/jp/floor/3f/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "IDÉE SHOP / CAFÉ PARC",
    "japanese": "IDÉE SHOP/IDÉE CAFÉ PARC 東京ミッドタウン",
    "area": "東京中城",
    "kinds": [
      "咖啡",
      "工藝",
      "購物"
    ],
    "walk": {
      "minutes": 11
    },
    "address": "東京都港区東京ミッドタウン ガレリア3F",
    "mapQuery": "IDÉE SHOP/IDÉE CAFÉ PARC 東京ミッドタウン 東京都港区 東京ミッドタウン ガレリア3F",
    "note": "設計家具、生活選物與咖啡。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "日本橋木屋 東京中城",
    "japanese": "日本橋 木屋 東京ミッドタウン店",
    "area": "東京中城",
    "kinds": [
      "購物",
      "工藝",
      "老舖"
    ],
    "walk": {
      "minutes": 11
    },
    "address": "東京都港区東京ミッドタウン ガレリア3F",
    "mapQuery": "日本橋 木屋 東京ミッドタウン店 東京都港区 東京ミッドタウン ガレリア3F",
    "note": "日本廚具、刀具及生活工藝選物。",
    "reference": "https://www.tokyo-midtown.com/jp/floor/3f/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "三得利美術館",
    "japanese": "サントリー美術館",
    "area": "東京中城",
    "kinds": [
      "美術館",
      "文化"
    ],
    "walk": {
      "minutes": 11
    },
    "address": "東京都港区東京ミッドタウン ガレリア3F",
    "mapQuery": "サントリー美術館 東京都港区 東京ミッドタウン ガレリア3F",
    "note": "本次展覽：法華經藝術，古代至近世的造塔、寫經、佛像；12/23–28優先安排。",
    "reference": "https://www.suntory.co.jp/sma/exhibition/2026_4/index.html",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "麗思卡爾頓大廳酒廊",
    "japanese": "ザ・ロビーラウンジ ザ・リッツ・カールトン東京",
    "area": "東京中城",
    "kinds": [
      "咖啡",
      "甜點",
      "下午茶"
    ],
    "walk": {
      "minutes": 12
    },
    "address": "東京都港区東京ミッドタウン タワー45F",
    "mapQuery": "ザ・ロビーラウンジ ザ・リッツ・カールトン東京 東京都港区 東京ミッドタウン タワー45F",
    "note": "高樓景觀、咖啡與下午茶；節日套餐與座位先向飯店確認。",
    "reference": "https://www.tokyo-midtown.com/jp/shops/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Steak House Hama",
    "japanese": "ステーキハウス ハマ 六本木本店",
    "area": "六本木",
    "kinds": [
      "洋食"
    ],
    "walk": {
      "minutes": 13
    },
    "note": "鐵板燒牛排，適合安排午餐。",
    "mapQuery": "ステーキハウス ハマ 六本木本店 東京都港区六本木7-2-10",
    "address": "東京都港区六本木7-2-10",
    "reference": "https://app.notion.com/p/4247bd234124816b90a4e6b088a92442"
  },
  {
    "name": "中城花園",
    "japanese": "東京ミッドタウン ミッドタウンガーデン",
    "area": "東京中城",
    "kinds": [
      "燈飾",
      "散步"
    ],
    "walk": {
      "minutes": 13
    },
    "note": "中城聖誕主秀與散步道。",
    "mapQuery": "東京ミッドタウン ミッドタウンガーデン"
  },
  {
    "name": "21_21 DESIGN SIGHT",
    "japanese": "21_21 DESIGN SIGHT",
    "area": "東京中城",
    "kinds": [
      "美術館",
      "文化",
      "建築"
    ],
    "walk": {
      "minutes": 13
    },
    "address": "東京都港区赤坂9-7-6",
    "mapQuery": "21_21 DESIGN SIGHT 東京都港区 赤坂9-7-6",
    "note": "安藤忠雄設計；本次《方丈記》與小型建築展；12/27起休館，務必在12/23–26前往。",
    "reference": "https://www.2121designsight.jp/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "Brasserie Paul Bocuse Le Musée",
    "japanese": "ブラッスリー ポール・ボキューズ ミュゼ",
    "area": "國立新美術館",
    "kinds": [
      "洋食"
    ],
    "walk": {
      "minutes": 15
    },
    "note": "12/27 18:00 已訂兩位，位於國立新美術館 3F。",
    "mapQuery": "ブラッスリー ポール・ボキューズ ミュゼ 東京都港区六本木7-22-2 国立新美術館 3F",
    "address": "東京都港区六本木7-22-2 国立新美術館 3F",
    "reference": "https://app.notion.com/p/4237bd2341248185a3b5e58423160c13"
  },
  {
    "name": "國立新美術館",
    "japanese": "国立新美術館",
    "area": "國立新美術館",
    "kinds": [
      "美術館",
      "文化",
      "建築"
    ],
    "walk": {
      "minutes": 15
    },
    "address": "東京都港区六本木7-22-2",
    "mapQuery": "国立新美術館 東京都港区 六本木7-22-2",
    "note": "黑川紀章設計；12/27 已安排館內法餐，12/28起年末休館。",
    "reference": "https://www.nact.jp/information/inquiry/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "麻布十番商店街",
    "japanese": "麻布十番商店街",
    "area": "麻布十番",
    "kinds": [
      "購物",
      "散步",
      "文化"
    ],
    "walk": {
      "minutes": 15
    },
    "address": "東京都港区麻布十番",
    "mapQuery": "麻布十番商店街 東京都港区 麻布十番",
    "note": "六本木向南下坡可到，老舖與地方生活商圈，回程有上坡。",
    "reference": "https://www.azabujuban.or.jp/shop/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "浪花家總本店",
    "japanese": "浪花家総本店",
    "area": "麻布十番",
    "kinds": [
      "甜點",
      "老舖"
    ],
    "walk": {
      "minutes": 16
    },
    "address": "東京都港区麻布十番1-8-14",
    "mapQuery": "浪花家総本店 東京都港区 麻布十番1-8-14",
    "note": "傳統鯛魚燒，紅豆餡是特色。",
    "reference": "https://www.azabujuban.or.jp/shop/shop_category/eat/219/",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  },
  {
    "name": "豆源 麻布十番本店",
    "japanese": "豆源 麻布十番本店",
    "area": "麻布十番",
    "kinds": [
      "甜點",
      "老舖",
      "購物"
    ],
    "walk": {
      "minutes": 17
    },
    "address": "東京都港区麻布十番",
    "mapQuery": "豆源 麻布十番本店 東京都港区 麻布十番",
    "note": "江戶系豆菓子、米果與伴手禮。",
    "reference": "https://www.mamegen.com/?mode=f1",
    "caution": "步行為概估；12/23–29聖誕、年末營業及樓層通行請以官方或地圖當日資訊為準。"
  }
];
