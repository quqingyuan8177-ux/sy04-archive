/*
 * data/relationships.js
 * 核心拓扑边（主图仅绘制 SY-04 核心 4 PL + 第五张桌（鱼哥留守位 / 暗层前任残档锚点） + EXT 编外 NPC）。
 * 其他部门 / 对接普通人 / 共友 / 涉案人物不占主 SVG，通过 dossier 里的 connections 字段与事件 cast 关联。
 */
window.RELATIONSHIPS = [
  /* ---- 抽象梗频道（语言隔离） ---- */
  { source: "SY04-03", target: "SY04-04", dimension: "memes", label: "抖音 / 短剧抽象双排", minClearance: 1, dashed: false },
  { source: "SY04-01", target: "SY04-02", dimension: "memes", label: "冷面省电 vs 贴吧死轴", minClearance: 1, dashed: false },
  { source: "SY04-04", target: "SY04-02", dimension: "memes", label: "老梗互通但频率错位（连发刷屏 vs 单条冷插）", minClearance: 1, dashed: false },

  /* ---- 抽烟与禁烟 ---- */
  { source: "SY04-01", target: "SY04-03", dimension: "smoking", label: "门口冒烟联盟 / 网吧单开包间", minClearance: 1, dashed: false },
  { source: "SY04-02", target: "SY04-04", dimension: "smoking", label: "禁烟连坐（菜刀嫌呛常喷除味剂）", minClearance: 1, dashed: false },

  /* ---- 前锋高速 / 残血掉队 ---- */
  { source: "SY04-03", target: "SY04-04", dimension: "stamina", label: "高速前锋 / 爱拍照", minClearance: 1, dashed: false },
  { source: "SY04-01", target: "SY04-02", dimension: "stamina", label: "残血队尾：掉队低气压骂人 → 晚上恢复要照片", minClearance: 1, dashed: false },

  /* ---- 二次元与隐藏爱好 ---- */
  { source: "SY04-02", target: "SY04-03", dimension: "acg", label: "明装“二次元皇帝” ↔ 暗藏 Galgame", minClearance: 2, dashed: true, curve: 70 },
  { source: "SY04-03", target: "EXT-01", dimension: "acg", label: "暗藏 Galgame ↔ 编外动漫博士", minClearance: 2, dashed: true, curve: 56 },
  { source: "SY04-02", target: "EXT-01", dimension: "acg", label: "番剧安利 ↔ 动漫博士远程连线考据", minClearance: 2, dashed: true },
  { source: "SY04-03", target: "SY04-01", dimension: "acg", label: "“认罪选手”与“冷面拍板人”（滑跪 ↔ 兜底）", minClearance: 1, dashed: false },

  /* ---- 旧交与未披露暗线 ---- */
  { source: "SY04-01", target: "EXT-01", dimension: "secrets", label: "发小（知狼旧态）· 极简 ok / okok 同频", minClearance: 2, dashed: true },
  { source: "SY04-02", target: "EXT-02", dimension: "secrets", label: "跨半球护短铁哥们", minClearance: 2, dashed: true },
  { source: "SY04-01", target: "SY04-03", dimension: "secrets", label: "缓步台实为私密复盘据点", minClearance: 2, dashed: true },
  { source: "SY04-01", target: "SY04-04", dimension: "secrets", label: "隐形总管与活跃粘合剂（拉局算差价 ↔ 兜底时差插头）", minClearance: 1, dashed: false, curve: -70 },
  { source: "SY04-01", target: "SY04-00", dimension: "secrets", label: "唯一见过桌底旧帆布包原主（前任陈延），替鱼哥看桌顺带护包", minClearance: 3, dashed: true },
  { source: "SY04-02", target: "SY04-00", dimension: "secrets", label: "帮铁哥们鱼哥挡保洁，实防抽屉里的旧档涂黑签字", minClearance: 3, dashed: true },
  { source: "SY04-03", target: "SY04-00", dimension: "secrets", label: "对第五张桌深处遗物有既视感", minClearance: 3, dashed: true },
  { source: "SY04-04", target: "SY04-00", dimension: "secrets", label: "0% 不知情 · 只当是鱼哥留守桌", minClearance: 3, dashed: true },
  { source: "EXT-02", target: "SY04-00", dimension: "secrets", label: "名义现主（在澳洲）· 跨时差否认旧帆布包", minClearance: 2, dashed: true }
];

window.RELATIONSHIP_LAYOUT = {
  "SY04-00": [410, 255],
  "SY04-01": [280, 135],
  "SY04-02": [280, 375],
  "SY04-03": [540, 135],
  "SY04-04": [540, 375],
  "EXT-01": [130, 90],
  "EXT-02": [130, 420]
};
