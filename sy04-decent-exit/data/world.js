/*
 * data/world.js
 * 单一数据源：双层标题、马甲集团与跨部门架构、登录门禁、全站微文案、跑团语料、员工手册、团建预设。
 */
window.WORLD_DATA = {
  meta: {
    lv1Title: "体面收尾指南",
    lv1Code: "AXCS // SOP-DECENT EXIT · AnXu Custody & Services",
    lv3Title: "未核销",
    lv3Code: "UNRECONCILED // SY-04 越界收束卷宗",
    companyAbbrFake: "AXCS",
    companyEnglishFake: "AnXu Custody & Services Co., Ltd.",
    departmentFake: "安序综合托管服务有限公司（AXCS · AnXu Custody & Services）· 特殊遗留与旧档收尾科",
    departmentTrue: "沉余处理处 · 第四外勤收束组（SY-04）",
    boss: "俞科长（俞sir / 外号大仙）",
    officeSite: "汐川市 静港区 东纬旧街 404 号 安序旧厦 4F 东侧（4F-E 常闭消防门内）",
    postalCode: "904044",
    officePhone: "0904-5550-0414",
    officePhoneNoteLv1: "（工作日 09:30–18:00 · 响铃超三声自动转休整）",
    officePhoneNoteLv3: "（第四声之后切勿接听；夜间急事可至城西立交三号桥洞寻大仙）",
    kpiName: "社会静默率",
    coreLaw: "沉余定律：未消解的丑陋、荒谬与遗憾会从人情渗进信息，最终烂成扭曲局部常识的规则。"
  },

  /* 对外伪装主体与跨部门挂点（方便后续新增其他部门与外界普通人 NPC） */
  coverOrg: {
    companyFake: "安序综合托管服务有限公司（简称：安序托管 / AXCS）",
    companyEnglish: "AnXu Custody & Services Co., Ltd.",
    companyTrue: "沉余处理处（隐秘善后与异常收束体系）",
    businessScope: "对外工商范围：家庭遗留资产清点、老旧档案数字化归档、物业法务协理、设备回收、社区舆情沟通外包。",
    coverPitch: "对普通委托人的统一口径：“我们干的是帮家属、物业和公司擦屁股的杂活，不抢报警、不占热搜，事办完开正规发票。”",
    departments: [
      {
        code: "SY-04",
        nameFake: "特殊遗留与旧档收尾科（4F 东侧）",
        nameTrue: "第四外勤收束组",
        duty: "一线外勤：G 级现实收尾、D 级现场初勘及异常接盘。",
        linkHint: "核心 4 名 PL（狼 / 菜刀 / 青椒 / 航哥）+ 科长俞sir（大仙）"
      },
      {
        code: "SY-01",
        nameFake: "仓储与资产清点部（城南旧库）",
        nameTrue: "物证收缴与封存科",
        duty: "接收、铅封、保管高风险遗物与不便流入二手市场的旧物件。",
        linkHint: "预留分组：DEPT（其他部门）"
      },
      {
        code: "IT-02",
        nameFake: "企业灾备与数字化运维组（B2 机房）",
        nameTrue: "数据清洗与镜像监控室",
        duty: "查杀删不掉的缓存、模仿死者的残留账号与自重生空镜照片。",
        linkHint: "示例人物：周工（DEPT-IT）"
      },
      {
        code: "PR-03",
        nameFake: "品牌合规与对外事务部",
        nameTrue: "静默评估与舆情对接处",
        duty: "改写通报措辞、压下群聊流言，维护「社会静默率」KPI。",
        linkHint: "预留分组：DEPT（其他部门）"
      },
      {
        code: "MED-01",
        nameFake: "员工健康与 EAP 外包中心",
        nameTrue: "善后与心理脱敏室",
        duty: "发放安抚手册、跟踪越界后遗症，实际审批预算常年吃紧。",
        linkHint: "预留分组：DEPT（其他部门）"
      },
      {
        code: "FIN-00",
        nameFake: "财务内审与报销审批处",
        nameTrue: "封口津贴与审计科",
        duty: "卡死「心理安抚费」与「11 个一次性打火机」报销的终极部门。",
        linkHint: "示例人物：宋宁（DEPT-FIN）"
      }
    ],
    liaisons: [
      { kind: "物业管理处", desc: "老小区门禁、停车泊位、电梯故障与夜半噪音投诉对接（例：CIV-01 王主管）。" },
      { kind: "律所与公证处", desc: "无遗嘱纠纷、封口协议模板与资产交接文书背书（例：CIV-02 许律师）。" },
      { kind: "殡仪与移交点", desc: "追悼会场秩序协理，高发触发手册第 27 条憋笑危机。" },
      { kind: "二手旧货与典当", desc: "消化不便见光的藏品、老光盘与旧办公设备（常联动 EXT-01 老林）。" },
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
      subtitle: "安序综合托管服务有限公司（AXCS · AnXu Custody & Services）· 特殊遗留与旧档收尾科",
      notice: [
        "本终端仅收录常规遗留事务与对外马甲人员台账。",
        "若在缓步台闻到纸烟味，属正常排风误差；若门内正在争论，请等对方讲完再敲。",
        "推门即视为已知晓并自愿忽略本页未列明的全部条款。"
      ],
      contact: [
        { label: "驻地地址", value: "汐川市静港区东纬旧街 404 号 安序旧厦 4F 东侧（常闭消防门内）" },
        { label: "邮政编码", value: "904044" },
        { label: "联系电话", value: "0904-5550-0414（工作日 09:30–18:00 · 响铃超三声转休整）" }
      ],
      buttonText: "推门核验",
      hoverHint: "确认本人非无辜访客",
      verifySequence: ["正在核对工牌与对外马甲……", "异常记录：暂不披露", "准予通行"],
      footerLeft: "AXCS 内部留档 · 差旅与打火机报销请附原始票据",
      footerRight: "AXCS ·《体面收尾指南》· 跑团档案台账"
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
      verifySequence: ["正在比对残存指纹……", "历史日期校验：已忽略冲突", "封条已解除"],
      footerLeft: "沉余处理处内部留档 · 禁止外传与口头转述",
      footerRight: "《未核销》· 越界收束卷宗"
    }
  },

  uiCopy: {
    clearance: {
      lv1Label: "Lv.1 公开台账",
      lv2Label: "Lv.2 灰区备注",
      lv3Label: "Lv.3 绝密卷宗",
      switchHintLv1: "已切回 PL 公开台账视图。眼不见为净。",
      switchHintLv2: "正在调取线索灰区备注。以下内容仅限车队内部传阅。",
      switchHintLv3: "KP / DM 绝密视角已解锁。阅读记录已归档，请保持体面。",
      lv3FooterGhostDate: "上次核对日期：半年前 · ████/██/██（已划除）",
      backToGateBtn: "退回消防门外",
      orgNavBtn: "马甲架构",
      trpgNavBtn: "跑团检定",
      timelineNavBtn: "事件台账",
      handbookBtn: "员工须知"
    },
    search: {
      placeholderLv1: "检索姓名、外号、对外身份或口癖……",
      placeholderLv3: "检索代号、异常特征或涂黑残留词条……",
      clearLabel: "清空",
      filterAll: "全部留档",
      filterFormal: "SY-04 核心 4 PL",
      filterAnchor: "EMPTY 空工位锚点",
      filterExternal: "EXT 编外 NPC",
      filterOtherDept: "DEPT 兄弟部门",
      filterLiaison: "CIV 对接普通人",
      filterGuest: "GUEST 共友 / 旧识",
      filterCaseLinked: "CASE 涉案 / 旧缘",
      formalNote: "本组 4 名同事为跑团唯一可选 PL 角色；每人均配有对外普通职场马甲。",
      anchorNote: "4F 靠门第五张空工位（方案 A 定版背景锚点，不入 4 PL 可选池）：陈延半年前休学/离职后失联，仅留旧帆布包与划掉的日期单。",
      externalNote: "编外人员不参与跑团 PL 代入，仅作场外顾问 / 远程 NPC 轻量建档。",
      otherDeptNote: "同属安序体系的其他处室与中后台接口人员（含科长俞sir及扩展示例），方便跨部门踢皮球与领道具。",
      liaisonNote: "与安序马甲日常对接的普通社会人员（物业、律所、公证、殡仪、IT 外包等），默认不知晓里层异常。",
      guestNote: "外围共友与旧识好友独立建档，不隶属公司也不一定知情，随时可往任意独立事件里插。",
      caseLinkedNote: "委托人、前任等涉案 / 旧缘人物独立归档，不强绑主线，按事件编号挂接即可。"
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
          body: "暂未录入新角色。后续在 data/characters.js 复制 templates 区段，填 group: \"guest\" 即可自动归入此栏。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "外围留档槽位为空",
          body: "无关普通人原则上不纳入越界监控。如需建档，仅填公开档与马甲关系，Lv.3 保持未建档即可。",
          actionLabel: "返回全部留档"
        }
      },
      case_linked: {
        lv1: {
          title: "涉案 / 旧缘槽位已就绪",
          body: "暂未录入委托人、前任等旧缘人物。后续新增 group: \"case_linked\" 即可挂接至任意事件编号。",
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
          title: "其他部门槽位为空",
          body: "可在 data/characters.js 新增 group: \"other_dept\" 并关联 coverOrg.departments 的部门代码。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "跨处室密档为空",
          body: "兄弟部门未登记其他越界联系人。",
          actionLabel: "返回全部留档"
        }
      },
      liaison: {
        lv1: {
          title: "对外对接普通人槽位为空",
          body: "可在 data/characters.js 新增 group: \"liaison\"（物业、律所、公证、居委、殡仪等）。",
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
          title: "空工位检索为空",
          body: "当前搜索词未命中第五张空工位记录，可清空筛选返回全部留档。",
          actionLabel: "返回全部留档"
        },
        lv3: {
          title: "空工位记录已清除",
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
      metricsDisclaimer: "注：可直接作为跑团 D100 检定参考阈值；「跑团检定」栏仅开放 4 名正式同事 PL 一键带入。",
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
      relationsCoreOnlyNote: "主拓扑图仅展示 SY-04 核心 4 PL、第五张空工位（虚框背景锚点）及 EXT 长期编外；其他部门、对接普通人、共友及涉案人物不占主图。"
    },
    org: {
      kicker: "COVER CORPORATION // DEPARTMENTS",
      titleLv1: "对外马甲与跨部门架构",
      titleLv3: "安序托管马甲 ↔ 沉余处理处里层映射",
      subLv1: "为方便向外界解释业务并预留「其他部门 / 普通人对接」角色挂点，对外统一以安序托管名义开展工作。",
      subLv3: "每个马甲部门均对应一个实际收束职能；新角色只需挂载 deptCode 或对应社会接口即可落地。",
      companyFakeLabel: "对外马甲主体",
      companyEnglishLabel: "对外英文全称",
      companyTrueLabel: "内部真实归属",
      addressLabel: "登记地址与邮编",
      phoneLabel: "总机与外勤专线",
      scopeLabel: "工商经营范围",
      pitchLabel: "对外统一口径",
      deptHeading: "内部 ↔ 马甲部门表（预留 DEPT 扩展位）",
      liaisonHeading: "外界常态对接接口（预留 CIV 普通人扩展位）",
      deptTrueTag: "里：",
      deptLockedTag: "（里层职能需 Lv.2 及以上权限查看）"
    },
    outingSimulator: {
      title: "团建与外勤后去向推演",
      subtitle: "人员兼容性测算（非强制，但建议出勤前看一眼）",
      intro: "本组正式员工在烟瘾、酒量、体能与噪音耐受上几乎不存在交集。点选拟前往的场地，可预演分房方案、潜在吐槽点及触发事件。",
      promptEmpty: "请点选上方任意场地以查看推演结果。",
      disclaimer: "注：清吧与 KTV 系目前实测唯一兼容全部正式成员的场地。若强行安排其他去向，由此产生的打火机损耗、低气压抱怨及合照纠纷，FIN-00 概不报销。",
      lv3Footnote: "补充备注：聚餐并非浪费经费。只要这几个人还在抱怨啤酒太贵、走路太累或别人太吵，通常说明他们暂时还没滑向另一边。",
      triggerLabel: "预计触发事项",
      roomSplitLabel: "人员分流",
      venues: {
        netcafe: "网吧",
        clearbar: "清吧",
        ktv: "KTV",
        club: "夜店",
        akiba: "动漫街 / 秋叶原"
      }
    },
    timeline: {
      titleLv1: "事件编号台账（模组池）",
      titleLv3: "事件编号台账（KP 主持 / 暗线视图）",
      subtitleLv1: "取消分卷束缚，全部事件仅以跳号编号（G / D / R）独立管理；每单自带马甲入场方式，随时可插新事件与新人物。",
      subtitleLv3: "KP 视图：虚标分级、线索卡（Handout）与半年前残留均已开放；可按编号自由调序开团。",
      specTitle: "编号规则与扩写规范",
      filters: {
        all: "全部编号",
        G: "G 灰档（纯现实）",
        D: "D 灰黑档（数字遗骸）",
        R: "R 黑档（规则怪谈）",
        open: "留白待填号段"
      },
      expandAllBtn: "展开全部模组",
      collapseAllBtn: "收起全部",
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
      foreshadowKind: { hard: "硬暗线", soft: "可选呼应" },
      foreshadowPlanted: "触发号",
      foreshadowPayoff: "关联号",
      foreshadowLocked: "权限不足（需 Lv.{lv}）"
    },
    trpg: {
      titleLv1: "跑团检定终端（4 PL 专用）",
      titleLv3: "KP / DM 暗骰与检定终端",
      subtitleLv1: "零外链轻量桌游助手：可选角色仅保留 SY-04 核心 4 名同事（狼 / 菜刀 / 青椒 / 航哥）；第五张空工位、编外、其他部门与普通人不入 PL 池。",
      subtitleLv3: "暗房模式已开启：投骰默认切至里层阈值（v3），并附按人设重新检索扩充的 2026 流行梗与地狱冷笑话语料库。",
      playableOnlyHint: "切换 PL 席位不会打断上方阅读其他 NPC 档案：",
      activeCharLabel: "当前检定 PL",
      tierSurfaceTag: "表层阈值",
      tierDeepTag: "里层阈值",
      targetLabel: "检定目标值（≤ 成功）",
      skillCustomLabel: "手动自定义",
      rollD100Btn: "投掷 D100",
      rollD6Btn: "投掷 1D6",
      roll2D6Btn: "投掷 2D6",
      rollQuietBtn: "静默 / 憋笑检定",
      clearLogBtn: "清空骰录",
      emptyLog: "尚未掷骰。在上方点选 4 名同事之一及五维阈值即可开检。",
      logPrefix: "最近记录",
      outcomes: {
        crit: "大成功",
        extreme: "极难成功",
        hard: "困难成功",
        ok: "成功",
        fail: "失败",
        fumble: "大失败"
      },
      outcomeNotes: {
        crit: "体面到财务甚至愿意给你报一张打车票。",
        extreme: "没惊动任何人，社会静默率 +1。",
        hard: "勉强兜住，记得开发票。",
        ok: "过了，但别问细节。",
        fail: "场面开始往「烧心」方向滑。",
        fumble: "建议立刻退回 4F 消防门外当背手负鼠。"
      },
      quietRollLabel: "静默检定",
      banterTitle: "拓展梗库与黑色幽默（按人设重配 · 2026）",
      banterSub: "结合网文、二游、职场牛马与经典地狱笑话重新配给各人设（不再照搬原始聊天记录），可按标签筛选：",
      banterFilters: {
        all: "全部",
        gallows: "地狱冷笑话",
        work: "职场马甲梗",
        wolf: "狼 / 邪修省电",
        caidao: "菜刀 / 外耗拆条",
        qingjiao: "青椒 / 抽象漂泊",
        hang: "航哥 / 大水绷住",
        ext: "编外 / 冷面百科"
      },
      banterCards: [
        { tag: "wolf", speaker: "狼", line: "地狱有没有吸烟区？有的，整个地狱都是。", ctx: "退回 4F 缓步台抽纸烟时的标准开场。" },
        { tag: "wolf", speaker: "狼", line: "天堂和地狱哪边 Wi-Fi 快？地狱，修网的工程师全在那加班呢。", ctx: "D 级机房断网 / 遇到 B2 周工抓狂时使用。" },
        { tag: "wolf", speaker: "狼", line: "如果明天世界末日，我就把今天的工单拖到明天。", ctx: "践行「邪修」低能耗法与曾毅式回复，能不回绝不多打字。" },
        { tag: "wolf", speaker: "狼", line: "这周连轴转，我就是那只背手负鼠。", ctx: "累到微驼但不倒，嘴上摆烂却默默把泊位和发票算齐。" },
        { tag: "caidao", speaker: "菜刀", line: "听说十八层地狱至今没装电梯，阎王爷还在回那封客诉信。", ctx: "无电梯老小区爬上六楼时的低气压爆裂吐槽。" },
        { tag: "caidao", speaker: "菜刀", line: "死神为什么天天穿黑的？因为出席正式场合最不出错。", ctx: "解释自己为什么出外勤也要把浅色衬衫扣到最顶一颗。" },
        { tag: "caidao", speaker: "菜刀", line: "与其内耗自己，不如外耗甲方。", ctx: "把“反驳型死轴”升级成 2026 外耗护体哲学。" },
        { tag: "caidao", speaker: "菜刀", line: "能不能干？能干。想不想干？不想。——这单不烧心才怪。", ctx: "牛马三行诗接审计投诉，推完眼镜照样甩出七条清单。" },
        { tag: "qingjiao", speaker: "青椒", line: "行，当个事儿办。", ctx: "嘴上承诺最痛快，转头把门禁卡和凭证塞进第十个口袋。" },
        { tag: "qingjiao", speaker: "青椒", line: "孟婆汤记得给我无糖去冰，反正喝完你也不记得甜不甜。", ctx: "调侃留不住东西和前任的「奥德赛时期」漂泊感。" },
        { tag: "qingjiao", speaker: "青椒", line: "投胎名额就跟抢演唱会票一样，好人家的三秒就没了。如何呢又能怎，爱你老己，明天见。", ctx: "晚上推完 Galgame / 打完排位后的孤单自我安慰。" },
        { tag: "qingjiao", speaker: "青椒", line: "你这胆子真是肥嘟嘟的，敢跟咱们玩「我要验牌」？", ctx: "外勤套话被对方耍滑头时的短剧抽象反击。" },
        { tag: "hang", speaker: "航哥 / 航航", line: "人身上一切精神内耗都是缺水，来，大水理论启动——1.5L 凉白水。", ctx: "清醒团建或出勤前强行给自己降血压的真信仰。" },
        { tag: "hang", speaker: "航哥 / 航航", line: "不是熬夜，是「晚间意识活跃」；这活急？问题不大，轻松绷住。", ctx: "戴口罩憋笑或通宵肝实况后的嘴硬辩解。" },
        { tag: "hang", speaker: "航哥 / 航航", line: "人为什么怕死？因为从来没人回来写过评价，一颗星都没有。", ctx: "气氛稍微发凉时，他突然甩出一句让人接不住的冷吐槽。" },
        { tag: "hang", speaker: "航哥 / 航航", line: "跟这几位共事前额叶友好——就是早高峰赶场主打一个「中国人能飞」。", ctx: "全组最强社交粘合剂的体面夸奖。" },
        { tag: "work", speaker: "安序马甲通用", line: "上班如上坟，唯一区别是坟里的人不用回微信。", ctx: "俞sir 深夜在桥洞收完摊弹语音派单时，全员脑内的统一弹幕。" },
        { tag: "work", speaker: "俞sir（大仙）", line: "你已经没机会了，年纪太大了——我从小就练，练了好几年。", ctx: "航航一本正经请教“能不能教我算命”时，俞sir 顶着高智商玄学脸的冷酷回绝。" },
        { tag: "work", speaker: "俞sir（大仙）", line: "明天的考题我都起卦算好了，别问准不准，心诚则灵，不准是你八字太冲。", ctx: "大仙早年流传最广的玄学战绩，如今用来解释为什么派单经常虚标。" },
        { tag: "gallows", speaker: "俞sir（大仙）", line: "你命里缺火不代表 FIN-00 给你报销十一个打火机。", ctx: "一边在桥洞摇三枚铜钱、一边语音驳回外勤杂费的经典名场面。" },
        { tag: "gallows", speaker: "通用 / 档案页脚", line: "如果人有九条命，三条早就用掉了：一条在考试，一条在面试，一条在看财务驳回的打火机报销单。", ctx: "适合印在 FIN-00 报销退回通知单背面。" },
        { tag: "ext", speaker: "老林（博士）", line: "阎王翻开生死簿，第一句肯定是：「你『稍后观看』里还有三千部番，可惜了。」", ctx: "顶着高冷学者脸一本正经说地狱笑话。" },
        { tag: "ext", speaker: "老林（博士）", line: "不喝孟婆汤的话，下辈子还得接着还这辈子的学贷。——行吧，那这事不吃压力，当纯过日子。", ctx: "极度冷静且扎心的省电点评，常配曾毅式复读末尾两字。" },
        { tag: "ext", speaker: "鱼哥", line: "人生苦短，苦是真的，短是骗人的，每个周一都长得要命。", ctx: "澳洲跨时差上线第一句话，紧接一个慢半拍表情包。" },
        { tag: "ext", speaker: "鱼哥", line: "我为什么投胎成这样？估计那天排队网络太卡，按了下刷新。", ctx: "解释自己永远慢半拍背锅的终极原因。" }
      ]
    },
    easterEggs: {
      qingjiaoLostLabel: "累计遗失登记",
      qingjiaoLostNote: "（数字偶有回跳，属系统正常误差，不必报修）",
      caidaoAlertTag: "气压预警",
      caidaoPhotoPrompt: "触发后续动作：休息充足后可能私聊索要今日合照。",
      hangStatusHint: "监测到面部肌肉临界状态：似绷非绷。",
      chenyanPhantomHint: "该条时间戳与人事入职表存在半年前的冲突，系统已默认忽略。",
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
        anchor_slot: "SY-04 · 空工位",
        external: "EXT · NPC",
        other_dept: "DEPT · 兄弟部门",
        liaison: "CIV · 对接普通人",
        guest: "GUEST · 共友",
        case_linked: "CASE · 旧缘"
      },
      playableBadge: "PL 可选",
      npcBadge: "NPC / 非可选",
      adjustableTitle: "空工位锚点说明（方案 A 定版 · 非 DMPC）",
      coverTitle: "对外工作身份（马甲）",
      coverDeptFake: "挂名部门",
      coverTitleFake: "对外职务",
      coverCardLine: "名片话术",
      coverPitch: "对普通人解释口径",
      compatibility: "兼容度",
      close: "合上",
      annotationMark: "朱批",
      clausesTitle: "附录 · 补充条款",
      caidaoStateTitle: "体力状态监测",
      relationsKicker: "CROSS-REFERENCE",
      outingKicker: "OUTING FORECAST",
      timelineKicker: "INCIDENT LEDGER // G / D / R",
      trpgKicker: "4-PL TERMINAL // D100",
      trpgCardTitle: "跑团角色卡（PL 专用）",
      trpgNpcCardTitle: "NPC / 场外功能定位",
      trpgPosition: "职能位",
      trpgPassive: "固有被动",
      trpgFlaw: "减值 / 雷区",
      trpgSecretTask: "私密任务（KP / 本人）",
      trpgHandoutTitle: "线索卡 / 现场残档（Handout）",
      trpgHandoutLocked: "线索卡封存中（需 Lv.{lv} 解锁）",
      trpgRollShortcut: "带入该 PL 数值检定",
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
        chenYanLink: "与空工位（陈延）",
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
      version: "修订号 v4.2 // 仅限 4F 东侧办公区传阅",
      paragraphs: [
        "欢迎加入安序综合托管服务有限公司（AXCS · AnXu Custody & Services）特殊遗留与旧档收尾科。你大概是在正经招聘网站上没找着更合适的去处，才点开了那条写得语焉不详、但薪资莫名高出三成的岗位信息。不必尴尬，坐在这间屋子里的其他人，大多也是这么进来的。",
        "我们不拯救世界，也不参与表彰。日常业务只有一件：当某段人生结束得不够体面、留下的东西既不便报警又没法直接扔进垃圾桶时，由我们替活着的人把门掩上、把账平掉、把多余的废话吞回肚子里。",
        "读这本手册时请放轻松。同事们偶尔会讲些不太适合饭点听的笑话，会为了半个打火机或一张照片争执半小时，也会推开走廊尽头的消防门抽掉一整包烟。只要他们还愿意互相拆台、还在盘算下班去哪家清吧，这间破部门就还在正常运转。",
        "至于附录里那几条听起来不太像常规行政规定的条款——不必追问来由，照着做就行。能按时领到工资、平安走到下一个发薪日，本身就是一种了不起的体面。"
      ],
      signature: "—— 收尾科科长 俞sir",
      postscript: "附：外勤回来记得留好停车票，月底统一贴交 FIN-00。一次性打火机批量采购依然不予报销；另，下班后城西立交桥洞算卦另收费，同事不打折。",
      statusStamp: "准予结案"
    },
    lv3: {
      docTitle: "《未核销》· 内部批注版说明",
      version: "SY-04 // 越界档案阅前须知（非公示）",
      leadNote: "原前言基本属实，仅在红线处作以下更正：",
      annotations: [
        {
          original: "我们不拯救世界，也不参与表彰。",
          revision: "不参与表彰属实；至于另一半，我们至少替它擦过不少不方便写进年报的屁股。"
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
        lv3Note: "郑一航出勤前须配发口罩。破功比冒犯更容易招来不必要的回应。"
      },
      {
        no: "第 39 条",
        text: "若已清空的旧档案在电脑桌面自行重新生成，请勿直接格式化——截图上传给 IT-02 后，请立刻离开工位去门口透气十分钟。",
        lv3Note: "不要在原地确认文件内容。它未必只是你想删掉的那一版。"
      },
      {
        no: "第 43 条",
        text: "外勤出发前严禁互相起哄「献祭某个同事换晴天」「趁灾害抄底汇率」或「看看谁的意外险先赔付」。",
        lv3Note: "尤其当许明远与蔡道明同时在场时——部分明显离谱的口嗨，在某些 R 级规则域内会被判定为有效口头契约。"
      }
    ]
  },

  outingPresets: {
    netcafe: {
      compatibility: "中等（需分房）",
      split: "狼 + 青椒：单独开双人抽烟包间（否则狼会频繁推门进出） | 菜刀 + 航哥：禁烟大厅连坐",
      events: "青椒嘴上喊「当个事儿办」转头把卡塞丢；航哥抱 1.5L 凉白水贯彻大水理论；狼回长消息一律启用曾毅式复读省电，打火机再度蒸发。"
    },
    clearbar: {
      compatibility: "极高（全员唯一 100% 兼容安全屋之一）",
      split: "全员同桌；若青椒约了女生或独处则另行记账",
      events: "菜刀千杯不倒面不改色压场，顺手把狼面前酒杯换成无酒精饮料；狼吐槽酒贵；航哥清醒状态下稳抱大水瓶。"
    },
    ktv: {
      compatibility: "极高（全员唯一 100% 兼容安全屋之二）",
      split: "全员同包间（狼与青椒需出门至消防通道抽烟）",
      events: "菜刀喝服两个体育生并吟诵牛马三行诗；狼两口晕倒进入“半休眠网文证道模式”；航哥喝上头狂飙抽象梗；鱼哥远程连麦吐槽「每个周一都长得要命」，然后因延迟精准挨批。"
    },
    club: {
      compatibility: "极低（两人拒签）",
      split: "航哥（绝对主场） + 青椒（偶尔陪跑） | 狼与菜刀坚决拒绝入场",
      events: "新增航哥“似绷非绷举荧光棒蹦迪”黑照素材，次日酒醒死不承认“绝对是 P 图”；菜刀默默更新《日常失仪备忘录》。"
    },
    akiba: {
      compatibility: "高危（队形必散）",
      split: "菜刀（彻底解除封印单飞） | 狼 + 青椒 + 航哥原地发懵",
      events: "菜刀拉众人疯狂安利冷门番剧，中途甩下队友自己去单摸，触发黄色气压预警；可远程摇来编外“博士”老林连线考据；青椒严防 Galgame 兴趣暴露。"
    }
  }
};
