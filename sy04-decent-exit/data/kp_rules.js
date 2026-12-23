/*
 * data/kp_rules.js
 * 跑团台（KP 主持幕布 + 4-PL 检定工作台）配置与界面文案（零硬编码 UI 文案，纯 ES5）。
 */
window.KP_RULES_DATA = {
  navBtnLabel: "跑团台",
  kicker: "TRPG WORKBENCH // SY-04",
  titlePl: "跑团出勤台（PL 玩家视角）",
  titleKp: "跑团主持台（KP 幕布）",
  subtitlePl: "防剧透玩家视图：右侧可直接投骰检定，左侧速查 4 PL 马甲与桌边梗库；主持带团请点右侧「开启 KP 视图」。",
  subtitleKp: "一体化控场台：顶部 4 组紧凑计数器，左侧分标签推进场景/线索/结局，右侧常驻 4-PL 检定骰盘。",
  openSwitchLabel: "开启 KP 视图",
  closeSwitchLabel: "切回 PL 视图",
  backArchiveLabel: "返回档案",
  storageKeys: {
    kpOpen: "sy04.kpOpen",
    delivered: "sy04.kpDelivered",
    moduleId: "sy04.kpModuleId"
  },

  tabs: {
    scene: "场景与朗读",
    handouts: "线索投放",
    brief: "简报与结局",
    banter: "桌边梗库",
    plCard: "PL 出勤卡"
  },

  moduleSelectorLabel: "模组",
  moduleEmpty: "未检测到已挂载模组（请确认 modules/*.js 已引入）。",
  resetModuleBtn: "重置本场",
  coverBriefLabel: "AXCS 马甲入场口径",
  kpTruthLabel: "KP 核心真相（绝密）",

  counters: {
    silence: {
      label: "社会静默率",
      min: 0,
      max: 100,
      warnAt: 40,
      statusOk: "可控",
      statusWarn: "预警",
      statusCrash: "翻车",
      resetLabel: "满"
    },
    caidao: {
      label: "菜刀气压",
      min: 0,
      max: 3,
      levels: [
        "0/3 常态",
        "1/3 发沉",
        "2/3 临界",
        "3/3 掉电（圆场 -20｜拆条 +15）"
      ],
      fullBuffText: "气压满 3 档：社交圆场 -20｜规则拆条 +15",
      restBtn: "休整",
      applySocialBtn: "圆场 -20",
      applyRuleBtn: "拆条 +15"
    },
    qingjiao: {
      label: "青椒丢物",
      durationSec: 180,
      startBtn: "计时",
      pauseBtn: "暂停",
      resetTimerBtn: "归位",
      rollBtn: "1D6 暗骰",
      expiredHint: "三分钟已到，点暗骰！",
      logSkill: "青椒丢物暗骰",
      logWho: "KP · 青椒",
      rollTable: [
        { min: 1, max: 3, tone: "warn", title: "1–3｜暂时蒸发 · 藏进夹层", desc: "掏遍工装裤摸空并光速滑跪认罪；实际卡在随身袋夹层信封或空卡套里，需复盘动作轨迹找回。", publicTag: "夹层暂失" },
        { min: 4, max: 5, tone: "ok", title: "4–5｜错位吞噬 · 消解危险物", desc: "若为异常/高危小物件则直接滑入现实夹缝消解；若为普通物证则奇异地留在队友包底或物业桌上。", publicTag: "错位转移" },
        { min: 6, max: 6, tone: "crit", title: "6｜奇迹仍在兜里", desc: "众人正准备翻脸时他从最外侧裤兜掏了出来：“逗你的，我早放好了。”", publicTag: "原位留存" }
      ]
    },
    yusir: {
      label: "俞sir 桥洞",
      rollBtn: "1D6 乌龙",
      logSkill: "桥洞突发乌龙",
      logWho: "DEPT-00 俞sir",
      table: [
        { roll: 1, title: "1｜58 秒玄学语音", desc: "前 50 秒讲今日离卦冲克、建议往东南避一避，最后 8 秒压低声音补充：“打车票抬头开安序全称，别忘了。”", publicTag: "桥洞语音" },
        { roll: 2, title: "2｜FIN-00 宋财务驳回打火机报销", desc: "群里弹出退单红批：「无法界定 11 个一次性打火机属合理消耗品，驳回。」狼沉默三秒把烟揣回兜。", publicTag: "报销驳回" },
        { roll: 3, title: "3｜物业拷问 AXCS 马甲", desc: "现场物业或保安盯住工牌追问：「你们安序托管到底是哪个街道外包的？执照呢？」需立刻过一次社交圆场稳住马甲。", publicTag: "马甲盘查" },
        { roll: 4, title: "4｜狼打火机失踪", desc: "狼摸遍卫衣口袋发现打火机不翼而飞；青椒吹着口哨移开视线：“不儿，这次真不是我顺的。”", publicTag: "火机蒸发" },
        { roll: 5, title: "5｜航航主队推送憋笑危机", desc: "庄重场合手机锁屏突然弹出主队绝杀比分 / 实况抽卡推送，立刻触发手册第 27 条憋笑检定（情绪稳定）。", publicTag: "第27条预警" },
        { roll: 6, title: "6｜澳洲鱼哥跨时差吐槽", desc: "工作小群被澳洲鱼哥顶起，慢半拍发来四字吐槽配黄豆表情包；俞sir 顺势点名：“怎么，延迟三秒笑得特别响？”", publicTag: "跨半球背锅" }
      ]
    }
  },

  scenes: {
    prevBtn: "上一幕",
    nextBtn: "下一幕",
    readAloudLabel: "朗读稿（可直接念或复制发群）",
    copyReadAloudBtn: "复制朗读稿",
    copiedReadAloudBtn: "已复制朗读稿",
    kpNotesLabel: "KP 实战备忘",
    npcChecksLabel: "检定与 NPC 提示",
    clausesLabel: "关联手册条款",
    clauseJumpHint: "点击查阅《员工手册》对应条款"
  },

  npcSection: {
    heading: "本模组 NPC 速查",
    attitudeLabel: "态度",
    counterLabel: "应对"
  },

  handouts: {
    heading: "线索卡投放（一键复制纯文本发群）",
    copyBtn: "复制发群",
    copiedBtn: "已复制",
    copyFailBtn: "请手动复制",
    markDeliveredBtn: "标记已发",
    deliveredBtn: "已发放",
    deliveredBadge: "已发",
    pendingBadge: "未发"
  },

  endings: {
    heading: "结局分支（随静默率自动高亮）",
    matchedBadge: "当前匹配",
    conditionPrefix: "条件："
  }
};
