/*
 * data/city_map.js
 * 汐川市（XiChuan City）测绘与态势地图单一数据源（纯 ES5，零外链）。
 * 配合 src/app/city_map.js 渲染双态主题（Lv.1 典藏测绘纸感 ↔ Lv.2/3 暗房胶片态势图）。
 */
window.CITY_MAP_DATA = {
  viewBox: { w: 1120, h: 720, pad: 34 },
  grid: {
    cols: ["A", "B", "C", "D", "E", "F", "G", "H"],
    rows: ["1", "2", "3", "4", "5", "6"]
  },
  meta: {
    kicker: "XICHUAN CARTOGRAPHY // GRID 0904",
    titleLv1: "汐川市行政区划与合作网点测绘图",
    titleLv3: "汐川市沉余态势与四司散落布防图",
    subLv1: "收录静港、临港、高新、滨江四大片区主要协作网点与外勤路线；点击任意地标或连线查看测绘详情。",
    subLv3: "暗房密图模式：同步标出 SY-01 ~ SY-04 真实驻地、四司跨区互嫌链路、城西桥洞情报站与第三方势力预留灰区。",
    stampLv1: "常规测绘",
    stampLv2: "内部密图",
    stampLv3: "未核销态势",
    scaleLabel: "比例尺 1 : 50,000",
    coordNote: "汐川市地方测绘基准 · 区号 0904 · 邮编段 904000–904999",
    exportBtn: "导出当前主题地图 .svg",
    resetViewBtn: "重置视野",
    inspectorEmpty: "点击地图上任意四司据点、外勤地标、跨区互嫌连线或灰色预留区，在此查阅详细档案与关联案件。"
  },

  layers: [
    { id: "hqs", label: "四司据点 (SY-01~04)", defaultOn: true },
    { id: "landmarks", label: "案发与外勤地标", defaultOn: true },
    { id: "rivalries", label: "四部互嫌与甩锅链", defaultOn: true },
    { id: "grayZones", label: "外部势力预留灰区", defaultOn: true },
    { id: "transit", label: "轻轨与干道标注", defaultOn: true }
  ],

  /* 地理底图矢量路径 */
  geography: {
    /* 西山余脉等高线（左上角地形肌理） */
    contours: [
      "M 34 188 Q 76 178 104 148 T 160 104",
      "M 34 162 Q 66 154 90 130 T 136 104",
      "M 34 136 Q 56 128 74 114"
    ],
    hillLabel: { x: 46, y: 120, text: "西山余脉 142m" },

    /* 主水域：汐江自北向东南穿城，南展静港湾 */
    waterMain: "M 484 34 C 492 108, 506 182, 536 242 C 566 300, 654 318, 744 356 C 836 394, 892 430, 962 448 L 1086 462 L 1086 686 L 716 686 C 746 636, 774 592, 784 544 C 794 494, 748 434, 664 392 C 580 350, 512 316, 474 254 C 440 194, 434 118, 428 34 Z",
    /* 临港货运航道（西南港区水系） */
    waterPort: "M 34 616 C 122 620, 224 630, 318 650 C 368 660, 402 674, 432 686 L 34 686 Z",
    /* 静港湾水深等深线 */
    bathymetry: [
      "M 778 686 C 818 628, 852 562, 868 518 C 884 472, 962 490, 1086 510",
      "M 858 686 C 896 636, 928 582, 962 555 C 998 528, 1044 538, 1086 552",
      "M 946 686 C 984 642, 1026 606, 1086 596"
    ],
    /* 临港码头泊位齿线 */
    piers: [
      "M 95 619 L 95 646 L 128 646 L 128 621",
      "M 155 624 L 155 652 L 188 652 L 188 627",
      "M 218 630 L 218 658 L 252 658 L 252 634"
    ],
    waterLabels: [
      { x: 472, y: 150, text: "汐 江  XI RIVER", rot: 74 },
      { x: 942, y: 552, text: "静 港 湾", rot: 0, big: true },
      { x: 942, y: 572, text: "JINGGANG BAY", rot: 0, sub: true },
      { x: 174, y: 673, text: "临港货运航道 · 1–3 号泊位", rot: 0, sub: true }
    ],

    /* 城市主干道与环城快速路 */
    highways: [
      { name: "西环快速路", d: "M 185 104 L 178 245 Q 174 340 164 415 L 158 595" },
      { name: "东纬干道", d: "M 164 415 L 408 408 Q 520 406 602 396 L 758 292 L 965 182 L 1086 156" },
      { name: "纬七高架", d: "M 178 212 L 456 206 L 568 202 L 845 186 L 1086 186" },
      { name: "城南旧街干线", d: "M 158 536 L 368 530 L 562 548 L 692 612 L 732 686" },
      { name: "静港滨海路", d: "M 418 408 L 430 542 L 450 686" }
    ],

    /* 轻轨线路（虚线 + 站点） */
    rails: [
      {
        name: "轻轨 1 号线（东西线）",
        d: "M 85 376 L 176 376 L 346 416 L 558 468 L 664 338 L 832 218 L 992 126",
        stations: [
          { x: 176, y: 376, name: "城西立交站" },
          { x: 346, y: 416, name: "康居北站" },
          { x: 558, y: 468, name: "东纬旧街站" },
          { x: 832, y: 218, name: "镜湖广场站" }
        ]
      },
      {
        name: "轻轨 2 号线（南北线）",
        d: "M 318 110 L 318 246 L 346 416 L 266 526 L 210 572",
        stations: [
          { x: 318, y: 246, name: "纬七园站" },
          { x: 266, y: 526, name: "铁西站" }
        ]
      }
    ],

    /* 跨江桥梁与隧道 */
    bridges: [
      { x: 492, y: 206, name: "镜湖隧道", dir: "h" },
      { x: 652, y: 356, name: "东纬大桥", dir: "d" },
      { x: 376, y: 530, name: "铁西跨江桥", dir: "h" }
    ]
  },

  /* 六大片区边界与定位说明 */
  districts: [
    {
      id: "DIST-GX",
      name: "高新西区 · 纬七软件园",
      shortName: "高新西区",
      code: "ZONE-02 // 904207",
      polygon: "176,108 424,108 438,274 176,274",
      labelPos: { x: 368, y: 128 },
      tone: "tech",
      descLv1: "现代化科技园区与企业灾备机房集中带，灰镜数据（GMDT）驻地所在。",
      descLv3: "SY-02 信息清洗主阵地；周边混杂大量外包作坊、野生爬网论坛与暗网信息贩子。"
    },
    {
      id: "DIST-BJ",
      name: "滨江商务区 CBD",
      shortName: "滨江商务区",
      code: "ZONE-03 // 904319",
      polygon: "524,62 992,62 1032,334 748,328 552,248",
      labelPos: { x: 756, y: 86 },
      tone: "cbd",
      descLv1: "汐江北岸摩天楼群与金融法务核心区，衡度风控（HDRA）与正衡律所驻地。",
      descLv3: "SY-03 契约与内审总部；同样是私营善后竞品、资本暗线与神秘对口机构的博弈场。"
    },
    {
      id: "DIST-JG",
      name: "静港老城区（东纬旧街）",
      shortName: "静港老城区",
      code: "ZONE-04 // 904044",
      polygon: "374,308 614,328 738,440 688,518 388,504",
      labelPos: { x: 526, y: 332 },
      tone: "old",
      descLv1: "老写字楼、无电梯旧小区与街角小店交错的老城核心；安序旧厦仅为普通商住混用楼。",
      descLv3: "SY-04 驻地枢纽：夹在其余三区正中，天然承接全城最琐碎的民生烂账与跨级虚标单。"
    },
    {
      id: "DIST-LG",
      name: "临港工业区（铁西货场）",
      shortName: "临港工业区",
      code: "ZONE-01 // 904108",
      polygon: "56,492 364,492 378,610 56,598",
      labelPos: { x: 118, y: 514 },
      tone: "port",
      descLv1: "重型物流、铁路货场与老旧仓库片区，磐固仓储（PGCL）三号库所在。",
      descLv3: "SY-01 硬封存重地；紧邻临港旧货黑市与野路子清运车队，时常发生实体异常截胡。"
    },
    {
      id: "DIST-CX",
      name: "城西立交枢纽",
      shortName: "城西立交",
      code: "NODE-W3",
      polygon: "58,318 298,318 302,466 58,466",
      labelPos: { x: 112, y: 342 },
      tone: "hub",
      descLv1: "通往高新、临港与静港的立体交通环线，夜间偶有路边摊与夜市。",
      descLv3: "三号桥洞为俞sir（大仙）夜间算命摊，也是 SY-04 截获民间异常苗头的野生前哨。"
    },
    {
      id: "DIST-CN",
      name: "城南旧货与旧巷区",
      shortName: "城南旧货区",
      code: "NODE-S7",
      polygon: "402,526 688,536 702,670 408,670",
      labelPos: { x: 618, y: 556 },
      tone: "south",
      descLv1: "旧货地下市场、体育馆外街与老旧住宅交界带，人流杂、监控盲区多。",
      descLv3: "R-04《加十元忘记前世》事发地（城南旧货街 B1-07）所在，易积聚民间隐私残档。"
    }
  ],

  /* 四司散落核心据点 */
  hqs: [
    {
      id: "HQ-SY01",
      deptCode: "SY-01",
      abbr: "PGCL",
      charId: "DEPT-SY01",
      x: 108,
      y: 566,
      labelDx: 22,
      labelDy: 0,
      nameLv1: "磐固旧物与仓储物流（PGCL）",
      english: "PanGu Custody & Logistics Co., Ltd.",
      nameLv3: "SY-01 第一现场封存组 · 磐固三号库",
      district: "临港工业区",
      address: "汐川市 临港开发区 铁西货场路 108 号 磐固三号库配楼",
      postal: "904108",
      phone: "0904-5550-0108",
      roleLv1: "工业旧物清运、大件仓储与封闭物流服务。",
      roleLv3: "临港一部：专管异常实体大件铅封与物理收尾。已入驻 SY01-01 马哥（荣誉四组人，常串门去四部）；原外包张哥（CASE-01）因惊动「天兵」已除名切割。",
      rivalryNote: "嫌二部码农搬不动服务器、反手砸盘消磁；恨三部挑铅封角度、早高峰把异常冰箱送到衡度中心地库。",
      cases: ["R-01", "G-08", "G-19", "D-03"]
    },
    {
      id: "HQ-SY02",
      deptCode: "SY-02",
      abbr: "GMDT",
      charId: "DEPT-SY02",
      x: 248,
      y: 196,
      labelDx: 22,
      labelDy: -8,
      nameLv1: "灰镜数据灾备与运维（GMDT）",
      english: "GreyMirror Data & Tech Co., Ltd.",
      nameLv3: "SY-02 第二信息清洗组 · 灰镜机房",
      district: "高新西区软件园",
      address: "汐川市 高新西区 纬七软件园 C 栋 B2–2F",
      postal: "904207",
      phone: "0904-5550-0207",
      roleLv1: "企业冷数据灾备、老旧系统迁移与舆情合规监测。",
      roleLv3: "D 级数字遗骸主力（吸纳原机房与舆情压盖职能），受理手册第 39 条自重生文件截图。开放槽位（DEPT-SY02）。",
      rivalryNote: "给一部货车定位远程加三分钟延迟；在三部大甲方 PPT 开讲前十分钟精准断网。",
      cases: ["D-01", "D-05", "D-06", "D-09"]
    },
    {
      id: "HQ-SY03",
      deptCode: "SY-03",
      abbr: "HDRA",
      charId: "DEPT-SY03",
      x: 794,
      y: 164,
      labelDx: 22,
      labelDy: -4,
      nameLv1: "衡度风控与合规事务所（HDRA）",
      english: "HengDu Risk & Audit Co., Ltd.",
      nameLv3: "SY-03 第三契约审计组 · 衡度 19F",
      district: "滨江商务区 CBD",
      address: "汐川市 滨江商务区 镜湖大道 88 号 衡度中心 19F",
      postal: "904319",
      phone: "0904-5550-0319",
      roleLv1: "高端商事调解、合规内审与企业风控顾问。",
      roleLv3: "高净值商事 R 级大单、封口协议签发与全处财务卡报销（死卡 11 个打火机与心理安抚费）。开放槽位（DEPT-SY03）。",
      rivalryNote: "以三家比价驳回二部扩容、嫌一部铅封贴歪扣奖金，最爱把没油水烂尾单虚标成 G 级甩给静港四部。",
      cases: ["G-14", "D-09"]
    },
    {
      id: "HQ-SY04",
      deptCode: "SY-04",
      abbr: "AXCS",
      charId: "SY04-01",
      isPrimary: true,
      x: 526,
      y: 412,
      labelDx: 24,
      labelDy: 0,
      nameLv1: "安序综合托管服务（AXCS）",
      english: "AnXu Custody & Services Co., Ltd.",
      nameLv3: "SY-04 第四外勤收束组 · 4F-E 消防门内",
      district: "静港老城区（商住混用旧楼）",
      address: "汐川市 静港区 东纬旧街 404 号 安序旧厦 4F 东侧（4F-E 常闭消防门内）",
      postal: "904044",
      phone: "0904-5550-0414",
      roleLv1: "家庭遗留资产清点与旧档收尾；安序旧厦为普通混用旧楼，其余楼层另有陌生租户。",
      roleLv3: "静港四部：核心 4 PL + 俞sir + 第五张桌（鱼哥赴澳留守位 / 暗层前任残档）；临港一部马哥（SY01-01）常跨区来 4F 备用机对搓《双影格斗》。",
      rivalryNote: "地处老城中心枢纽，既当三家的烂尾兜底站，也常借三家矛盾互相制衡换资源。",
      cases: ["G-01", "G-08", "G-14", "D-01", "R-01", "R-04", "R-07"]
    }
  ],

  /* 关键外勤地标与案发点 */
  landmarks: [
    {
      id: "LM-QIAODONG",
      kind: "intel",
      x: 176,
      y: 418,
      labelDx: 12,
      labelDy: 14,
      nameLv1: "城西立交三号桥洞",
      nameLv3: "城西立交三号桥洞 · 大仙摊位",
      address: "汐川市 城西立交桥下 三号桥洞（每晚 20:00 后出摊）",
      clearance: 1,
      charId: "DEPT-00",
      descLv1: "桥洞底下亮着暖黄露营灯的算命摊，摊主神神叨叨，收费不收满减红包。",
      descLv3: "俞sir（大仙）夜间副业兼 SY-04 野生情报监听站——撞邪又不敢报警的市民先来求卦，顺手变作四组工单。",
      cases: ["G-01", "G-02", "R-01", "R-04"]
    },
    {
      id: "LM-KANGJU",
      kind: "case",
      x: 418,
      y: 374,
      labelDx: -12,
      labelDy: -6,
      align: "end",
      nameLv1: "康居小区 3 栋（无电梯）",
      nameLv3: "康居 3 栋 · G-01 / R-01",
      address: "汐川市 静港区 康居西巷 3 栋（实际 6 层，无电梯）",
      clearance: 1,
      charId: "CIV-01",
      descLv1: "老式六层砖混筒子楼，物业王主管驻点；爬楼专治低体力人群。",
      descLv3: "G-01《体面遗产与空鞋盒》与 R-01《十八层没有电梯的客诉信》双重事发地，夜间曾发生楼牌翻倍规则域。",
      cases: ["G-01", "R-01"]
    },
    {
      id: "LM-ZHENGHENG",
      kind: "liaison",
      x: 664,
      y: 248,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "正衡律师事务所",
      nameLv3: "正衡律所（CIV-02）",
      address: "汐川市 滨江商务区 镜湖支路 16 号 8F",
      clearance: 1,
      charId: "CIV-02",
      descLv1: "常规合作律所，负责无遗嘱纠纷调解与委托清运文书背书。",
      descLv3: "CIV-02 许律师驻地；R-04 中青椒正是在此处前台掏兜，将 #SY04-OLD-09 旧封条滑进废件箱。",
      cases: ["D-09", "R-04"]
    },
    {
      id: "LM-CLEARBAR",
      kind: "safe",
      x: 636,
      y: 472,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "东纬街角清吧",
      nameLv3: "街角清吧 · 全员安全屋",
      address: "汐川市 静港区 东纬旧街南口 392 号",
      clearance: 1,
      charId: "SY04-02",
      descLv1: "灯光偏暗、不吵闹的小清吧，菜刀千杯不倒，狼两口果酒即晕。",
      descLv3: "实测唯一 100% 兼容 4 名正式员工的回血安全屋，亦是菜刀气压表休整清零首选地。",
      cases: ["G-01", "G-22"]
    },
    {
      id: "LM-CHENGNAN",
      kind: "case",
      x: 548,
      y: 634,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "城南旧货街 B1-07",
      nameLv3: "城南 B1-07 · R-04 清档铺",
      address: "汐川市 城南旧货市场 地下一层 B1-07",
      clearance: 2,
      charId: "SY04-03",
      descLv1: "长期欠租清退的地下旧货与光盘铺，入口潮湿且手机信号极差。",
      descLv3: "R-04《加十元忘记前世》剧本杀主场景，前店主给自己开单失忆后异化为吞噬悔意的 R 级契约域。",
      cases: ["R-04"]
    },
    {
      id: "LM-NETCAFE",
      kind: "life",
      x: 236,
      y: 146,
      labelDx: -12,
      labelDy: 4,
      align: "end",
      nameLv1: "城北老街网吧带",
      nameLv3: "城北网吧 & 24h 快递柜",
      address: "汐川市 高新西区 纬七北口老街 2F",
      clearance: 1,
      charId: "SY04-01",
      descLv1: "狼与青椒单开双人抽烟包间的常驻点，楼下配有 24 小时自助快递柜。",
      descLv3: "R-04 关键物流锁点（K17）：代号「木木」的 U 盘正是从网吧对面快递柜寄出。",
      cases: ["R-04"]
    },
    {
      id: "LM-STADIUM",
      kind: "life",
      x: 438,
      y: 598,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "市体育馆南门驿站",
      nameLv3: "市体育馆 & 南门驿站",
      address: "汐川市 城南文体路 12 号 足球场南门",
      clearance: 1,
      charId: "SY04-04",
      descLv1: "青椒与航哥下班踢球、释放前锋高体能的常去球场。",
      descLv3: "R-04 物流锁点之一（青椒寄出「无糖去冰」包裹）；外操场亦是 G-03《半场失踪秽物联合排查》（俞sir 牵制教官找狗屎）事发地。",
      cases: ["G-03", "R-04"]
    },
    {
      id: "LM-BLF",
      kind: "case",
      x: 318,
      y: 474,
      labelDx: -12,
      labelDy: 4,
      align: "end",
      nameLv1: "夜蜂便利（24h 便利店）",
      nameLv3: "夜蜂便利 · G-19 黑名单预警点",
      address: "汐川市 静港/临港交界 东纬西口 112 号 24h 门店",
      clearance: 1,
      charId: "CASE-01",
      descLv1: "通宵亮灯的连锁便利店，夜班店员对顺手牵羊行为高度警惕。",
      descLv3: "G-19《夜蜂便利夜间零元购黑名单》事发点：前 SY-01 外包张哥（CASE-01）屡次偷窃并惊动「天兵」，已被列为商圈警戒点。",
      cases: ["G-19"]
    },
    {
      id: "LM-NIGHTSTALL",
      kind: "life",
      x: 562,
      y: 508,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "东纬夜市大排档",
      nameLv3: "东纬大排档 · G-24 控酒点",
      address: "汐川市 静港区 东纬旧街南口 418 号 露天宵夜棚",
      clearance: 1,
      charId: "GUEST-01",
      descLv1: "下班撸串吃烧烤、便利店路边喝冰啤的常去宵夜摊，离 4F 办公室和东纬街角清吧都很近；约上共友大倪 / 鼹鼠（GUEST-01）聚餐时需严格控酒。",
      descLv3: "G-24《雾港烟路与大排档掏机未遂事件》事发地：大倪酒后在此试图向青椒与航航亮出特长实拍图。此后涉酒局自动列入一级工伤预警点；D-07 中亦为大倪深夜移交相册线索的接头摊位。",
      cases: ["G-24", "G-26", "D-07"]
    },
    {
      id: "LM-REDLIGHT",
      kind: "life",
      kindLv3: "intel",
      hideLinksLv1: true,
      x: 422,
      y: 558,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "西口老商业步行街",
      nameLv3: "暗门风俗街 · 大倪线人点",
      addressLv1: "汐川市 静港/临港交界 东纬西口老商业街（沿街夜市与民生商铺）",
      address: "汐川市 静港/临港交界 东纬西口老商业街北巷（22:00 后暗门活跃）",
      clearance: 2,
      charId: "GUEST-01",
      descLv1: "临港与静港交界处的老牌晚间商业步行街，烧烤、棋牌室、足浴与小百货林立，入夜后灯箱霓虹密集，属常规民生商业带。",
      descLv3: "明面上是普通商业步行街，后半夜实为静港/临港交界的暗门风俗街与地下会所聚集带。外围共友大倪 / 鼹鼠（GUEST-01）热衷研究各地夜游攻略（肯花钱进攻略群做笔记），系全街 VIP 熟客，亦是 D-07《凌晨三点的回流红封烟》凌晨 03:14 监控花屏与玻璃反光显影事发地。",
      cases: ["D-07"]
    },
    {
      id: "LM-BEIDIAN",
      kind: "intel",
      x: 356,
      y: 74,
      labelDx: -12,
      labelDy: 4,
      align: "end",
      nameLv1: "北原电力大学（校北联络带）",
      nameLv3: "北电高校线 · 老林吹哨点",
      address: "汐川北郊高校片区 · 北原电力大学自动控制系及南门外街",
      clearance: 1,
      charId: "EXT-01",
      descLv1: "编外顾问林夜（老林 / 博士）攻读工学博士的能源工控高校，南门外街小吃摊与出租单间密集。",
      descLv3: "老林高校圈三档吹哨源头：G-28《“跟导师也练练”与一票否决案》、D-06《废弃街巷与删不掉的“死亡预告”》（南门垃圾桶雨天渗血案）与 R-05《自我放逐与未拆封的退烧药》（校外孤立单间）均发端于此。",
      cases: ["G-28", "D-06", "R-05"]
    },
    {
      id: "LM-ACGSTREET",
      kind: "life",
      x: 356,
      y: 292,
      labelDx: 12,
      labelDy: 4,
      nameLv1: "汐川动漫街（旧藏品巷）",
      nameLv3: "动漫街 · G-06 绝版货估值点",
      address: "汐川市 高新与静港交界 东纬北巷旧货与亚文化商街",
      clearance: 1,
      charId: "EXT-01",
      descLv1: "老光盘、中古模型与二手主机店扎堆的商街；菜刀抵达后高概率解除封印丢下队友单摸。",
      descLv3: "G-06《一屋子绝版货与编外博士》核对出处地，亦是老林与菜刀考据切磋、青椒险些暴露 06 年初回限定 PS2 版 gal 爱好的高危地标。",
      cases: ["G-06"]
    }
  ],

  /* 四部跨区互嫌与甩锅连线（绝不只围着 SY-04 转） */
  rivalries: [
    {
      id: "RV-12",
      from: "HQ-SY01",
      to: "HQ-SY02",
      kind: "rivalry",
      d: "M 108 566 C 88 430, 146 286, 248 196",
      labelPos: { x: 204, y: 294 },
      shortLabel: "砸盘消磁 ↔ 货车延迟",
      title: "SY-01（磐固）↔ SY-02（灰镜）：物理莽夫 vs 赛博吸血鬼",
      detail: "二部抓 D 级旧服务器镜像必须叫一部跨半城派车来扛；一部嫌不给装卸补贴一锤砸扁物理消磁，二部反手远程给一部货车定位与三号库门禁加三分钟延迟。"
    },
    {
      id: "RV-23",
      from: "HQ-SY02",
      to: "HQ-SY03",
      kind: "rivalry",
      d: "M 248 196 C 430 108, 636 106, 794 164",
      labelPos: { x: 556, y: 118 },
      shortLabel: "卡预算 ↔ 精准断网",
      title: "SY-02（灰镜）↔ SY-03（衡度）：通宵牛马 vs 19F 空调甲方",
      detail: "二部凌晨三点压热搜，天亮报销夜宵和硬盘扩容被三部用「缺三家比价」驳回；二部表面说收到，转头在三部给大甲方放 PPT 前十分钟让衡度中心 19F 精准断网。"
    },
    {
      id: "RV-13",
      from: "HQ-SY01",
      to: "HQ-SY03",
      kind: "rivalry",
      d: "M 108 566 C 460 554, 756 418, 794 164",
      labelPos: { x: 786, y: 382 },
      shortLabel: "扣奖金 ↔ 冰箱堵车库",
      title: "SY-01（磐固）↔ SY-03（衡度）：糙汉实干派 vs 精致体面怪",
      detail: "三部穿西装去临港三号库视察，嫌铅封贴歪扣一部奖金；一部一言不发，次日早高峰把渗黑水的异常老冰箱拉到滨江衡度中心地库卸货口「请三部现场签收」。"
    },
    {
      id: "RV-DUMP",
      from: "HQ-SY03",
      to: "HQ-SY04",
      kind: "dump",
      d: "M 794 164 Q 684 306 526 412",
      labelPos: { x: 696, y: 304 },
      shortLabel: "虚标烂尾甩锅线",
      title: "前三部 → SY-04（安序）：跨级虚标与烂尾兜底流向",
      detail: "凡是油水薄、牵扯死人情、或前三部互相踢皮球踢到谁都接不住的混合虚标单，最终都会沿着静港老街掉进 4F-E 消防门；反过来四部也常借三家矛盾互相制衡。"
    }
  ],

  /* 为未来第三方外部势力预留的四大灰区（保持开放扩展） */
  grayZones: [
    {
      id: "GZ-PORT",
      x: 344,
      y: 590,
      r: 28,
      name: "临港旧货黑市灰区",
      code: "EXT-ZONE // A",
      descLv1: "临港旧货集散与民间拆解场，流动商贩密集。",
      descLv3: "外部势力预留位 A：外缘废弃样衣直播间系 R-07《五分钟体面清算》归档地；亦是前 SY-01 除名游民「张哥（CASE-01）」流窜区，以及 D-07《凌晨三点的回流红封烟》水货暗线（关联共友大倪 GUEST-01）交汇带。"
    },
    {
      id: "GZ-TECH",
      x: 110,
      y: 238,
      r: 28,
      name: "纬七外包与暗网灰区",
      code: "EXT-ZONE // B",
      descLv1: "园区边缘密集的小型外包公司与共享机房楼。",
      descLv3: "外部势力预留位 B：可随时导入野生怪谈爬网黑客、暗网信息贩子或科技大厂秘密灰区项目组，与 SY-02 交火。"
    },
    {
      id: "GZ-CBD",
      x: 948,
      y: 262,
      r: 32,
      name: "滨江竞品与资本暗线灰区",
      code: "EXT-ZONE // C",
      descLv1: "外埠咨询机构、私人会所与高端律所云集地带。",
      descLv3: "外部势力预留位 C：可随时导入商业竞争对手（私营善后公司）、官方神秘对口部门或权贵私人俱乐部，与 SY-03 博弈。"
    },
    {
      id: "GZ-OLD",
      x: 452,
      y: 478,
      r: 24,
      name: "安序旧厦同楼未知租户",
      code: "EXT-ZONE // D",
      descLv1: "东纬旧街 404 号商住混用旧楼的其余楼层（1–3F、5–6F），对外自由招租。",
      descLv3: "外部势力预留位 D：由于四司不再独栋绑定，安序旧厦楼上楼下随时可搬进陌生神人邻居、第三方中立据点或暗中观察者。"
    }
  ]
};
