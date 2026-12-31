/* COZY GUUI · Directions — language switch (EN / 中文 / 日本語 / 한국어) */
(function () {
  var GUIDE_URL = "https://cozy-guui-guest-guide.magnificenttick16.chatgpt.site";

  var D = {
    en: {
      title_hub: "How to Get Here · COZY GUUI",
      title_t1: "From Incheon Airport Terminal 1 · COZY GUUI",
      title_t2: "From Incheon Airport Terminal 2 · COZY GUUI",
      title_guui: "From Guui Station · COZY GUUI",
      nav_lang: "Language",
      hub_eyebrow: "GETTING HERE",
      hub_title: "How to Get Here",
      hub_lead: "Pick where you're starting from and watch the short video. Each one walks you to COZY GUUI step by step — no login needed.",
      card_t1: "Incheon Airport · Terminal 1",
      card_t2: "Incheon Airport · Terminal 2",
      card_guui: "Guui Station · Line 2",
      desc_t1: "Airport bus to Gangbyeon Station, then on foot",
      desc_t2: "Bus 6705A from B1 Platform 19, then on foot",
      desc_guui: "A short walk from Exit 1",
      dur_t1: "1 min 36 sec",
      dur_t2: "2 min 16 sec",
      dur_guui: "2 min 53 sec",
      watch: "Watch video",
      guide_title: "Full COZY GUUI Guest Guide",
      guide_desc: "Heating, washing machine, kitchen, Wi-Fi and 12 routes around Seoul — everything for your stay.",
      guide_open: "Open the guide ↗",
      back: "All directions",
      video_h2: "Route video",
      steps_h2: "At a glance",
      others_h2: "Other ways to COZY GUUI",
      other_t1: "From Terminal 1",
      other_t2: "From Terminal 2",
      other_guui: "From Guui Station",
      guide_short: "COZY GUUI Guest Guide",
      video_fallback: "Your browser can't play this video. Open the video file instead.",
      eyebrow_t1: "INCHEON AIRPORT · TERMINAL 1",
      title_t1h: "From Terminal 1 to COZY GUUI",
      lead_t1: "By airport bus to Gangbyeon Station, then a short walk to COZY GUUI. Watch the video for the full route.",
      s_t1_1: "Exit through Area B and head to Exit 4.",
      s_t1_2: "Buy your bus ticket before boarding.",
      s_t1_3: "Get off at Gangbyeon Station (D) in front of Techno Mart, then cross the street to Station (C).",
      s_t1_4: "Follow the video on foot to COZY GUUI.",
      eyebrow_t2: "INCHEON AIRPORT · TERMINAL 2",
      title_t2h: "From Terminal 2 to COZY GUUI",
      lead_t2: "Bus 6705A from B1 Platform 19 to Gangbyeon Station, then a short walk to COZY GUUI.",
      s_t2_1: "Go down to B1 — don't take the ground-floor exit.",
      s_t2_2: "Buy your bus ticket before boarding, then go to Platform 19.",
      s_t2_3: "Take Bus 6705A. At Gangbyeon Station (C) in front of Techno Mart, transfer to Bus Gwangjin 03 or 04.",
      s_t2_4: "Follow the video on foot to COZY GUUI.",
      eyebrow_guui: "SUBWAY LINE 2 · GUUI STATION",
      title_guuih: "From Guui Station to COZY GUUI",
      lead_guui: "Everything on foot from Guui Station. Watch the video and follow along.",
      s_guui_1: "Leave Guui Station through Exit 1.",
      s_guui_2: "Keep straight, then turn right at the end of the passageway.",
      s_guui_3: "Keep going straight along the main street.",
      s_guui_4: "Turn left into the alley, as shown in the video.",
      s_guui_5: "Follow the video to the entrance of COZY GUUI."
    },
    ko: {
      title_hub: "찾아오는 길 · COZY GUUI",
      title_t1: "인천공항 제1터미널에서 · COZY GUUI",
      title_t2: "인천공항 제2터미널에서 · COZY GUUI",
      title_guui: "구의역에서 · COZY GUUI",
      nav_lang: "언어",
      hub_eyebrow: "오시는 길",
      hub_title: "찾아오는 길",
      hub_lead: "출발지를 고르고 짧은 영상을 시청하세요. 공항버스나 지하철에서 COZY GUUI까지 가는 길을 차근차근 안내합니다. 로그인은 필요 없습니다.",
      card_t1: "인천공항 · 제1터미널",
      card_t2: "인천공항 · 제2터미널",
      card_guui: "구의역 · 2호선",
      desc_t1: "공항버스로 강변역까지, 그다음 도보",
      desc_t2: "B1 19번 승강장에서 6705A번 버스, 그다음 도보",
      desc_guui: "1번 출구에서 도보 몇 분",
      dur_t1: "1분 36초",
      dur_t2: "2분 16초",
      dur_guui: "2분 53초",
      watch: "영상 보기",
      guide_title: "COZY GUUI 전체 가이드",
      guide_desc: "난방, 세탁기, 주방, Wi-Fi와 서울 12개 여행 코스까지 — 숙박에 필요한 모든 안내.",
      guide_open: "가이드 열기 ↗",
      back: "전체 안내",
      video_h2: "경로 영상",
      steps_h2: "한눈에 보기",
      others_h2: "다른 출발지에서 오시는 길",
      other_t1: "제1터미널에서",
      other_t2: "제2터미널에서",
      other_guui: "구의역에서",
      guide_short: "COZY GUUI 가이드북",
      video_fallback: "브라우저에서 영상을 재생할 수 없습니다. 영상 파일을 열어 보세요.",
      eyebrow_t1: "인천공항 · 제1터미널",
      title_t1h: "제1터미널에서 COZY GUUI까지",
      lead_t1: "공항버스로 강변역까지 간 뒤 도보로 COZY GUUI에 도착합니다. 전체 경로는 영상을 확인하세요.",
      s_t1_1: "Area B를 통해 나가서 4번 출구로 이동하세요.",
      s_t1_2: "탑승 전에 버스표를 구매하세요.",
      s_t1_3: "테크노마트 앞 강변역 (D) 정류장에서 내려, 길을 건너 (C) 정류장으로 이동하세요.",
      s_t1_4: "영상에 따라 도보로 COZY GUUI까지 오세요.",
      eyebrow_t2: "인천공항 · 제2터미널",
      title_t2h: "제2터미널에서 COZY GUUI까지",
      lead_t2: "B1 19번 승강장에서 6705A번 버스를 타고 강변역까지 간 뒤, 도보로 COZY GUUI에 도착합니다.",
      s_t2_1: "지상 출구가 아닌 지하 1층(B1)으로 내려가세요.",
      s_t2_2: "탑승 전에 버스표를 구매하고 19번 승강장으로 이동하세요.",
      s_t2_3: "6705A번 버스를 타고, 테크노마트 앞 강변역 (C)에서 광진 03번 또는 04번 버스로 환승하세요.",
      s_t2_4: "영상에 따라 도보로 COZY GUUI까지 오세요.",
      eyebrow_guui: "지하철 2호선 · 구의역",
      title_guuih: "구의역에서 COZY GUUI까지",
      lead_guui: "구의역에서 내려 도보로 오는 길입니다. 영상을 보며 따라오세요.",
      s_guui_1: "구의역 1번 출구로 나오세요.",
      s_guui_2: "직진하다가 통로 끝에서 오른쪽으로 꺾으세요.",
      s_guui_3: "큰길을 따라 계속 직진하세요.",
      s_guui_4: "영상처럼 골목으로 좌회전하세요.",
      s_guui_5: "영상을 따라 COZY GUUI 입구까지 오세요."
    },
    zh: {
      title_hub: "如何到达 · COZY GUUI",
      title_t1: "从仁川机场第1航站楼出发 · COZY GUUI",
      title_t2: "从仁川机场第2航站楼出发 · COZY GUUI",
      title_guui: "从九宜站出发 · COZY GUUI",
      nav_lang: "语言",
      hub_eyebrow: "如何到达",
      hub_title: "如何到达",
      hub_lead: "选择你的出发地，观看短视频。每段视频都会一步步带你走到 COZY GUUI，无需登录。",
      card_t1: "仁川机场 · 第1航站楼",
      card_t2: "仁川机场 · 第2航站楼",
      card_guui: "九宜站 · 2号线",
      desc_t1: "乘机场巴士到江边站，然后步行",
      desc_t2: "在地下一层 19 号站台乘 6705A 路巴士，然后步行",
      desc_guui: "从 1 号出口步行几分钟",
      dur_t1: "1分36秒",
      dur_t2: "2分16秒",
      dur_guui: "2分53秒",
      watch: "观看视频",
      guide_title: "COZY GUUI 住客指南",
      guide_desc: "暖气、洗衣机、厨房、Wi-Fi 以及首尔 12 条游览路线——入住所需的一切。",
      guide_open: "打开指南 ↗",
      back: "全部路线",
      video_h2: "路线视频",
      steps_h2: "路线概览",
      others_h2: "其他出发地",
      other_t1: "从第1航站楼",
      other_t2: "从第2航站楼",
      other_guui: "从九宜站",
      guide_short: "COZY GUUI 住客指南",
      video_fallback: "您的浏览器无法播放此视频。请打开视频文件。",
      eyebrow_t1: "仁川机场 · 第1航站楼",
      title_t1h: "从第1航站楼到 COZY GUUI",
      lead_t1: "乘机场巴士到江边站，再步行片刻即可到达 COZY GUUI。完整路线请观看视频。",
      s_t1_1: "从 Area B 出口出来，前往 4 号出口。",
      s_t1_2: "上车前请先购买车票。",
      s_t1_3: "在 Techno Mart 前的江边站 (D) 下车，过马路到 (C) 站。",
      s_t1_4: "跟着视频步行前往 COZY GUUI。",
      eyebrow_t2: "仁川机场 · 第2航站楼",
      title_t2h: "从第2航站楼到 COZY GUUI",
      lead_t2: "在地下一层 19 号站台乘 6705A 路巴士到江边站，然后步行前往 COZY GUUI。",
      s_t2_1: "请下到地下一层（B1），不要走地面出口。",
      s_t2_2: "上车前购买车票，然后前往 19 号站台。",
      s_t2_3: "乘坐 6705A 路巴士，在 Techno Mart 前的江边站 (C) 换乘广津 03 或 04 路巴士。",
      s_t2_4: "跟着视频步行前往 COZY GUUI。",
      eyebrow_guui: "地铁 2 号线 · 九宜站",
      title_guuih: "从九宜站到 COZY GUUI",
      lead_guui: "从九宜站出发全程步行。请观看视频并跟着走。",
      s_guui_1: "从九宜站 1 号出口出来。",
      s_guui_2: "一直直走，在通道尽头右转。",
      s_guui_3: "沿大路继续直走。",
      s_guui_4: "像视频里那样左转进入小巷。",
      s_guui_5: "跟着视频走到 COZY GUUI 入口。"
    },
    ja: {
      title_hub: "アクセスのご案内 · COZY GUUI",
      title_t1: "仁川空港 第1ターミナルから · COZY GUUI",
      title_t2: "仁川空港 第2ターミナルから · COZY GUUI",
      title_guui: "九宜（クイ）駅から · COZY GUUI",
      nav_lang: "言語",
      hub_eyebrow: "アクセスのご案内",
      hub_title: "アクセスのご案内",
      hub_lead: "出発地を選んで短い動画をご覧ください。空港バスや地下鉄から COZY GUUI までの道のりを順番にご案内します。ログインは不要です。",
      card_t1: "仁川空港 · 第1ターミナル",
      card_t2: "仁川空港 · 第2ターミナル",
      card_guui: "九宜（クイ）駅 · 2号線",
      desc_t1: "空港バスで江辺駅へ、そこから徒歩",
      desc_t2: "地下1階19番乗り場から6705A番バス、そこから徒歩",
      desc_guui: "1番出口から徒歩数分",
      dur_t1: "1分36秒",
      dur_t2: "2分16秒",
      dur_guui: "2分53秒",
      watch: "動画を見る",
      guide_title: "COZY GUUI ゲストガイド",
      guide_desc: "暖房、洗濯機、キッチン、Wi-Fi、ソウル12コースまで—ご滞在に必要なすべてのご案内。",
      guide_open: "ガイドを開く ↗",
      back: "すべてのルート",
      video_h2: "ルート動画",
      steps_h2: "ルート概要",
      others_h2: "ほかの出発地から",
      other_t1: "第1ターミナルから",
      other_t2: "第2ターミナルから",
      other_guui: "九宜駅から",
      guide_short: "COZY GUUI ゲストガイド",
      video_fallback: "この動画を再生できません。動画ファイルを開いてください。",
      eyebrow_t1: "仁川空港 · 第1ターミナル",
      title_t1h: "第1ターミナルから COZY GUUI へ",
      lead_t1: "空港バスで江辺駅へ行き、そこから徒歩で COZY GUUI へ。詳しいルートは動画でご確認ください。",
      s_t1_1: "エリアBを抜けて4番出口へ進みます。",
      s_t1_2: "乗車前にバスチケットを購入します。",
      s_t1_3: "テクノマート前の江辺駅(D)停留所で下車し、道を渡って(C)停留所へ。",
      s_t1_4: "動画に沿って徒歩で COZY GUUI へ。",
      eyebrow_t2: "仁川空港 · 第2ターミナル",
      title_t2h: "第2ターミナルから COZY GUUI へ",
      lead_t2: "地下1階19番乗り場から6705A番バスで江辺駅へ、そこから徒歩で COZY GUUI へ。",
      s_t2_1: "地上階の出口ではなく地下1階（B1）へ下ります。",
      s_t2_2: "乗車前にチケットを買い、19番乗り場へ進みます。",
      s_t2_3: "6705A番バスに乗り、テクノマート前の江辺駅(C)で広津03・04番バスに乗り換えます。",
      s_t2_4: "動画に沿って徒歩で COZY GUUI へ。",
      eyebrow_guui: "地下鉄2号線 · 九宜（クイ）駅",
      title_guuih: "九宜駅から COZY GUUI へ",
      lead_guui: "九宜駅からは徒歩でお越しいただけます。動画を見ながら進んでください。",
      s_guui_1: "九宜駅の1番出口を出ます。",
      s_guui_2: "まっすぐ進み、通路の突き当たりで右折します。",
      s_guui_3: "大通りをまっすぐ進みます。",
      s_guui_4: "動画のように路地へ左折します。",
      s_guui_5: "動画に沿って COZY GUUI の入口までお越しください。"
    }
  };

  var HTML_LANG = { en: "en", ko: "ko", zh: "zh-Hans", ja: "ja" };
  var STORE_KEY = "cozyguui-directions-lang";
  var page = (document.body && document.body.getAttribute("data-page")) || "hub";

  function normalize(code) {
    if (!code) return null;
    var c = String(code).toLowerCase();
    if (c.indexOf("ko") === 0) return "ko";
    if (c.indexOf("zh") === 0) return "zh";
    if (c.indexOf("ja") === 0) return "ja";
    if (c.indexOf("en") === 0) return "en";
    return null;
  }

  function detect() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved && D[saved]) return saved;
    } catch (e) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var n = normalize(list[i]);
      if (n) return n;
    }
    return "en";
  }

  function apply(lang) {
    var dict = D[lang] || D.en;
    var htmlLang = HTML_LANG[lang] || "en";
    document.documentElement.setAttribute("lang", htmlLang);

    var title = dict["title_" + page];
    if (title) document.title = title;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] != null) nodes[i].textContent = dict[key];
    }
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var akey = ariaNodes[j].getAttribute("data-i18n-aria");
      if (dict[akey] != null) ariaNodes[j].setAttribute("aria-label", dict[akey]);
    }
    var buttons = document.querySelectorAll(".languages button[data-lang]");
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].setAttribute("aria-pressed", buttons[k].getAttribute("data-lang") === lang ? "true" : "false");
    }
    document.documentElement.setAttribute("data-lang", lang);
  }

  function setLang(lang) {
    if (!D[lang]) lang = "en";
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply(lang);
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    while (t && t !== document) {
      if (t.getAttribute && t.getAttribute("data-lang") && t.closest && t.closest(".languages")) {
        setLang(t.getAttribute("data-lang"));
        return;
      }
      t = t.parentNode;
    }
  });

  window.COZY_GUIDE_URL = GUIDE_URL;
  apply(detect());
})();
