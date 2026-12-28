/*
 * data/city_map.js
 * 汐川市（XiChuan City）全域扩容测绘与态势地图单一数据源（v16 · 1680x1080 · 纯 ES5 · 零外链）。
 * 保留原核心六区与 12 处经典地标，向外圈自然拓出北郊旧轨、跨海空港、南岸深水港与东湾算力园四大板块。
 * 配合 src/app/city_map.js 渲染双态主题（Lv.1 典藏测绘纸感 ↔ Lv.2/3 暗房胶片态势图）与 LOD 缩放分级。
 */
window.CITY_MAP_DATA = {
  viewBox: { w: 1680, h: 1080, pad: 34 },
  grid: {
    cols: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"],
    rows: ["1", "2", "3", "4", "5", "6", "7", "8"]
  },
  presets: [
    { id: "all", label: "全市全景", x: 840, y: 540, zoom: 1.0 },
    { id: "core", label: "静港核心", x: 820, y: 595, zoom: 1.75 },
    { id: "port", label: "临港 / 南岸", x: 520, y: 840, zoom: 1.65 },
    { id: "north", label: "高新 / 北郊", x: 690, y: 260, zoom: 1.65 },
    { id: "east", label: "滨江 / 东湾", x: 1260, y: 410, zoom: 1.65 },
    { id: "west", label: "跨海 / 空港", x: 260, y: 550, zoom: 1.65 }
  ],
  meta: {
    kicker: "XICHUAN CARTOGRAPHY // GRID 0904 · EXPANDED",
    titleLv1: "汐川市全域行政区划与合作网点测绘图",
    titleLv3: "汐川市全域沉余态势与四司布防密图",
    subLv1: "收录静港核心、临港南岸、高新北郊、滨江东湾与跨海空港十大片区协作网点；支持滚轮缩放、左键拖拽与区域快切。",
    subLv3: "暗房密图模式：同步标出 SY-01 ~ SY-04 真实驻地、四司互嫌链路、F-13/F-14 跨区暗线、六大预留灰区与 Godot 4 场景标签。",
    stampLv1: "常规测绘",
    stampLv2: "内部密图",
    stampLv3: "未核销态势",
    scaleLabel: "比例尺 1 : 65,000",
    coordNote: "汐川市全域测绘基准 · 区号 0904 · 邮编段 904000–904999 · 滚轮缩放自动触发 3 级 LOD 显隐",
    exportBtn: "导出当前主题地图 .svg",
    resetViewBtn: "重置全景",
    inspectorEmpty: "点击地图上任意四司据点、外勤地标、跨区连线、片区或预留灰区，在此查阅分级档案、关联案件与 Godot 场景标签。"
  },

  layers: [
    { id: "hqs", label: "四司据点 (SY-01~04)", defaultOn: true },
    { id: "landmarks", label: "外勤与案发地标 (24)", defaultOn: true },
    { id: "rivalries", label: "互嫌与暗线连线 (8)", defaultOn: true },
    { id: "grayZones", label: "外部势力预留灰区 (6)", defaultOn: true },
    { id: "transit", label: "轻轨与干道标注", defaultOn: true }
  ],

  geography: {
    contours: [
      "M 34 310 Q 120 275 180 215 T 310 130",
      "M 34 265 Q 105 235 156 185 T 265 110",
      "M 34 218 Q 86 196 128 158 T 212 96"
    ],
    hillLabel: { x: 108, y: 152, text: "西山余脉 186m" },

    waterMain: "M 762 34 C 764 132, 766 234, 786 362 C 816 480, 934 498, 1024 536 C 1116 574, 1188 614, 1310 642 L 1646 670 L 1646 1046 L 968 1046 C 1018 920, 1054 812, 1064 724 C 1074 674, 1028 614, 944 572 C 860 530, 792 496, 754 434 C 720 374, 712 248, 706 34 Z",
    waterPort: "M 34 785 C 145 792, 265 794, 388 800 C 510 806, 610 822, 712 852 C 790 874, 845 920, 882 1046 L 34 1046 Z",
    bathymetry: [
      "M 1058 1046 C 1104 940, 1146 820, 1172 740 C 1196 672, 1340 698, 1646 728",
      "M 1188 1046 C 1236 952, 1280 854, 1332 802 C 1384 750, 1480 762, 1646 786",
      "M 1340 1046 C 1396 966, 1468 890, 1646 862"
    ],
    piers: [
      "M 375 800 L 375 832 L 412 832 L 412 802",
      "M 435 804 L 435 838 L 472 838 L 472 807",
      "M 498 810 L 498 844 L 536 844 L 536 814",
      "M 566 818 L 566 854 L 608 854 L 608 824",
      "M 642 832 L 642 872 L 688 872 L 688 842"
    ],
    waterLabels: [
      { x: 748, y: 310, text: "汐 江  XI RIVER", rot: 74 },
      { x: 1335, y: 845, text: "静 港 湾", rot: 0, big: true },
      { x: 1335, y: 868, text: "JINGGANG BAY", rot: 0, sub: true },
      { x: 455, y: 1018, text: "临港—南岸深水货运航道 · 1–7 号泊位", rot: 0, sub: true },
      { x: 152, y: 920, text: "西海跨湾航道", rot: 0, sub: true }
    ],

    highways: [
      { name: "西环快速路（北延至北郊旧轨）", d: "M 465 92 L 465 284 L 458 425 Q 454 520 444 595 L 438 775 L 438 925" },
      { name: "东纬干道（西接跨海大桥 / 东连东湾算力园）", d: "M 48 595 L 245 595 L 444 595 L 688 588 Q 800 586 882 576 L 1038 472 L 1245 362 L 1475 340 L 1646 336" },
      { name: "纬七高架（空港快线—高新—滨江—东湾）", d: "M 120 360 L 340 388 L 458 392 L 736 386 L 848 382 L 1125 366 L 1475 366 L 1646 366" },
      { name: "城南—南岸货运干线", d: "M 210 715 L 438 716 L 648 710 L 842 728 L 972 792 L 1012 965" },
      { name: "静港滨海路", d: "M 698 588 L 710 722 L 730 960" },
      { name: "北郊旧轨并行公路", d: "M 360 120 L 725 120 L 1160 132 L 1445 210" }
    ],

    rails: [
      {
        name: "轻轨 1 号线（空港—静港—东湾东西干线）",
        d: "M 148 355 L 265 510 L 365 556 L 456 556 L 626 596 L 838 648 L 944 518 L 1112 398 L 1272 306 L 1475 350",
        stations: [
          { x: 148, y: 355, name: "空港 T2 站" },
          { x: 456, y: 556, name: "城西立交站" },
          { x: 626, y: 596, name: "康居北站" },
          { x: 838, y: 648, name: "东纬旧街站" },
          { x: 1112, y: 398, name: "镜湖广场站" },
          { x: 1475, y: 350, name: "东湾算力站" }
        ]
      },
      {
        name: "轻轨 2 号线（北郊—高新—临港南岸线）",
        d: "M 598 118 L 598 290 L 598 426 L 626 596 L 546 706 L 490 752 L 525 952",
        stations: [
          { x: 598, y: 290, name: "北电南站" },
          { x: 598, y: 426, name: "纬七园站" },
          { x: 546, y: 706, name: "铁西站" },
          { x: 525, y: 952, name: "潮汐驳岸站" }
        ]
      },
      {
        name: "北郊停运旧货运铁道（废弃编组支线）",
        d: "M 390 102 L 560 112 L 820 118 L 1135 124 L 1220 205",
        stations: [
          { x: 560, y: 112, name: "旧北站调车场" }
        ]
      }
    ],

    bridges: [
      { x: 206, y: 595, name: "跨海大桥", dir: "h" },
      { x: 772, y: 386, name: "镜湖隧道", dir: "h" },
      { x: 932, y: 536, name: "东纬大桥", dir: "d" },
      { x: 656, y: 710, name: "铁西跨江桥", dir: "h" },
      { x: 735, y: 120, name: "北郊铁桥", dir: "h" }
    ]
  },

  districts: [
    {
      id: "DIST-GX",
      name: "高新西区 · 纬七软件园",
      shortName: "高新西区",
      code: "ZONE-02 // 904207",
      polygon: "456,288 704,288 718,454 456,454",
      labelPos: { x: 642, y: 310 },
      tone: "tech",
      descLv1: "现代化科技园区与企业灾备机房集中带，灰镜数据（GMDT）驻地所在。",
      descLv3: "SY-02 信息清洗主阵地（蔡刀 / 菜刀坐镇）；周边混杂大量外包作坊、野生爬网论坛与暗网信息贩子。"
    },
    {
      id: "DIST-BJ",
      name: "滨江商务区 CBD",
      shortName: "滨江商务区",
      code: "ZONE-03 // 904319",
      polygon: "804,242 1272,242 1312,514 1028,508 832,428",
      labelPos: { x: 1036, y: 266 },
      tone: "cbd",
      descLv1: "汐江北岸摩天楼群与金融法务核心区，衡度风控（HDRA）与正衡律所驻地。",
      descLv3: "SY-03 契约与内审总部（周航 / 航队坐镇）；同样是私营善后竞品、资本暗线与神秘对口机构的博弈场。"
    },
    {
      id: "DIST-JG",
      name: "静港老城区（东纬旧街）",
      shortName: "静港老城区",
      code: "ZONE-04 // 904044",
      polygon: "654,488 894,508 1018,620 968,698 668,684",
      labelPos: { x: 806, y: 512 },
      tone: "old",
      descLv1: "老写字楼、无电梯旧小区与街角小店交错的老城核心；安序旧厦仅为普通商住混用楼。",
      descLv3: "SY-04 驻地枢纽：夹在全城正中，天然承接民生烂账与跨级虚标单，亦含东纬夜市与暗门风俗街双核市井泄压阀。"
    },
    {
      id: "DIST-LG",
      name: "临港工业区（铁西货场）",
      shortName: "临港工业区",
      code: "ZONE-01 // 904108",
      polygon: "336,672 644,672 658,790 336,778",
      labelPos: { x: 405, y: 694 },
      tone: "port",
      descLv1: "重型物流、铁路货场与老旧仓库片区，磐固仓储（PGCL）三号库所在。",
      descLv3: "SY-01 硬封存重地（马哥与梁昂 / 狼搭档驻守）；紧邻临港旧货黑市与野路子清运车队。"
    },
    {
      id: "DIST-CX",
      name: "城西立交枢纽",
      shortName: "城西立交",
      code: "NODE-W3",
      polygon: "338,498 578,498 582,646 338,646",
      labelPos: { x: 392, y: 522 },
      tone: "hub",
      descLv1: "通往高新、临港、跨海大桥与静港的立体交通环线，夜间偶有路边摊。",
      descLv3: "三号桥洞为俞sir（大仙）夜间算命摊，也是 SY-04 截获民间异常苗头的野生前哨。"
    },
    {
      id: "DIST-CN",
      name: "城南旧货与旧巷区",
      shortName: "城南旧货区",
      code: "NODE-S7",
      polygon: "682,706 968,716 982,850 688,850",
      labelPos: { x: 896, y: 736 },
      tone: "south",
      descLv1: "旧货地下市场、体育馆外街与老旧住宅交界带，人流杂、监控盲区多。",
      descLv3: "R-04《加十元忘记前世》事发地（城南旧货街 B1-07）所在，易积聚民间隐私残档。"
    },
    {
      id: "DIST-BJG",
      name: "北郊旧轨与半拆迁带",
      shortName: "北郊旧轨带",
      code: "ZONE-05 // 904501",
      polygon: "380,58 1220,58 1205,220 380,220",
      labelPos: { x: 775, y: 80 },
      tone: "north",
      descLv1: "汐川北翼停运货运铁道、城中村自建房与烂尾安置区交错带，接壤北原电力大学。",
      descLv3: "【v16 北拓新区】官方监控稀疏，俞sir 的偏门老俞茶摊与民间平账人旧约界桩藏身其间，R-09 空头地契高发带。"
    },
    {
      id: "DIST-KHG",
      name: "跨海大桥与汐川空港线",
      shortName: "跨海空港线",
      code: "ZONE-06 // 904602",
      polygon: "56,280 308,280 308,875 56,875",
      labelPos: { x: 182, y: 306 },
      tone: "west",
      descLv1: "汐川西翼跨海高架、收费卡口与国际空港 T2 航站楼物流带。",
      descLv3: "【v16 西拓离岸带】连接海外（澳洲鱼哥、西海雾港旧线）与汐川本土的「离岸挂账」总阀，R-10 滞留箱与零点冲卡事件爆发带。"
    },
    {
      id: "DIST-NAG",
      name: "南岸深水集装箱带",
      shortName: "南岸深水港",
      code: "ZONE-07 // 904703",
      polygon: "270,876 896,876 922,1026 250,1026",
      labelPos: { x: 640, y: 904 },
      tone: "port",
      descLv1: "临港向南延伸的深水集装箱泊位、港务调度屋与拆船工业岸线。",
      descLv3: "【v16 南拓深水带】海雾浓重、龙门吊林立，G-31 无主冻柜与 SY-01 狼哥深夜巡防的离岸水路入口。"
    },
    {
      id: "DIST-DWS",
      name: "东湾算力园与跨江外延带",
      shortName: "东湾算力园",
      code: "ZONE-08 // 904804",
      polygon: "1328,248 1624,248 1624,626 1328,626",
      labelPos: { x: 1476, y: 274 },
      tone: "tech",
      descLv1: "滨江向东扩张的互联网大厂通宵算力双塔、共享机房与市政通信枢纽。",
      descLv3: "【v16 东拓算力带】高频过劳催生新型职场死循环沉余（D-11），亦是 F-13 代理 AI 小豆子借道跳转的核心物理节点。"
    }
  ],

  hqs: [
    {
      id: "HQ-SY01",
      deptCode: "SY-01",
      abbr: "PGCL",
      charId: "SY01-02",
      x: 388,
      y: 746,
      labelDx: 22,
      labelDy: 0,
      godotSceneTag: "scene_sy01_warehouse",
      nameLv1: "磐固旧物与仓储物流（PGCL）",
      english: "PanGu Custody & Logistics Co., Ltd.",
      nameLv3: "SY-01 第一现场封存组 · 磐固三号库",
      district: "临港工业区",
      address: "汐川市 临港开发区 铁西货场路 108 号 磐固三号库配楼",
      postal: "904108",
      phone: "0904-5550-0108",
      roleLv1: "工业旧物清运、大件仓储与封闭物流服务。",
      roleLv3: "临港一部：马哥（SY01-01）与梁昂/狼（SY01-02）搭档坐镇，专管异常大件铅封与南岸深水港重型封存；原外包张哥（CASE-01）已除名切割。",
      rivalryNote: "梁昂（狼）嫌二部搬不动服务器直接铁锤消磁；恨三部周航（航队）挑铅封角度扣奖金，早高峰把渗黑水异常冰箱卸到衡度中心地库。",
      cases: ["R-01", "G-08", "G-19", "G-31", "D-03"]
    },
    {
      id: "HQ-SY02",
      deptCode: "SY-02",
      abbr: "GMDT",
      charId: "SY02-01",
      x: 528,
      y: 376,
      labelDx: 22,
      labelDy: -8,
      godotSceneTag: "scene_sy02_mirror",
      nameLv1: "灰镜数据灾备与运维（GMDT）",
      english: "GreyMirror Data & Tech Co., Ltd.",
      nameLv3: "SY-02 第二信息清洗组 · 灰镜机房",
      district: "高新西区软件园",
      address: "汐川市 高新西区 纬七软件园 C 栋 B2–2F",
      postal: "904207",
      phone: "0904-5550-0207",
      roleLv1: "企业冷数据灾备、老旧系统迁移与舆情合规监测。",
      roleLv3: "高新二部：由夜班主力蔡刀/菜刀（SY02-01）坐镇，受理手册第 39 条自重生文件截图，私下常给泉时安（犬）与老林开只读日志后门。",
      rivalryNote: "给一部货车定位远程加三分钟延迟；在三部周航（航队）大甲方 PPT 开讲前十分钟笑眯眯掐断 19F 网络。",
      cases: ["D-01", "D-04", "D-05", "D-06", "D-09", "D-11"]
    },
    {
      id: "HQ-SY03",
      deptCode: "SY-03",
      abbr: "HDRA",
      charId: "SY03-01",
      x: 1074,
      y: 344,
      labelDx: 22,
      labelDy: -4,
      godotSceneTag: "scene_sy03_audit",
      nameLv1: "衡度风控与合规事务所（HDRA）",
      english: "HengDu Risk & Audit Co., Ltd.",
      nameLv3: "SY-03 第三契约审计组 · 衡度 19F",
      district: "滨江商务区 CBD",
      address: "汐川市 滨江商务区 镜湖大道 88 号 衡度中心 19F",
      postal: "904319",
      phone: "0904-5550-0319",
      roleLv1: "高端商事调解、合规内审与企业风控顾问。",
      roleLv3: "滨江三部：由精英队长周航/航队（SY03-01）执掌，主管高净值商事 R 级大单、封口协议与全处财务报销红线（死卡犬的 11 个打火机）。",
      rivalryNote: "以三家比价驳回二部扩容、嫌一部铅封贴歪扣奖金；顶楼密档室锁着陈延销户令缺角原件，暗中借四组反查离岸黑手。",
      cases: ["G-14", "D-09", "R-09", "R-10"]
    },
    {
      id: "HQ-SY04",
      deptCode: "SY-04",
      abbr: "AXCS",
      charId: "SY04-01",
      isPrimary: true,
      x: 806,
      y: 592,
      labelDx: 24,
      labelDy: 0,
      godotSceneTag: "scene_hq_4fe",
      nameLv1: "安序综合托管服务（AXCS）",
      english: "AnXu Custody & Services Co., Ltd.",
      nameLv3: "SY-04 第四外勤收束组 · 4F-E 消防门内",
      district: "静港老城区（商住混用旧楼）",
      address: "汐川市 静港区 东纬旧街 404 号 安序旧厦 4F 东侧（4F-E 常闭消防门内）",
      postal: "904044",
      phone: "0904-5550-0414",
      roleLv1: "家庭遗留资产清点与旧档收尾；安序旧厦为普通混用旧楼，其余楼层另有陌生租户。",
      roleLv3: "静港四部：核心 4 PL（泉时安[犬] / 刘道明[溜冰] / 青椒 / 郑一凡[凡凡]）+ 俞sir + 第五张桌（鱼哥澳洲留守位 / 暗层陈延残档）。",
      rivalryNote: "地处全城中心枢纽，既是三家虚标烂尾兜底站，也是全处唯一握着市井泄压阀与灰区人脉的野路子机动队。",
      cases: ["G-01", "G-08", "G-14", "D-01", "R-01", "R-04", "R-07"]
    }
  ],

  landmarks: [
    {
      id: "LM-QIAODONG", kind: "intel", lodTier: 1, x: 456, y: 598, labelDx: 12, labelDy: 14, godotSceneTag: "scene_west_overpass",
      nameLv1: "城西立交三号桥洞", nameLv3: "城西立交三号桥洞 · 大仙摊位",
      address: "汐川市 城西立交桥下 三号桥洞（每晚 20:00 后出摊）", clearance: 1, charId: "DEPT-00",
      descLv1: "桥洞底下亮着暖黄露营灯的算命摊，摊主神神叨叨，收费不收满减红包。",
      descLv3: "俞sir（大仙）夜间副业兼 SY-04 野生情报监听站——撞邪又不敢报警的市民先来求卦，顺手变作四组工单。",
      cases: ["G-01", "G-02", "D-08", "R-01", "R-04"]
    },
    {
      id: "LM-KANGJU", kind: "case", lodTier: 2, x: 698, y: 554, labelDx: -12, labelDy: -6, align: "end", godotSceneTag: "scene_kangju_apt",
      nameLv1: "康居小区 3 栋（无电梯）", nameLv3: "康居 3 栋 · G-01 / R-01",
      address: "汐川市 静港区 康居西巷 3 栋（实际 6 层，无电梯）", clearance: 1, charId: "CIV-01",
      descLv1: "老式六层砖混筒子楼，物业王主管驻点；爬楼专治低体力人群。",
      descLv3: "G-01《体面遗产与空鞋盒》与 R-01《十八层没有电梯的客诉信》双重事发地，夜间曾发生楼牌翻倍规则域。",
      cases: ["G-01", "R-01"]
    },
    {
      id: "LM-ZHENGHENG", kind: "liaison", lodTier: 2, x: 944, y: 428, labelDx: 12, labelDy: 4, godotSceneTag: "scene_law_firm",
      nameLv1: "正衡律师事务所", nameLv3: "正衡律所（CIV-02）",
      address: "汐川市 滨江商务区 镜湖支路 16 号 8F", clearance: 1, charId: "CIV-02",
      descLv1: "常规合作律所，负责无遗嘱纠纷调解与委托清运文书背书。",
      descLv3: "CIV-02 许律师驻地；R-04 中青椒在此将 #SY04-OLD-09 旧封条滑进废件箱；其七年前旧公证底稿亦牵连北郊 R-09 空头地契。",
      cases: ["D-09", "R-04", "R-09"]
    },
    {
      id: "LM-CLEARBAR", kind: "safe", lodTier: 3, x: 916, y: 652, labelDx: 12, labelDy: 4, godotSceneTag: "scene_corner_bar",
      nameLv1: "东纬街角清吧", nameLv3: "街角清吧 · 全员安全屋",
      address: "汐川市 静港区 东纬旧街南口 392 号", clearance: 1, charId: "SY04-02",
      descLv1: "灯光偏暗、不吵闹的小清吧，溜冰千杯不倒，犬两口果酒即晕。",
      descLv3: "实测唯一 100% 兼容 4 名正式员工的回血安全屋，亦是溜冰气压表休整清零首选地（适合 Godot 局部精灵堆叠室内实验）。",
      cases: ["G-01", "G-22"]
    },
    {
      id: "LM-CHENGNAN", kind: "case", hideLinksLv1: true, lodTier: 2, x: 828, y: 814, labelDx: 12, labelDy: 4, godotSceneTag: "scene_pawn_b107",
      nameLv1: "城南旧货街 B1-07", nameLv3: "城南 B1-07 · R-04 清档铺",
      address: "汐川市 城南旧货市场 地下一层 B1-07", clearance: 2, charId: "SY04-03",
      descLv1: "长期欠租清退的地下旧货与光盘铺，入口潮湿且手机信号极差。",
      descLv3: "R-04《加十元忘记前世》剧本杀主场景，前店主给自己开单失忆后异化为吞噬悔意的 R 级契约域。",
      cases: ["R-04"]
    },
    {
      id: "LM-NETCAFE", kind: "life", lodTier: 3, x: 516, y: 326, labelDx: -12, labelDy: 4, align: "end", godotSceneTag: "scene_netcafe",
      nameLv1: "城北老街网吧带", nameLv3: "城北网吧 & 24h 快递柜",
      address: "汐川市 高新西区 纬七北口老街 2F", clearance: 1, charId: "SY04-01",
      descLv1: "犬与青椒单开双人抽烟包间的常驻点，楼下配有 24 小时自助快递柜。",
      descLv3: "R-04 关键物流锁点（K17）：代号「木木」的 U 盘正是从网吧对面快递柜寄出。",
      cases: ["R-04"]
    },
    {
      id: "LM-STADIUM", kind: "life", lodTier: 3, x: 718, y: 778, labelDx: 12, labelDy: 4, godotSceneTag: "scene_old_stadium",
      nameLv1: "市体育馆南门驿站", nameLv3: "市体育馆 & 南门驿站",
      address: "汐川市 城南文体路 12 号 足球场南门", clearance: 1, charId: "SY04-04",
      descLv1: "青椒与凡凡下班踢球、释放前锋高体能的常去球场。",
      descLv3: "R-04 物流锁点之一（青椒寄出「无糖去冰」包裹）；外操场为 G-03 事发地；外街老合租片区亦是 D-08《“第一、第二、第三”与高敏共振屋》（CASE-04 语姐）所在地，与 4F 办公区无日常交集。",
      cases: ["G-03", "D-08", "R-04"]
    },
    {
      id: "LM-BLF", kind: "case", lodTier: 3, x: 598, y: 654, labelDx: -12, labelDy: 4, align: "end", godotSceneTag: "scene_nightbee_store",
      nameLv1: "夜蜂便利（24h 便利店）", nameLv3: "夜蜂便利 · G-19 黑名单预警点",
      address: "汐川市 静港/临港交界 东纬西口 112 号 24h 门店", clearance: 1, charId: "CASE-01",
      descLv1: "通宵亮灯的连锁便利店，夜班店员对顺手牵羊行为高度警惕。",
      descLv3: "G-19《夜蜂便利夜间零元购黑名单》事发点：前 SY-01 外包张哥（CASE-01）屡次偷窃并惊动「天兵」，已被列为商圈警戒点。",
      cases: ["G-19"]
    },
    {
      id: "LM-NIGHTSTALL", kind: "life", lodTier: 1, x: 842, y: 688, labelDx: 12, labelDy: 4, godotSceneTag: "scene_night_market",
      nameLv1: "东纬夜市大排档", nameLv3: "东纬大排档 · 市井泄压阀 / G-24 控酒点",
      address: "汐川市 静港区 东纬旧街南口 418 号 露天宵夜棚", clearance: 1, charId: "GUEST-01",
      descLv1: "下班撸串吃烧烤、便利店路边喝冰啤的常去宵夜摊；约上共友大倪（GUEST-01）聚餐时需严格控酒。",
      descLv3: "【核心市井泄压阀】高层默许存在的人间烟火缓冲区；亦为 G-24 掏机未遂事件爆发地与 D-07 大倪移交相册线索的接头摊位。",
      cases: ["G-24", "G-26", "D-07"]
    },
    {
      id: "LM-REDLIGHT", kind: "life", kindLv3: "intel", hideLinksLv1: true, lodTier: 2, x: 702, y: 738, labelDx: 12, labelDy: 4, godotSceneTag: "scene_anmen_redlight",
      nameLv1: "西口老商业步行街", nameLv3: "暗门风俗街 · 泄压阀 / 大倪线人点",
      addressLv1: "汐川市 静港/临港交界 东纬西口老商业街（沿街夜市与民生商铺）",
      address: "汐川市 静港/临港交界 东纬西口老商业街北巷（22:00 后暗门活跃）", clearance: 2, charId: "GUEST-01",
      descLv1: "临港与静港交界处的老牌晚间商业步行街，烧烤、棋牌室、足浴与小百货林立，属常规民生商业带。",
      descLv3: "【市井泄压阀双核之一】后半夜实为暗门风俗街与地下会所聚集带，高浓度欲望与流言天然稀释低级沉余；大倪（GUEST-01）系全街 VIP 熟客，亦是 D-07 监控花屏事发地。",
      cases: ["D-07"]
    },
    {
      id: "LM-BEIDIAN", kind: "intel", lodTier: 1, x: 636, y: 254, labelDx: -12, labelDy: 4, align: "end", godotSceneTag: "scene_beidian_campus",
      nameLv1: "北原电力大学（校北联络带）", nameLv3: "北电高校线 · 老林吹哨点",
      address: "汐川北郊高校片区 · 北原电力大学自动控制系及南门外街", clearance: 1, charId: "EXT-01",
      descLv1: "编外顾问林夜（老林 / 博士）攻读工学博士的能源工控高校，南门外街小吃摊与出租单间密集。",
      descLv3: "老林高校圈三档吹哨源头（G-28 / D-06 / R-05）；实验室离线服务器正协助泉时安与 SY02-01 蔡刀比对 F-13 加密碎片。",
      cases: ["G-28", "D-04", "D-06", "R-05", "D-11"]
    },
    {
      id: "LM-ACGSTREET", kind: "life", lodTier: 3, x: 636, y: 472, labelDx: 12, labelDy: 4, godotSceneTag: "scene_anime_street",
      nameLv1: "汐川动漫街（旧藏品巷）", nameLv3: "动漫街 · G-06 绝版货估值点",
      address: "汐川市 高新与静港交界 东纬北巷旧货与亚文化商街", clearance: 1, charId: "EXT-01",
      descLv1: "老光盘、中古模型与二手主机店扎堆的商街；溜冰抵达后高概率解除封印丢下队友单摸。",
      descLv3: "G-06《一屋子绝版货与编外博士》核对出处地，亦是老林与溜冰考据切磋、青椒险些暴露 06 年初回限定 PS2 版 gal 爱好的高危地标。",
      cases: ["G-06"]
    },

    {
      id: "LM-NORTHRAIL", kind: "case", lodTier: 2, x: 560, y: 112, labelDx: 12, labelDy: 14, godotSceneTag: "scene_north_railyard",
      nameLv1: "废弃北站调车场", nameLv3: "北站旧轨 · R-09 空头地契现场",
      address: "汐川市 北郊旧轨带 · 原北站货运编组站旧址", clearance: 1, charId: "DEPT-00",
      descLv1: "十年前停运的旧货运铁道编组站，荒草没膝，停着几节生锈绿皮车厢。",
      descLv3: "R-09《北郊旧轨空头地契》核心现场：暴雨夜幽灵调度车满载空白拆迁合同驶过，铁轨深处埋有安序建处前的民间平账石碑界桩。",
      cases: ["R-09"]
    },
    {
      id: "LM-YUTEA", kind: "life", kindLv3: "intel", hideLinksLv1: true, lodTier: 2, x: 820, y: 118, labelDx: 12, labelDy: 14, godotSceneTag: "scene_yu_teahouse",
      nameLv1: "北郊铁道口老茶摊", nameLv3: "老俞茶摊 · 民间平账联络点",
      addressLv1: "汐川市 北郊旧轨北口路边茶摊",
      address: "汐川市 北郊旧轨带 · 废弃水塔旁半露天老茶摊", clearance: 2, charId: "DEPT-00",
      descLv1: "铁道口旁摆着几张竹椅的廉价老茶摊，常有附近拆迁户和老头下棋喝大碗茶。",
      descLv3: "【独立挂靠据点】俞sir 在北郊经营的民间平账人碰头点，专接官方走不通流程的偏门单；后屋抽屉锁着陈延失踪前托付的半张手写卦签。",
      cases: ["R-09", "R-05"]
    },
    {
      id: "LM-REDBRICK", kind: "case", lodTier: 3, x: 1085, y: 120, labelDx: 12, labelDy: 14, godotSceneTag: "scene_redbrick_ruin",
      nameLv1: "红砖烂尾安置区", nameLv3: "红砖烂尾区 · R-09 失踪家门点",
      address: "汐川市 北郊东段 · 停工城中村安置楼群", clearance: 1, charId: "SY04-04",
      descLv1: "资金链断裂停工七年的红砖安置楼群，空窗洞呼啸灌风，周边零星住着留守户。",
      descLv3: "未兑现的安置承诺催生高频空间错位，原开发商正是正衡律所早年服务过的旧客户，与 R-09 幽灵调度车实时联动。",
      cases: ["R-09"]
    },
    {
      id: "LM-MAHJONG", kind: "life", kindLv3: "case", hideLinksLv1: true, lodTier: 3, x: 425, y: 146, labelDx: -12, labelDy: 14, align: "end", godotSceneTag: "scene_mahjong_den",
      nameLv1: "城北自建房巷口", nameLv3: "旧轨地下牌局 · 口头欠条暗场",
      addressLv1: "汐川市 北郊西段自建房片区",
      address: "汐川市 北郊西段自建房负一层暗场", clearance: 2, charId: "GUEST-01",
      descLv1: "城中村密集的自建房窄巷，晚间偶有麻将声传出。",
      descLv3: "三教九流聚集的深夜地下牌局，流行用「口头欠条」押注，极易滋生畸形契约沉余；大倪曾在此赢过一枚带安序作废钢印的筹码。",
      cases: ["R-09"]
    },
    {
      id: "LM-AIRPORT", kind: "case", lodTier: 1, x: 148, y: 355, labelDx: 12, labelDy: 16, godotSceneTag: "scene_airport_t2",
      nameLv1: "汐川空港 T2 国际到达厅", nameLv3: "空港 T2 · R-10 / 离岸挂账总阀",
      address: "汐川市 西海空港区 · 二号国际航站楼到达厅与快件清关口", clearance: 1, charId: "EXT-02",
      descLv1: "汐川国际航班进港大厅与跨境快件清关窗口，全天人流繁忙。",
      descLv3: "【离岸挂账核心接口】R-10《空港 T2 离岸挂账包裹》爆发点：连接澳洲鱼哥（EXT-02）、西海雾港旧线与汐川 4F 第五张桌的跨海总阀；亦是 SY-04 四人往返东埠出差旅游（G-27）的起降口。",
      cases: ["R-10", "G-27"]
    },
    {
      id: "LM-BRIDGE", kind: "case", lodTier: 2, x: 206, y: 585, labelDx: 12, labelDy: -10, godotSceneTag: "scene_sea_bridge",
      nameLv1: "汐川跨海收费口", nameLv3: "跨海收费口 · 零点冲卡信号盲区",
      address: "汐川市 跨海大桥东引桥收费站 4 号 ETC 通道", clearance: 1, charId: "SY04-04",
      descLv1: "连接西海空港与主城区的跨海大桥收费卡口，午夜海雾极浓。",
      descLv3: "4 号 ETC 通道午夜常出现手机信号骤降归零；监控曾拍到一辆报废三年的白色箱货零点冲卡进城，直指南岸废船泊位。",
      cases: ["R-10", "G-31"]
    },
    {
      id: "LM-FERRY", kind: "life", kindLv3: "intel", hideLinksLv1: true, lodTier: 3, x: 148, y: 810, labelDx: 12, labelDy: 4, godotSceneTag: "scene_old_ferry",
      nameLv1: "西海岸废弃木栈桥", nameLv3: "旧渡轮栈桥 · 无监控潜入点",
      addressLv1: "汐川市 西海沿岸老客运渡口旧址",
      address: "汐川市 西海沿岸废弃渡轮停泊栈桥（无市政监控）", clearance: 2, charId: "SY01-02",
      descLv1: "跨海大桥通车后荒废的老客运木栈桥，退潮时露出锈蚀栓船柱。",
      descLv3: "无牌快艇夜间靠岸的灰区盲点；临港一部梁昂（狼）怀疑有非安序体系的「外埠收债人」借此秘密向汐川投放异常样本。",
      cases: ["R-10", "G-31"]
    },
    {
      id: "LM-TIDALDOCK", kind: "case", lodTier: 1, x: 525, y: 952, labelDx: 12, labelDy: 4, godotSceneTag: "scene_tidal_dock",
      nameLv1: "潮汐驳岸货运码头", nameLv3: "潮汐驳岸 · G-31 无主冻柜泊位",
      address: "汐川市 南岸深水港区 · 7 号集装箱深水泊位", clearance: 1, charId: "SY01-02",
      descLv1: "南岸集装箱深水泊位，深夜雾浓，塔吊灯光穿透海气。",
      descLv3: "G-31《潮汐驳岸无主冻柜》爆发点：无报关单冷链箱涨潮传出三短三长敲门声，箱壁刻有与第五张桌同款的旧版校验码。",
      cases: ["G-31"]
    },
    {
      id: "LM-PORTDISP", kind: "liaison", lodTier: 3, x: 330, y: 942, labelDx: 12, labelDy: -10, godotSceneTag: "scene_port_dispatch",
      nameLv1: "临港货运调度室", nameLv3: "南岸调度室 · 03:17 幽灵提单点",
      address: "汐川市 南岸深水港区 · 西侧港务调度铁皮屋", clearance: 1, charId: "SY01-01",
      descLv1: "满墙纸质提货单与无线电对讲机的老旧港务调度屋。",
      descLv3: "调度日志连续三月凌晨 03:17 出现幽灵提货记录，签收代号「C.Y.」（陈延首字母）；套港务稽查马甲可调档。",
      cases: ["G-31"]
    },
    {
      id: "LM-SHIPYARD", kind: "life", kindLv3: "case", hideLinksLv1: true, lodTier: 3, x: 785, y: 966, labelDx: 12, labelDy: 4, godotSceneTag: "scene_ship_breaker",
      nameLv1: "南岸停用修船岸线", nameLv3: "废船拆解泊位 · 走私沉余交接点",
      addressLv1: "汐川市 南岸东段停用造船厂旧址",
      address: "汐川市 南岸东段半沉锈船拆解泊位", clearance: 2, charId: "SY01-02",
      descLv1: "停用多年的旧修船厂与锈蚀船坞，平日罕有人迹。",
      descLv3: "跨海冲卡箱货的最终落脚点；黑市货代与外埠收债人深夜交接水货沉余的隐蔽泊位，已被 SY-01 梁昂（狼）列为重点盯防区。",
      cases: ["G-31", "R-10"]
    },
    {
      id: "LM-OVERTIME", kind: "case", lodTier: 1, x: 1475, y: 350, labelDx: -12, labelDy: -14, align: "end", godotSceneTag: "scene_overtime_tower",
      nameLv1: "天穹科技加班双塔", nameLv3: "天穹加班塔 · D-11 死循环工牌",
      address: "汐川市 东湾算力园 · 天穹数字双子塔 19F", clearance: 1, charId: "SY02-01",
      descLv1: "东湾算力园通宵亮灯的互联网大厂办公双塔，深夜网约车排成长龙。",
      descLv3: "D-11《天穹加班塔死循环工牌》爆发点：员工刷卡下班永远回到 19F，由溜冰拆条 + SY02-01 蔡刀（菜刀）与老林联手切断僵尸端口平账。",
      cases: ["D-11"]
    },
    {
      id: "LM-SUBSWITCH", kind: "life", kindLv3: "intel", hideLinksLv1: true, lodTier: 2, x: 1525, y: 515, labelDx: -12, labelDy: 4, align: "end", godotSceneTag: "scene_sub_switch",
      nameLv1: "东湾市政通信井", nameLv3: "东湾地下交换机房 · F-13 旁路点",
      addressLv1: "汐川市 东湾算力园南侧市政光纤交接井",
      address: "汐川市 东湾算力园南侧地下交换机房 4 号冗余口", clearance: 2, charId: "SY02-01",
      descLv1: "联通东湾算力园与老城区的老旧市政通信光纤节点。",
      descLv3: "暗线 F-13 核心技术跳转点！神秘黑客「芊爷」借代理 AI「小豆子」利用此处 4 号冗余口短暂旁路 SY-02 灰镜审计，截获与第五张桌陈延旧缓存同时间戳的加密碎片。",
      cases: ["D-04", "D-09", "D-11"]
    }
  ],

  rivalries: [
    {
      id: "RV-12", from: "HQ-SY01", to: "HQ-SY02", kind: "rivalry", clearance: 1,
      d: "M 388 746 C 368 610, 426 466, 528 376",
      labelPos: { x: 484, y: 474 },
      shortLabel: "砸盘消磁 ↔ 货车延迟",
      title: "SY-01（狼/磐固）↔ SY-02（菜刀/灰镜）：物理铁锤 vs 赛博切线",
      detail: "二部抓 D 级旧服务器镜像必须叫一部派车扛；梁昂（狼）嫌不给装卸补贴差点一铁锤物理消磁，蔡刀（菜刀）笑眯眯远程给一部货车定位与三号库门禁加上三分钟延迟。"
    },
    {
      id: "RV-23", from: "HQ-SY02", to: "HQ-SY03", kind: "rivalry", clearance: 1,
      d: "M 528 376 C 710 288, 916 286, 1074 344",
      labelPos: { x: 836, y: 298 },
      shortLabel: "卡预算 ↔ 精准断网",
      title: "SY-02（菜刀/灰镜）↔ SY-03（航队/衡度）：通宵夜班 vs 19F 精英甲方",
      detail: "蔡刀（菜刀）凌晨三点压热搜，天亮报销夜宵和硬盘扩容被周航（航队）以「缺三家比价」驳回；菜刀表面回收到，转头在航队给大甲方放 PPT 前十分钟让 19F 精准断网。"
    },
    {
      id: "RV-13", from: "HQ-SY01", to: "HQ-SY03", kind: "rivalry", clearance: 1,
      d: "M 388 746 C 740 734, 1036 598, 1074 344",
      labelPos: { x: 1066, y: 562 },
      shortLabel: "扣奖金 ↔ 冰箱堵车库",
      title: "SY-01（狼/磐固）↔ SY-03（航队/衡度）：硬派实干 vs 精英体面",
      detail: "周航（航队）穿西装去临港三号库视察，嫌铅封贴歪扣一部奖金；梁昂（狼）一言不发，次日早高峰把渗黑水的异常老冰箱直接卸在衡度中心地库「请航队现场签收」。"
    },
    {
      id: "RV-DUMP", from: "HQ-SY03", to: "HQ-SY04", kind: "dump", clearance: 1,
      d: "M 1074 344 Q 964 486 806 592",
      labelPos: { x: 976, y: 484 },
      shortLabel: "虚标烂尾甩锅线",
      title: "前三部 → SY-04（安序）：跨级虚标与烂尾兜底流向",
      detail: "凡是油水薄、牵扯死人情、或前三部互相踢皮球踢到谁都接不住的混合虚标单，最终都会沿着静港老街掉进 4F-E 消防门；反过来四部也常借三家矛盾互相制衡。"
    },
    {
      id: "RV-F13", from: "LM-SUBSWITCH", to: "LM-BEIDIAN", kind: "darkline", clearance: 2,
      d: "M 1525 515 C 1360 195, 920 175, 636 254",
      labelPos: { x: 1185, y: 205 },
      shortLabel: "F-13 小豆子碎片追踪链",
      title: "F-13 核心暗线：东湾地下交换机房 ↔ 灰镜 ↔ 北电自控所",
      detail: "神秘黑客「芊爷」通过代理 AI「小豆子」借道东湾地下交换机房截获半年前加密碎片；SY02-01 蔡刀（菜刀）秘密抄送原始日志给犬与北电老林离线比对，时间戳直指 4F 第五张桌（陈延）。"
    },
    {
      id: "RV-F14", from: "LM-AIRPORT", to: "LM-TIDALDOCK", kind: "darkline", clearance: 2,
      d: "M 148 355 C 110 640, 260 890, 525 952",
      labelPos: { x: 256, y: 745 },
      shortLabel: "F-14 海空离岸挂账回流链",
      title: "F-14 核心暗线：空港 T2 × 跨海冲卡 × 南岸潮汐驳岸无主冻柜",
      detail: "顾远（鱼哥）从澳洲传回的离岸样本、空港 T2 滞留托运箱与南岸潮汐驳岸无主冻柜均出现同款旧版安序校验码——海空双线正在把外埠死账反向倾倒回汐川。"
    },
    {
      id: "RV-YU", from: "HQ-SY04", to: "LM-YUTEA", kind: "dump", clearance: 2,
      d: "M 806 592 C 790 420, 825 250, 820 118",
      labelPos: { x: 840, y: 214 },
      shortLabel: "俞sir 民间平账暗渠",
      title: "独立挂靠暗渠：安序旧厦 4F-E ↔ 北郊老俞茶摊",
      detail: "三司流程走不通的偏门死局，由 4F-E 直连北郊老俞茶摊走民间民俗对冲；茶摊里藏着陈延失踪前托付的半张卦签，也是 R-09 破局总枢纽。"
    },
    {
      id: "RV-D11", from: "HQ-SY02", to: "LM-OVERTIME", kind: "darkline", clearance: 2,
      d: "M 528 376 C 850 425, 1180 415, 1475 350",
      labelPos: { x: 1315, y: 394 },
      shortLabel: "D-11 僵尸端口溢出链",
      title: "D-11 数字溢出链：SY-02 灰镜冷备中心 ↔ 东湾天穹加班塔",
      detail: "天穹加班塔 19F 的死循环工牌考勤脚本，底层竟挂在灰镜冷备中心一个未注销的废弃测试端口上；由蔡刀（菜刀）与老林联手一刀切断。"
    }
  ],

  grayZones: [
    {
      id: "GZ-PORT", x: 624, y: 770, r: 28, name: "临港旧货黑市灰区", code: "EXT-ZONE // A",
      descLv1: "临港旧货集散与民间拆解场，流动商贩密集。",
      descLv3: "外部势力预留位 A：R-07《五分钟体面清算》废弃样衣直播间所在；亦是前 SY-01 除名游民张哥（CASE-01）流窜区与 D-07 水货红封烟暗线交汇带。"
    },
    {
      id: "GZ-TECH", x: 390, y: 418, r: 28, name: "纬七外包与暗网灰区", code: "EXT-ZONE // B", hideLinksLv1: true, charId: "CASE-02", cases: ["D-04"],
      descLv1: "园区边缘密集的小型外包公司与共享机房楼。",
      descLv3: "外部势力灰区 B：已锚定第三方高匿黑客芊爷（CASE-02）与极简像素弹窗 AI「小豆子（Bean-Proxy）」，D-04《纬七机房 28 度》与暗线 F-13 源发前线。"
    },
    {
      id: "GZ-CBD", x: 1228, y: 442, r: 32, name: "滨江竞品与资本暗线灰区", code: "EXT-ZONE // C", hideLinksLv1: true, charId: "CASE-03", cases: ["R-10"],
      descLv1: "外埠咨询机构、私人会所与高端律所云集地带。",
      descLv3: "外部势力灰区 C：已入驻许明远（CASE-03）执掌的私营善后竞品「明序咨询（MXC）」，与 SY-03 周航（航队）在商事善后与资本暗线上正面交锋。"
    },
    {
      id: "GZ-OLD", x: 732, y: 658, r: 24, name: "安序旧厦同楼未知租户", code: "EXT-ZONE // D",
      descLv1: "东纬旧街 404 号商住混用旧楼的其余楼层（1–3F、5–6F），对外自由招租。",
      descLv3: "外部势力预留位 D：由于四司不再独栋绑定，安序旧厦楼上楼下随时可搬进陌生神人邻居、第三方中立据点或暗中观察者。"
    },
    {
      id: "GZ-AIRPORT", x: 145, y: 472, r: 30, name: "空港离岸中转灰区", code: "EXT-ZONE // E", hideLinksLv1: true, charId: "CASE-03", cases: ["R-10"],
      descLv1: "空港货运保税仓与跨境私营物流中转园。",
      descLv3: "【v16 新增外部灰区 E】明序咨询（许明远 CASE-03）保税转运线与海外/外埠第三方组织渗入汐川的核心灰色清关带，直接牵连 R-10 与 F-14 暗线。"
    },
    {
      id: "GZ-NORTH", x: 960, y: 124, r: 28, name: "北郊旧轨民间平账灰区", code: "EXT-ZONE // F",
      descLv1: "北郊半拆迁城中村与停运铁道周边的旧民俗市集带。",
      descLv3: "【v16 新增外部灰区 F】安序体系之外的独立挂靠玄学圈、民间平账人与旧行规交易集散地，俞sir 熟门熟路。"
    }
  ]
};
