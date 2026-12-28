/*
 * data/world.js
 * 单一数据源：双层标题、一处四司（四区散落）架构、四部互嫌生态、登录门禁、全站微文案、员工手册、团建预设。
 */
window.WORLD_DATA = {
  meta: {
    lv1Title: "体面收尾指南",
    lv1Code: "AXCS // SOP-DECENT EXIT · AnXu Custody & Services",
    lv3Title: "未核销",
    lv3Code: "UNRECONCILED // SY-04 越界收束卷宗",
    companyAbbrFake: "AXCS",
    companyEnglishFake: "AnXu Custody & Services Co., Ltd.",
    departmentFake: "安序综合托管服务有限公司（AXCS · AnXu Custody & Services）· 第四外勤收尾科",
    departmentTrue: "沉余处理处 · 第四外勤收束组（SY-04）",
    boss: "俞知微（俞科长 / 俞sir / 外号大仙）",
    officeSite: "汐川市 静港区 东纬旧街 404 号 安序旧厦 4F 东侧（4F-E 常闭消防门内）",
    postalCode: "904044",
    officePhone: "0904-5550-0414",
    officePhoneNoteLv1: "（工作日 09:30–18:00 · 响铃超三声自动转休整）",
    officePhoneNoteLv3: "（第四声之后切勿接听；夜间急事可至城西立交三号桥洞寻大仙）",
    kpiName: "社会静默率",
    coreLaw: "沉余定律：未消解的丑陋、荒谬与遗憾会从人情渗进信息，最终烂成扭曲局部常识的规则。"
  },

  /* 对外伪装体系：一处四司 · 四区散落（对外拆分为四家独立壳公司，预留外部第三方组织空间） */
  coverOrg: {
    companyFake: "四家独立注册壳公司（PGCL / GMDT / HDRA / AXCS · 散落汐川市四大片区，对外互不隶属）",
    companyEnglish: "AXCS · AnXu Custody & Services Co., Ltd.（第四部门专属壳公司）",
    companyTrue: "沉余处理处（SY-01 ~ SY-04 四组并行架构；共用加密派单系统与跨区大群）",
    businessScope: "对外工商口径：四家公司分别承接工业旧物清运仓储、企业数据灾备运维、商事风控合规内审与民生遗留托管，名义上仅存在偶发外包合作。",
    coverPitch: "AXCS 对普通委托人的统一口径：“我们干的是帮家属、物业和公司擦屁股的杂活，不抢报警、不占热搜，事办完开正规发票；安序旧厦只租了 4 楼东侧，楼上楼下别家公司跟我们没关系。”",
    departments: [
      {
        code: "SY-01",
        abbr: "PGCL",
        nameFake: "磐固旧物与仓储物流有限公司",
        englishFake: "PanGu Custody & Logistics Co., Ltd.",
        nameTrue: "第一现场封存组（硬封存与实体清运）",
        district: "临港工业区",
        address: "汐川市 临港开发区 铁西货场路 108 号 磐固三号库配楼",
        postal: "904108",
        phone: "0904-5550-0108",
        duty: "负责实体大件硬封存、危房查封、异常旧物铅封入库与物理清运；全处最糙、也最讲江湖义气。",
        slotHint: "临港一部：已入驻 SY01-01 马驰（马哥 · 跨部串门红脸）与 SY01-02 梁昂（狼 · 硬核重物封存执行手）；原外包张坤（张哥 · CASE-01）已除名切割。"
      },
      {
        code: "SY-02",
        abbr: "GMDT",
        nameFake: "灰镜数据灾备与运维有限公司",
        englishFake: "GreyMirror Data & Tech Co., Ltd.",
        nameTrue: "第二信息清洗组（D 级数字遗骸与舆情静默）",
        district: "高新西区软件园",
        address: "汐川市 高新西区 纬七软件园 C 栋 B2–2F",
        postal: "904207",
        phone: "0904-5550-0207",
        duty: "统筹全处 EXIF 取证、删不掉的异常缓存、死者残留幽灵号清洗与热搜压盖（吸纳原机房与舆情职能）。",
        slotHint: "高新二部：已入驻 SY02-01 蔡刀（外号「菜刀」· 微胖可爱的夜班运维主机手，切僵尸进程与断三部网线一刀一个准）；其余扩展槽位保留。"
      },
      {
        code: "SY-03",
        abbr: "HDRA",
        nameFake: "衡度风控与合规事务所有限公司",
        englishFake: "HengDu Risk & Audit Co., Ltd.",
        nameTrue: "第三契约审计组（高危规则、财务内审与心理评估）",
        district: "滨江商务区 CBD",
        address: "汐川市 滨江商务区 镜湖大道 88 号 衡度中心 19F",
        postal: "904319",
        phone: "0904-5550-0319",
        duty: "专接高净值商事 R 级大单、签发封口协议，并统筹全处财务报销审计与心理脱敏评估（常年卡死打火机与心理安抚费）。",
        slotHint: "滨江三部：已入驻 SY03-01 周航（外号「航队」· 精英笑面虎式商事善后队长兼内审执委，专卡四组打火机与报销红线）；其余扩展槽位保留。"
      },
      {
        code: "SY-04",
        abbr: "AXCS",
        nameFake: "安序综合托管服务有限公司",
        englishFake: "AnXu Custody & Services Co., Ltd.",
        nameTrue: "第四外勤收束组（民生烂账与混合虚标兜底）",
        district: "静港老城区（商住混用旧楼）",
        address: "汐川市 静港区 东纬旧街 404 号 安序旧厦 4F 东侧（4F-E 常闭消防门内）",
        postal: "904044",
        phone: "0904-5550-0414",
        duty: "全处最穷的一线收尾组，专接前三部踢下来的边角料、跨级虚标单与历史未核销遗留；靠性格缺口与文字拆条硬刚怪谈。",
        slotHint: "静港四部：锁核心 4 PL（泉时安[犬] / 刘道明[溜冰] / 青椒 / 郑一凡[凡凡]）+ 俞sir + 第五张桌（SY04-00，表层鱼哥澳洲留守位 / 暗层前任残档）。注：SY01-01 马哥为跨部常驻串门「荣誉四组人」。"
      }
    ],
    rivalries: [
      {
        pair: "SY-01（磐固·临港）↔ SY-02（灰镜·高新）",
        tag: "物理莽夫 vs 赛博吸血鬼",
        desc: "二部要拉 D 级旧服务器必须叫一部开货车跨半城来扛；一部嫌不给装卸补贴直接一锤砸盘物理消磁，二部反手远程给一部货车定位与三号库门禁加上三分钟玄学延迟。"
      },
      {
        pair: "SY-02（灰镜·高新）↔ SY-03（衡度·滨江）",
        tag: "通宵牛马 vs 19F 空调甲方",
        desc: "二部凌晨三点替全处压热搜、抢修崩掉的监控，天亮报销个夜宵和硬盘扩容，三部吹着江景冷气以「缺三家比价单」退回；二部表面回收到，转头在三部给大甲方放 PPT 前十分钟精准断网。"
      },
      {
        pair: "SY-01（磐固·临港）↔ SY-03（衡度·滨江）",
        tag: "糙汉实干派 vs 精致体面怪",
        desc: "三部穿西装坐专车去铁西货场视察，捏着鼻子嫌铅封贴歪了要扣季度奖金；一部当场不吭声，第二天早高峰直接把渗黑水的异常老冰箱拉到衡度中心写字楼地库卸货口「请三部现场签收」。"
      },
      {
        pair: "SY-04（安序·静港）的夹缝生态",
        tag: "老城枢纽 · 垃圾桶兼借刀大师",
        desc: "前三部踢皮球踢到谁都兜不住时，虚标单就会掉进 4F 消防门；反过来，四部也常借三家矛盾互相制衡——拿三部条款吓甲方、拿烟跟一部换面包车和撬棍、混进二部机房套取证顺手把三部报错单塞丢。"
      }
    ],
    externalZones: [
      { district: "临港工业区外缘", factions: "地下旧货与典当黑市、野路子清运车队、异常物走私贩（极易与 SY-01 撞车）。" },
      { district: "高新西区软件园外缘", factions: "暗网信息贩子、野生怪谈爬网论坛与高匿黑客芊爷（CASE-02 / AI 代理小豆子）盘踞的纬七暗网灰区（极易与 SY-02 交火）。" },
      { district: "滨江商务区外缘", factions: "以许明远（CASE-03）执掌的「明序咨询（MXC）」为首的私营商业善后竞品公司、权贵私人俱乐部与资本律所（SY-03 核心博弈场）。" },
      { district: "静港老城与城西桥洞", factions: "城西立交民间术士圈、安序旧厦同楼陌生租户与第三方中立据点（SY-04 贴身生态）。" },
      { district: "北郊旧轨与半拆迁带（北拓新区）", factions: "停运货运调车场、红砖烂尾安置区与俞sir 经营的老俞茶摊；民间平账人旧约与偏门交易的灰色腹地。" },
      { district: "跨海大桥与汐川空港线（西拓离岸带）", factions: "高架深夜收费口信号盲区、T2 国际到达厅清关通道与旧渡轮栈桥；离岸挂账与外埠/海外势力渗入总阀。" }
    ],
    protocolsHeading: "世界观底层协议：现实坏账、平账三板斧与灰区生态",
    protocols: [
      {
        code: "AXCS-LAW-01",
        title: "沉余定律与「现实坏账」承载力",
        tag: "底层法则 · 禁暴力销毁",
        lv1: "沉余由高密度人类活动、未决契约或废弃数字载体析出，须按 G/D/R 分级交由四司分口收束，严禁非授权人员私自物理处置。",
        lv2: "外勤共识：每座城市都有隐形的「账面承载力」。烂尾楼空头契约、删不干净的论坛残页、晚高峰通勤里积压的执念平时靠时间折旧；一旦局部坏账超载就会析出沉余。【铁律：严禁暴力硬毁】砸烂异常实体如同烧掉欠条——债务不会消失，只会立刻摊派给周围无辜市民，引发连锁认知污染或等级跃迁。",
        lv3: "高层未公开备忘：近三年老城拆迁、新湾/东湾算力园高频过劳与临港灰色航运三股压力叠加，汐川坏账增速正逼近年度托管上限。安序托管从来不是正义英雄机关，而是替现实世界兜底的「坏账清算所」——不爆雷、不上热搜、不出红字审计，即为合格平账。"
      },
      {
        code: "AXCS-SOP-04",
        title: "外勤平账三板斧（非异能破局闭环）",
        tag: "玩法/行动逻辑",
        lv1: "标准外勤三步：现场隔离与身份伪装 → 查明异常触发要件 → 依规核销并回传台账。",
        lv2: "SY-04 全员无超能力，破局靠三板斧（亦对应后续游戏回合拼点拆招）：①【套马甲降噪】穿物业/网格员/回收商外衣，把超自然现场硬拽回庸俗日常语境，压低围观恐慌阻断增殖；②【规则拆条】由溜冰与犬揪出异常死条款的逻辑漏洞；③【程序核销】补出合规替代凭证或反向违约，让沉余「自认结清」彻底平账。",
        lv3: "实战潜规则：三司手册无解的死局允许动用「野路子替代凭证」（如东纬夜市旧收据、北郊老俞手写民俗免责条），只要逻辑自洽让异常销户，事后把报销单写成常规市政杂项即可过审。"
      },
      {
        code: "AXCS-ECO-07",
        title: "市井泄压阀与民间平账人（独立挂靠）",
        tag: "灰区共生层",
        lv1: "静港夜间商业带、夜市与城郊结合部人流复杂，外勤经行须收好工牌，严禁与外围社会人员谈论工单号。",
        lv2: "【市井泄压阀】高层长期默许暗门风俗街与东纬夜市大排档存在，是因为高密度的烟火气、酒精、欲望与市井流言能自然稀释低级沉余；这里同时是大倪（GUEST-01）与四组换情报的天然黑市。【民间平账人】安序建处前民间早有民俗平账旧行规，俞sir 正是「半体制、半独立挂靠」的关键枢纽，专接官方走不通流程的偏门单。",
        lv3: "老俞在北郊废弃旧轨旁经营的老俞茶摊，实为民间旧契与安序体制之间的隐秘换气口；他手头始终压着半张陈延失踪前留下的手写卦签，从未上交三司。"
      },
      {
        code: "AXCS-ECO-09",
        title: "离岸挂账与跨海坏账漂移",
        tag: "外埠/海外暗线接口",
        lv1: "涉及外埠货柜、国际快件或跨境人员往返的异常残留，须同步抄送临港 SY-01 与空港联络口核验。",
        lv2: "沉余不受行政边界约束。随南岸集装箱航运、汐川空港 T2 国际航线与外派/留学人员往返，部分未核销坏账会以「离岸挂账」形式跨城甚至跨国漂移，并在原籍地留下延迟回响。",
        lv3: "SY04-00 第五张桌（鱼哥赴澳留守工位 × 陈延残档）、大倪在西海雾港的走私烟旧渠道、以及黑客芊爷/代理 AI 小豆子截获的 F-13 加密碎片，正通过「空港 T2 × 南岸潮汐驳岸」海空双线汇合，指向有人借离岸通道向汐川反向倾倒坏账。"
      }
    ],
    liaisons: [
      { kind: "物业管理处", desc: "老小区门禁、停车泊位、电梯故障与夜半噪音投诉对接（例：CIV-01 王主管，可替换）。" },
      { kind: "律所与公证处", desc: "无遗嘱纠纷、封口协议模板与资产交接文书背书（例：CIV-02 许律师，可替换）。" },
      { kind: "殡仪与移交点", desc: "追悼会场秩序协理，高发触发手册第 27 条憋笑危机。" },
      { kind: "二手旧货与典当", desc: "消化不便见光的藏品、老光盘与旧办公设备（常联动 EXT-01 林夜（老林）或临港黑市）。" },
      { kind: "社区网格 / 居委", desc: "守住「别闹到派出所门口」的基层缓冲带。" },
      { kind: "外卖 / IT 外包商", desc: "异常订单、旧服务器报废与楼宇监控调取的普通人入口。" }
    ]
  },

  tiers: [
    { code: "G", label: "纯现实（灰档）", stamp: "准予结案", clearance: 1, desc: "民生资产收尾。零超自然，真实家庭谎言、奇葩遗产与黑账。" },
    { code: "D", label: "数字遗骸（灰黑档）", stamp: "待核实", clearance: 2, desc: "IT 故障与异常缓存。删不掉、会模仿死者接话的数据残留。" },
    { code: "R", label: "规则怪谈（黑档）", stamp: "未核销", clearance: 3, desc: "越界执念收束。扭曲的社交契约与死规则，非打怪异能战。" }
  ],

  loginGate: {
    lv1: {
      topLeft: "AXCS // 4F-E 消防门终端",
      topRight: "通道：常闭（非公开办公区）",
      title: "别在消防门外谈正事",
      subtitle: "安序综合托管服务有限公司（AXCS · AnXu Custody & Services）· 静港 4F 东侧",
      notice: [
        "本终端仅收录 AXCS 常规遗留事务、汐川市协作网点与对外马甲人员台账。",
        "若在缓步台闻到纸烟味，属正常排风误差；若门内正在争论，请等对方讲完再敲。",
        "推门即视为已知晓并自愿忽略本页未列明的全部条款。"
      ],
      contact: [
        { label: "驻地地址", value: "汐川市静港区东纬旧街 404 号 安序旧厦 4F 东侧（商住混用旧楼 · 常闭消防门内）" },
        { label: "邮政编码", value: "904044" },
        { label: "联系电话", value: "0904-5550-0414（工作日 09:30–18:00 · 响铃超三声转休整）" }
      ],
      buttonText: "推门核验",
      hoverHint: "确认本人非无辜访客",
      verifySequence: ["正在核对工牌与对外马甲……", "跨区协作状态：正常", "准予通行"],
      footerLeft: "AXCS 内部留档 · 差旅与打火机报销请附原始票据提交 SY-03 内审",
      footerRight: "AXCS ·《体面收尾指南》· 世界观交互档案"
    },
    lv3: {
      topLeft: "SY-04 // 越界档案入口",
      topRight: "监测：本月未越界天数待核",
      title: "别在消防门外谈正事",
      struckSubtitle: "AXCS · AnXu Custody & Services",
      subtitle: "沉余处理处 · 第四外勤收束组（SY-04）",
      notice: [
        "门外说的废话通常保命，门里写下的字大多算账。",
        "固定电话响过三声，请勿接听；旧档自行重现，请勿删除。",
        "如发现上次登出日期早于本人入职时间，请保持沉默，继续阅读。"
      ],
      contact: [
        { label: "收束驻地", value: "汐川市静港区东纬旧街 404 号 4F-E 缓步台内侧（夜间外点：城西立交三号桥洞）" },
        { label: "邮政编码", value: "904044" },
        { label: "内线直拨", value: "0904-5550-0414（第四声后切勿接听）" }
      ],
      buttonText: "再次拆封",
      hoverHint: "已记录本次查阅行为",
      verifySequence: ["正在比对残存指纹……", "四司散落节点同步完成", "封条已解除"],
      footerLeft: "沉余处理处内部留档 · 禁止外传与口头转述",
      footerRight: "《未核销》· 越界收束卷宗"
    }
  },

  uiCopy: {
    clearance: {
      lv1Label: "Lv.1 公开台账",
      lv2Label: "Lv.2 灰区备注",
      lv3Label: "Lv.3 绝密卷宗",
      switchHintLv1: "已切回公开台账视图。眼不见为净。",
      switchHintLv2: "正在调取线索灰区备注与四司暗线。以下内容仅限车队内部传阅。",
      switchHintLv3: "绝密卷宗与开发对照视角已解锁。阅读记录已归档，请保持体面。",
      lv3FooterGhostDate: "上次核对日期：半年前 · ████/██/██（已划除）",
      backToGateBtn: "退回消防门外",
      orgNavBtn: "四司架构",
      mapNavBtn: "汐川地图",
      timelineNavBtn: "事件台账",
      glossaryBtn: "名词词典",
      handbookBtn: "员工须知"
    },
    search: {
      placeholderLv1: "检索姓名、外号、对外身份或口癖……",
      placeholderLv3: "检索代号、异常特征或涂黑残留词条……",
      clearLabel: "清空",
      filterAll: "全部留档",
      filterFormal: "SY-04 核心 4 PL",
      filterAnchor: "EMPTY 留守工位锚点",
      filterExternal: "EXT 编外 NPC",
      filterOtherDept: "DEPT 兄弟部门",
      filterLiaison: "CIV 对接普通人",
      filterGuest: "GUEST 共友 / 旧识",
      filterCaseLinked: "CASE 涉案 / 旧缘",
      formalNote: "本组 4 名同事为常驻核心成员及剧本杀固定 4 席；每人均配有对外普通职场马甲。",
      anchorNote: "4F 靠门第五张桌（方案 B 一桌双层锚点，不入 4 PL 可选池）：公开面为鱼哥（EXT-02）赴澳留守工位，暗层抽屉与旧缓存渗出前任陈延半年前的封存残档。",
      externalNote: "编外人员不占核心 4 席，仅作场外顾问 / 远程 NPC 轻量建档。",
      otherDeptNote: "含 SY-04 上司俞sir，以及已实体入驻的临港一部（马哥、梁昂/狼）、高新二部（蔡刀/菜刀）、滨江三部（周航/航队）核心成员。",
      liaisonNote: "与四家壳公司日常对接的普通社会人员（物业、律所、公证、殡仪、旧货贩等），默认不知晓里层异常，可随时替换。",
      guestNote: "外围共友与旧识好友独立建档，不隶属四司也不一定知情，随时可往档案事件或剧本杀里挂载。",
      caseLinkedNote: "委托人、前任、第三方组织成员等涉案 / 旧缘人物独立归档，按事件编号挂接即可。"
    },
    emptyState: {
      lv1: {
        title: "未查到此项留档",
        body: "可能确实没录入，也可能被青椒顺手塞进工装裤口袋后蒸发了。换个词试试，或者干脆别问。",
        actionLabel: "重看全部人员"
      },
      lv3: {
        title: "检索结果为空",
        body: "不存在，不代表没发生过。部分条目在归档前已被涂黑、移交，或由当事人自愿遗忘。",
        actionLabel: "返回已解锁卷宗"
      }
    },
    emptyStateGroup: {
      guest: {
        lv1: {
          title: "共友 / 旧识槽位已就绪",
          body: "暂未录入新角色。后续把现实里的神人朋友按 data/characters.js 模板填 group: \"guest\" 即可自动归入此栏。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "外围留档槽位为空",
          body: "无关普通人原则上不纳入越界监控。如需建档，仅填公开档与社交关系，Lv.3 保持未建档即可。",
          actionLabel: "返回全部留档"
        }
      },
      case_linked: {
        lv1: {
          title: "涉案 / 旧缘槽位已就绪",
          body: "暂未录入委托人、前任或第三方势力人物。后续新增 group: \"case_linked\" 即可挂接至任意事件或地图片区。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "旧缘残档暂未入库",
          body: "未核销的旧关系未必是异常，但也别指望它自己归零。需要时按对应事件补录。",
          actionLabel: "返回全部留档"
        }
      },
      other_dept: {
        lv1: {
          title: "兄弟部门检索为空",
          body: "当前搜索词未命中兄弟部门条目，可清空筛选查看 SY-01 ~ SY-03 开放槽位。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "跨处室密档为空",
          body: "未检索到匹配的跨部记录。",
          actionLabel: "返回全部留档"
        }
      },
      liaison: {
        lv1: {
          title: "对外对接普通人检索为空",
          body: "可在 data/characters.js 替换或新增 group: \"liaison\"（物业、律所、公证、居委、殡仪等）。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "外界马甲接口为空",
          body: "无额外普通社会联系人记录。",
          actionLabel: "返回全部留档"
        }
      },
      anchor_slot: {
        lv1: {
          title: "留守工位检索为空",
          body: "当前搜索词未命中第五张桌记录，可清空筛选返回全部留档。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "前任残档记录已清除",
          body: "该席位已从活跃档案中摘除。",
          actionLabel: "返回全部留档"
        }
      }
    },
    redaction: {
      barLabel: "点击掀开封条",
      barHoverHint: "此处因体面或权限原因暂不公示",
      revealedTag: "已拆封",
      lockedHintLv1: "当前为常规台账权限，部分内部备注未予显示。",
      revealAllBtn: "掀开当前页封条",
      maskAllBtn: "重新贴封",
      bulkRevealNote: "提示：拆封不会改变已经发生的事，只会改变你知情的程度。",
      bulkRevealDurationMs: 2000,
      bulkDisabledLv1: "请先切换至 Lv.2 及以上权限"
    },
    charts: {
      metricsTitleLv1: "常规评估维度",
      metricsTitleLv3: "非战力收束评估（表层 / 里层对照）",
      metricsDisclaimer: "注：反映各成员在表层日常与里层收束现场的特质对照，仅供档案查阅与剧本杀代入参考。",
      relationsTitle: "核心人员交叉连线图",
      relationsSubtitle: "同一组人换个场景便会重新洗牌。点选下列维度以高亮对应关系：",
      relationsDimensions: {
        all: "全部连线",
        memes: "抽象梗频道（语言隔离）",
        smoking: "抽烟与禁烟",
        stamina: "前锋高速 / 残血掉队",
        acg: "二次元与隐藏爱好",
        secrets: "旧交与未披露暗线"
      },
      relationsHintLv1: "部分灰色虚线需提高权限后显示。",
      relationsHintLv3: "虚线所标关系请勿在办公室公开场合提及。",
      relationsCoreOnlyNote: "主拓扑图仅展示 SY-04 核心 4 人、第五张桌（鱼哥留守位 / 暗层前任残档锚点）及 EXT 长期编外；兄弟部门、对接普通人、共友（如大倪）及涉案人物通过档案关联词条与事件台账挂接。",
      relationsExpandBtn: "展开关系图",
      relationsCollapseBtn: "收起关系图",
      relationsCollapsedHint: "默认折叠以保持档案页简洁；点右侧按钮可展开查看核心成员与编外的多维连线。"
    },
    org: {
      kicker: "FOUR SHELL COMPANIES // XICHUAN DISTRICTS",
      titleLv1: "汐川市四区协作网点与马甲架构",
      titleLv3: "沉余处理处「一处四司 · 四区散落」总架构",
      subLv1: "对外注册为四家分属临港、高新、滨江、静港的独立民营公司，互不隶属，仅在业务边缘互走外包。",
      subLv3: "四组物理分散、共用暗线派单群；既互为兄弟部门又常年互相嫌弃，同时为外部第三方组织预留了充足的城市留白。",
      openMapBtn: "打开汐川市态势地图 →",
      expandBtn: "展开四司架构",
      collapseBtn: "收起四司架构",
      collapsedHint: "默认折叠以保持页面简洁；点右侧按钮可展开查看一处四司对照、跨区互嫌生态与外界对接接口，或直接进入汐川地图。",
      companyFakeLabel: "对外壳公司格局",
      companyEnglishLabel: "第四部门专属马甲",
      companyTrueLabel: "内部真实体系",
      addressLabel: "SY-04 登记地址",
      phoneLabel: "SY-04 外勤专线",
      scopeLabel: "工商经营口径",
      pitchLabel: "对外统一话术",
      deptHeading: "一处四司对照表（四区据点与核心负责人已就位）",
      rivalryHeading: "四司跨区互嫌生态（独立于主角团的内部食物链）",
      protocolsHeading: "世界观底层协议（沉余坏账 / 平账三板斧 / 灰区与离岸生态）",
      externalZoneHeading: "汐川全域六大外缘灰区与外部势力切入点",
      liaisonHeading: "外界常态对接接口（预留 CIV 普通人扩展位）",
      deptTrueTag: "里层：",
      deptLockedTag: "（里层代号与收束职能需 Lv.2 及以上权限查看）",
      deptAddrTag: "驻地：",
      deptPhoneTag: "专线："
    },
    outingSimulator: {
      title: "常去地点与团建去向备忘录",
      subtitle: "内部只读备忘（出勤收尾 / 聚餐选址速查）",
      expandBtn: "展开备忘录",
      collapseBtn: "收起备忘录",
      collapsedHint: "默认折叠；点击右侧按钮可展开查看清吧、KTV、大排档等 6 类常去地点的分流与雷区备忘。",
      intro: "本组在烟瘾、酒量、体能与噪音耐受上几乎不存在交集，外加共友聚餐偶发酒后事故，现将大家常去或可能前往的去向汇总为只读备忘录供日常查阅。",
      promptEmpty: "暂无备忘条目。",
      disclaimer: "注：清吧与KTV系目前实测唯一 100% 兼容全部正式成员的安全去向；若约上共友大倪（GUEST-01）吃宵夜，切记严格控酒。",
      lv3Footnote: "补充备注：聚餐并非浪费经费。只要这几个人还在抱怨啤酒太贵、走路太累或别人太吵，通常说明他们暂时还没滑向另一边。",
      triggerLabel: "常见状况 / 注意事项",
      roomSplitLabel: "人员分流",
      venues: {
        clearbar: "清吧",
        ktv: "KTV",
        nightstall: "大排档 / 厚切炭烤与便利店路边喝",
        netcafe: "网吧",
        club: "夜店",
        akiba: "动漫街 / 秋叶原"
      }
    },
    timeline: {
      titleLv1: "事件编号台账（模组池）",
      titleLv3: "事件编号台账（全量暗线 / 开发视图）",
      subtitleLv1: "取消分卷束缚，全部事件仅以跳号编号（G / D / R）独立管理；每单自带马甲入场方式，随时可插新事件与新人物。",
      subtitleLv3: "全量开发视图：虚标分级、线索卡（Handout）与半年前残留均已开放；可按编号自由扩展与调用。",
      specTitle: "编号规则与扩写规范",
      filters: {
        all: "全部编号",
        G: "G 灰档（纯现实）",
        D: "D 灰黑档（数字遗骸）",
        R: "R 黑档（规则怪谈）",
        open: "留白待填号段"
      },
      expandAllBtn: "展开全部",
      collapseAllBtn: "收起全部",
      tierExpand: "展开该级",
      tierCollapse: "收起该级",
      tierCountTpl: "共 {n} 档",
      tierLockedTpl: "需 Lv.{lv} 查阅",
      tierGroupSub: {
        G: "零超自然 · 民生烂账与部门黑历史",
        D: "数字遗骸 · 异常缓存与治安越界",
        R: "规则怪谈 · 越界执念与文字拆条"
      },
      revealAllBtn: "掀开本区封条",
      maskAllBtn: "重新贴封",
      kindLabels: {
        core: "核心模组",
        standalone: "独立短本",
        expanded: "新增扩展"
      },
      caseTierLabel: "工单分级",
      caseTierActualTag: "实际：",
      caseTierMislabeled: "虚标突变",
      caseCoverLabel: "马甲入场口径",
      caseLockedTitle: "██████（权限不足）",
      caseLockedLv2: "当前为公开台账视图，实际分级与线索卡需切换至 Lv.2 及以上权限查看。",
      caseLockedLv3: "本事件涉及 R 级核心规则或未结旧案，需切换至 Lv.3 绝密权限后拆封查阅。",
      caseCastLabel: "涉及人员",
      caseGoalLabel: "调查目标",
      caseResistanceLabel: "核心阻力",
      caseInfoGainLabel: "新线索增量",
      caseHookLabel: "软钩 / 结团余韵",
      caseToggleExpand: "展开模组 / 线索",
      caseToggleCollapse: "收起模组",
      caseJumpHint: "点击人员标签可跳转至上方人物档案",
      emptyFiltered: "当前筛选条件下没有对应事件。",
      foreshadowTitle: "跨事件呼应与暗线追踪",
      foreshadowSub: "收录跨工单埋设的硬暗线与可选呼应，默认折叠以保持台账简洁",
      foreshadowExpand: "展开暗线",
      foreshadowCollapse: "收起暗线",
      foreshadowCountTpl: "共 {n} 条",
      foreshadowKind: { hard: "硬暗线", soft: "可选呼应" },
      foreshadowPlanted: "触发号",
      foreshadowPayoff: "关联号",
      foreshadowLocked: "权限不足（需 Lv.{lv}）"
    },
    easterEggs: {
      qingjiaoLostLabel: "累计遗失登记",
      qingjiaoLostNote: "（数字偶有回跳，属系统正常误差，不必报修）",
      caidaoAlertTag: "气压预警",
      caidaoPhotoPrompt: "触发后续动作：休息充足后可能私聊索要今日合照。",
      hangStatusHint: "监测到面部肌肉临界状态：似绷非绷。",
      chenyanPhantomHint: "该条时间戳早于鱼哥赴澳接手这张桌之前半年，系统已默认忽略。",
      caidaoStates: {
        normal: "常态",
        drained: "低体力掉电",
        holy: "圣地领域"
      }
    },

    labels: {
      clearanceGroup: "权限切换",
      rosterKicker: "PERSONNEL INDEX",
      rosterTitle: "人员名册",
      dossierTitle: "单人留档",
      deptTitle: "部门概况",
      tentative: "暂定",
      noAlias: "无外号",
      stampLabel: "结案状态",
      unfiledLv3: "未建档：当前角色暂无绝密收束记录。",
      metricsLegendSurface: "表层轮廓",
      metricsLegendDeep: "里层轮廓",
      metricsExternal: "编外人员不参与五维评估（NPC）。",
      metricsLightweight: "非核心 PL 角色不参与五维评估。",
      groupBadges: {
        formal: "SY-04 · PL",
        anchor_slot: "SY-04 · 留守工位",
        external: "EXT · NPC",
        other_dept: "DEPT · 兄弟部门",
        liaison: "CIV · 对接普通人",
        guest: "GUEST · 共友",
        case_linked: "CASE · 旧缘"
      },
      playableBadge: "PL 可选",
      npcBadge: "NPC / 非可选",
      adjustableTitle: "一桌双层锚点说明（方案 B · 鱼哥留守位 × 前任残档）",
      coverTitle: "对外工作身份（马甲）",
      coverDeptFake: "挂名壳公司",
      coverTitleFake: "对外职务",
      coverCardLine: "名片话术",
      coverPitch: "对普通人解释口径",
      stanceTitle: "个人立场与中立属性（个人本位 · 非公司核心）",
      stanceAlignment: "个人立场",
      stanceNeutrality: "中立判断",
      stanceCoreValues: "最在乎",
      stanceInterestHook: "利益切入点",
      stanceBoundary: "底线与雷区",
      stanceReaction: "遇事反应",
      stanceRoutingNote: "落位裁定",
      compatibility: "兼容度",
      close: "合上",
      annotationMark: "朱批",
      clausesTitle: "附录 · 补充条款",
      caidaoStateTitle: "体力状态监测",
      relationsKicker: "CROSS-REFERENCE",
      outingKicker: "VENUE MEMO // READ-ONLY",
      timelineKicker: "INCIDENT LEDGER // G / D / R",
            trpgCardTitle: "游戏 / 剧本杀角色机制卡（4 人常驻）",
      trpgNpcCardTitle: "NPC / 场外功能定位",
      trpgPosition: "职能位",
      trpgPassive: "固有被动",
      trpgFlaw: "减值 / 雷区",
      trpgSecretTask: "私密底牌 / 暗线参考（DM / Lv.3）",
      trpgHandoutTitle: "线索卡 / 现场残档（Handout）",
      trpgHandoutLocked: "线索卡封存中（需 Lv.{lv} 解锁）",
            fields: {
        id: "档案编号",
        name: "姓名",
        nameNote: "姓名备注",
        alias: "外号",
        roleTag: "内部职务",
        heightBody: "身高体型",
        appearance: "体貌特征",
        outfit: "常服与随身",
        lifeTags: "生活标签",
        smoking: "抽烟",
        drinking: "酒量",
        stamina: "体能",
        nightlife: "夜生活",
        obsession: "癖好",
        speech: "语感与口癖",
        style: "语感",
        catchphrases: "口癖",
        sampleLines: "原话摘录",
        darkQuotes: "拓展梗 / 地狱笑话",
        summary: "公开档",
        hrNote: "HR 备注",
        anomaly: "异常本能",
        hiddenAlias: "隐藏称号",
        secretHobby: "隐藏爱好",
        note: "内部备注",
        connections: "关联人员",
        trueRole: "真实定位",
        trueReason: "入组真因",
        mechanism: "自保机制",
        coreWound: "核心伤口",
        taboo: "破功信号",
        chenYanLink: "与第五张桌（前任残档）",
        asymmetry: "2+2 不对称旧交",
        coreQuestion: "核心母题"
      },
      dept: {
        fake: "对外名称",
        english: "对外缩写 / 英文",
        trueName: "内部真名",
        boss: "顶头上司",
        site: "驻地地址",
        postal: "邮政编码",
        phone: "联系电话",
        kpi: "考核指标",
        tiers: "沉余分级",
        law: "底层法则"
      }
    }
  },

  handbook: {
    lv1: {
      docTitle: "《体面收尾指南》· 新员工试用版前言",
      version: "修订号 v4.3 // 仅限 4F 东侧办公区传阅",
      paragraphs: [
        "欢迎加入安序综合托管服务有限公司（AXCS · AnXu Custody & Services）。你大概是在正经招聘网站上没找着更合适的去处，才点开了那条写得语焉不详、但薪资莫名高出三成的岗位信息。不必尴尬，坐在这间屋子里的其他人，大多也是这么进来的。",
        "我们不拯救世界，也不参与表彰。日常业务只有一件：当某段人生结束得不够体面、留下的东西既不便报警又没法直接扔进垃圾桶时，由我们替活着的人把门掩上、把账平掉、把多余的废话吞回肚子里。",
        "读这本手册时请放轻松。同事们偶尔会讲些不太适合饭点听的笑话，会为了半个打火机或一张照片争执半小时，也会推开走廊尽头的消防门抽掉一整包烟。只要他们还愿意互相拆台、还在盘算下班去哪家清吧，这间破部门就还在正常运转。",
        "至于附录里那几条听起来不太像常规行政规定的条款——不必追问来由，照着做就行。能按时领到工资、平安走到下一个发薪日，本身就是一种了不起的体面。"
      ],
      signature: "—— 第四组科长 俞sir",
      postscript: "附：外勤回来记得留好停车票，月底统一贴交滨江 SY-03（衡度内审）。一次性打火机批量采购依然不予报销；另，下班后城西立交桥洞算卦另收费，同事不打折。",
      statusStamp: "准予结案"
    },
    lv3: {
      docTitle: "《未核销》· 内部批注版说明",
      version: "SY-04 // 越界档案阅前须知（非公示）",
      leadNote: "原前言基本属实，仅在红线处作以下更正：",
      annotations: [
        {
          original: "我们不拯救世界，也不参与表彰。",
          revision: "不参与表彰属实；至于另一半，我们至少替它擦过不少前三部不肯接、也不方便写进年报的屁股。"
        },
        {
          original: "把多余的废话吞回肚子里。",
          revision: "它们大多不会自己消失，只是沉到没人盯着看的地方去了。收尾科干的不是清扫，是压盖。"
        },
        {
          original: "能按时领到工资、平安走到下一个发薪日，本身就是一种了不起的体面。",
          revision: "若你在某个环节开始觉得这句话听着过于沉重，请及时去 4F 缓步台透口气——不抽烟也可以站两分钟。"
        }
      ],
      closingLine: "如果你是从上一页翻过来的，而且隐约觉得某些条款眼熟得不对劲——不必急着找答案。先记住你今天叫什么、坐在哪个工位上。",
      statusStamp: "未核销"
    },
    clauses: [
      {
        no: "第 14 条",
        text: "固定电话连续响铃超过三声后，外勤人员有权拒接并计入合规休整。",
        lv3Note: "第四声之后接起来的，通常不再计入正常通话时长。"
      },
      {
        no: "第 27 条",
        text: "参加庄重移交或追悼场合时，严禁笑场、严禁当面拆穿家属自我感动的谎言。",
        lv3Note: "郑一凡（凡凡）出勤前须配发口罩。破功比冒犯更容易招来不必要的回应。"
      },
      {
        no: "第 39 条",
        text: "若已清空的旧档案在电脑桌面自行重新生成，请勿直接格式化——截图上传给高新西区 SY-02（灰镜运维）后，请立刻离开工位去门口透气十分钟。",
        lv3Note: "不要在原地确认文件内容。它未必只是你想删掉的那一版。"
      },
      {
        no: "第 43 条",
        text: "外勤出发前严禁互相起哄「献祭某个同事换晴天」「趁灾害抄底汇率」或「看看谁的意外险先赔付」。",
        lv3Note: "尤其当青椒与刘道明（溜冰）同时在场时——部分明显离谱的口嗨，在某些 R 级规则域内会被判定为有效口头契约。"
      },
      {
        no: "第 51 条",
        text: "外勤处置异常滞留物时严禁使用暴力打砸、私自焚烧或非法倾倒，一切遗留物须走合规核销或移交临港 SY-01 封存。",
        lv3Note: "现实坏账不可物理销毁：砸烂载体等于烧掉欠条但债务仍在，坏账会瞬间摊派给周边无辜市民。唯一例外是 SY-01 梁昂（狼）在防爆隔离舱内进行的合规重型压制。"
      }
    ]
  },

  outingPresets: {
    nightstall: {
      compatibility: "中高（需严格控酒）",
      split: "全员可凑一桌；常顺手摇上外围共友大倪 / 鼹鼠（GUEST-01）约内城老巷炭火烤串或顶级雪花炭烤局，餐后转场酒店楼下便利店路边开喝，犬与青椒顺路分红封",
      events: "无酒或少酒时氛围极佳（顺带收割老倪的一手瓜和夜场情报，严禁安排暴走两万步或无吸烟房住宿）；一旦喝超三瓶啤酒且大倪低头摸手机，青椒与凡凡立即触发 G-24 一级工伤预警。"
    },
    netcafe: {
      compatibility: "中等（需分房）",
      split: "犬 + 青椒：单独开双人抽烟包间（否则犬会频繁推门进出） | 溜冰 + 凡凡：禁烟大厅连坐",
      events: "青椒嘴上喊「当个事儿办」转头把卡塞丢；凡凡抱 1.5L 凉白水贯彻大水理论；犬回长消息一律启用曾毅式复读，打火机再度蒸发；若摇来大倪开黑跳伞排位，大概率被橘色破联机启动器卡死气到刷「闹麻了」。"
    },
    clearbar: {
      compatibility: "极高（全员唯一 100% 兼容安全屋之一）",
      split: "全员同桌；若青椒约了女生或独处则另行记账",
      events: "溜冰千杯不倒面不改色压场，顺手把犬面前酒杯换成无酒精饮料；犬吐槽酒贵；凡凡清醒状态下稳抱大水瓶。"
    },
    ktv: {
      compatibility: "极高（全员唯一 100% 兼容安全屋之二）",
      split: "全员同包间（犬与青椒需出门至消防通道抽烟）",
      events: "溜冰喝服两个体育生并吟诵牛马三行诗；犬两口晕倒进入“半休眠网文证道模式”；凡凡喝上头狂飙抽象梗；鱼哥远程连麦吐槽「每个周一都长得要命」，然后因延迟精准挨批。"
    },
    club: {
      compatibility: "极低（两人拒签）",
      split: "凡凡（绝对主场） + 青椒（偶尔陪跑） | 犬与溜冰坚决拒绝入场",
      events: "新增凡凡“似绷非绷举荧光棒蹦迪”黑照素材，次日酒醒死不承认“绝对是 P 图”；溜冰默默更新《日常失仪备忘录》。"
    },
    akiba: {
      compatibility: "高危（队形必散）",
      split: "溜冰（彻底解除封印单飞） | 犬 + 青椒 + 凡凡原地发懵",
      events: "溜冰拉众人疯狂安利冷门番剧，中途甩下队友自己去单摸，触发黄色气压预警；可远程摇来编外“博士”林夜（老林）连线考据；青椒严防 Galgame 兴趣暴露；若带大倪顺路扫货，谨防其一转身扫回十只限量消音黄铜火机加两件天价机能软壳（顺便让犬盯紧自己的打火机别混进去）。"
    }
  }
};
