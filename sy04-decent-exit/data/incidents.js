/*
 * data/timeline.js
 * 扁平编号驱动的事件 / 模组台账（取消 V1/V2/V3 分卷）。
 * 新增事件只需选一个空闲编号（G-xx / D-xx / R-xx）追加进 cases 数组即可。
 */
window.TIMELINE = {
  idSpec: [
    { prefix: "G-01 ~ G-99", label: "纯现实（灰档）", desc: "家庭谎言、奇葩遗产、财务扯皮、旧友聚会等零超自然短本。已用：G-01 / G-06 / G-14 / G-22。" },
    { prefix: "D-01 ~ D-99", label: "数字遗骸（灰黑档）", desc: "异常缓存、删不掉的照片与模仿死者的旧账号。已用：D-01 / D-05 / D-09。" },
    { prefix: "R-01 ~ R-99", label: "规则怪谈（黑档）", desc: "扭曲社交契约与死规则，必须借助马甲与角色缺陷破局。已用：R-01 / R-04。" }
  ],

  cases: [
    {
      id: "G-01",
      tier: "G",
      kind: "core",
      order: 10,
      title: "体面遗产与空鞋盒",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：AXCS 安序托管「遗留资产交接组」受物业委托介入。",
      chapters: "入门短本 · ~2–3 小时（4 PL）",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "DEPT-00", "CIV-01"],
      goal: "赶在两家亲属翻脸报警前，完成城西无电梯六楼独居老人私房遗留物的体面交接与平账。",
      resistance: "亲属互相甩锅；老小区六楼打残狼和菜刀，航哥拍照引爆菜刀低气压吐槽；青椒将储物柜凭证塞进口袋当场找不着；需向王主管维持马甲。",
      infoGain: "立住 4F 消防门、手册第 27 条（航哥戴口罩憋笑）、青椒光速滑跪找回信封凭证、狼核对电表欠条与停车票。",
      softHook: "电表盒背面夹着一张已划结清勾的旧欠条，可随时接往新 G 级支线；回到 4F 办公室时，靠门那张空工位桌角的日期单莫名停在半年前。",
      handouts: [
        {
          id: "H-G01-A",
          title: "床底旧鞋盒清单（纸条原件）",
          clearance: 1,
          body: "盒内无金条与存折，仅有：按年份码齐的退回汇款单若干、一双尺码不符的未拆封新布鞋，以及字迹发抖的便利贴——「别跟孩子提住院的事，显得麻烦，账我都自己记着了。」"
        },
        {
          id: "H-G01-B",
          title: "电表盒夹层旧欠条",
          clearance: 2,
          body: "折在电表盒背面的陈旧欠条与水电滞纳单，签收栏不知何时被人用黑水笔轻轻划了一道结清勾。"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-06",
      tier: "G",
      kind: "standalone",
      order: 20,
      title: "一屋子绝版货与编外博士",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：文化品评估与旧物回购专员（协同外聘「林博士」）。",
      chapters: "独立短本 · ~2 小时",
      cast: ["SY04-01", "SY04-02", "SY04-03", "EXT-01"],
      goal: "赶在委托人家属清屋前，打包转移并估价一整屋不便见光的绝版藏品与老光盘。",
      resistance: "真绝版与同人废料混杂；动漫街核对出处时菜刀封印解除甩下三人单摸；老林顶着高冷专家脸输出冷梗并拒收复杂规则红包。",
      infoGain: "自然引出编外老林（EXT-01）与菜刀的考据切磋；青椒随口报出老版 PS2 Galgame 出处险些掉马。",
      softHook: "纸箱最底层混着一张反光极亮的未编号旧光盘，可留作 D 级拓展入口。",
      handouts: [
        {
          id: "H-G06-A",
          title: "委托箱夹页：老林批注便签",
          clearance: 1,
          body: "「06 年初回限定那盒别让家属当垃圾扔了，品相还行。另，结算别发那种只能别人扫我二维码的红包，谢谢。」"
        },
        {
          id: "H-G06-B",
          title: "未编号旧光盘反面划痕",
          clearance: 2,
          body: "盘面无标签，反光刺眼。若转交 B2 机房周工读取，会发现里面只有一段空白桌面录屏。"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-14",
      tier: "G",
      kind: "expanded",
      order: 30,
      title: "十一份打火机与失踪的报销章",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：公司内部季度合规内审与资产抽检。",
      chapters: "喜剧短本 · ~1.5 小时（拓展新案）",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "DEPT-00", "DEPT-FIN"],
      goal: "月底报销截止前，找回青椒顺手塞丢的「SY-04 科内小额报销章」，并说服 FIN-00 宋财务批下外勤杂费。",
      resistance: "宋财务只认发票不认鬼话，甩出红字驳回清单；全员互相踢皮球，菜刀现场写《消耗品必要性论证》，航哥抱 1.5L 凉白水游说前台，狼默默摊开真停车票。",
      infoGain: "彻底盘活兄弟部门 FIN-00 生态；揭示安序「宁可批巨额静默外包费，也不批 11 个打火机」的荒诞预算逻辑。",
      softHook: "找回印章时，盒底压着一张半年前某笔大额「封口津贴」存根，经办栏涂黑。",
      handouts: [
        {
          id: "H-G14-A",
          title: "FIN-00 退回通知单（背面附注）",
          clearance: 1,
          body: "驳回项目：① 心理安抚费；② 批量一次性打火机（11 个）。批注：“无法界定是否属消耗品；若人有九条命，三条已耗在考试、面试和看退单。”"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-22",
      tier: "G",
      kind: "standalone",
      order: 40,
      title: "临时攒不起来的草台饭局",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：部门季度团建聚餐（无外界介入）。",
      chapters: "回血插曲 · ~1.5 小时",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "EXT-01", "EXT-02", "DEPT-00"],
      goal: "在重磅异常案后，由航哥攒局并拉上澳洲远程鱼哥，在清吧 / KTV 带全组回血缓冲。",
      resistance: "临近节点人凑不齐；俞sir 在桥洞收摊前发语音突袭线上例会，慢半拍的鱼哥因延迟笑声精准背锅，菜刀低气压护短；狼喝两口即倒。",
      infoGain: "引出 EXT-02 鱼哥与清吧/KTV 全员兼容安全屋机制。",
      softHook: "青椒微醺盯着酒杯发愣，感叹「最近纯纯奥德赛时期，留不住东西也留不住人」。",
      handouts: [
        {
          id: "H-G22-A",
          title: "俞sir 突袭语音（鱼哥背锅证物）",
          clearance: 1,
          body: "「大家都挺积极啊，就澳洲挂靠那位——刚才群里笑声还没收住呢，怎么，延迟三秒笑得特别响？」"
        }
      ],
      redactDetails: false
    },
    {
      id: "D-01",
      tier: "D",
      kind: "core",
      order: 110,
      title: "已清理的空水泥地",
      tierShown: "G-03",
      tierActual: "D",
      mislabeled: true,
      stampLv1: "准予结案",
      stamp: "待核实",
      clearance: 2,
      coverPlan: "马甲：品牌合规与社区旧档舆情协调员（对接物业与网格员）。",
      chapters: "核心模组 · ~3–4 小时",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "DEPT-IT", "CIV-01"],
      goal: "清空某旧楼下午封锁清理后仍在各群传播的无人空镜照片，守住「社会静默率」。",
      resistance: "场地天亮前已洗净、通知压下，围观者冷漠地说「以前也有」；删掉桌面备份 4 分钟后自行重生，封锁带像素每日外渗一寸（触发手册第 39 条）。",
      infoGain: "狼与 B2 周工抓出 EXIF 时间戳比官方通报晚四小时；俞sir 摇了三枚铜钱后首盖暗黄方章「待核实」，白板天数归零。",
      softHook: "重现的空镜最边缘，多出了半个模糊的黄色工装袖口。",
      handouts: [
        {
          id: "H-D01-A",
          title: "匿名群聊残档（一手流言样本）",
          clearance: 2,
          body: "【流言记录】某旧楼拉起警戒线后群聊截选——\n甲：楼封了，好像是考场违规被抓\n甲：警车和救护车都来了\n甲：现在现场已经被清理干净了\n乙（狼）：我目前还没考虑作弊\n甲：只能说有点难绷\n甲：以前也有，各个群里都在传，但照片里没有人的，只有警戒线、警车和空水泥地"
        },
        {
          id: "H-D01-B",
          title: "重现截图 EXIF 差异记录（手册第 39 条）",
          clearance: 2,
          body: "清空备份 4 分钟后文件夹自行重生。对比两版照片：拍摄时间戳晚于官方通报整整四小时，黄色封锁带向右外渗一寸。"
        }
      ],
      redactDetails: true
    },
    {
      id: "D-05",
      tier: "D",
      kind: "expanded",
      order: 120,
      title: "死人还在群里点外卖",
      tierShown: "D",
      tierActual: "D",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "待核实",
      clearance: 2,
      coverPlan: "马甲：安序企业 IT 灾备与旧账号注销专员（对接家属与王主管）。",
      chapters: "独立灰黑档 · ~2.5 小时（拓展新案）",
      cast: ["SY04-01", "SY04-03", "SY04-04", "DEPT-IT", "CIV-01"],
      goal: "查清一位已销户住户的微信/外卖账号为何连续半个月在凌晨拼单、并在物业群回消息催门禁。",
      resistance: "骑手坚称门缝有人接餐；账号回复全是精准的「曾毅式复读」——只抓对方最后两个字回复；若强行注销，群里会多出一个头像灰白的新账号。",
      infoGain: "揭示 D 级数字遗骸会模仿生前未消解的日常执念（如没人陪吃夜宵、怕被群聊遗忘）；IT-02 周工提供缓存镜像抓包工具。",
      softHook: "最终结案前，那条账号自己退群了，只留下一张备注为「无糖去冰」的未付账单。",
      handouts: [
        {
          id: "H-D05-A",
          title: "凌晨外卖备注与物业群截图",
          clearance: 2,
          body: "02:14 备注：「放门口就行，别敲门，别吵醒对面。」\n物业王主管：哥们你房子上个月都交钥匙了啊？\n[已销户账号]：交钥匙了啊。"
        }
      ],
      redactDetails: true
    },
    {
      id: "D-09",
      tier: "D",
      kind: "core",
      order: 190,
      title: "三声盲音与未签署残页",
      tierShown: "D",
      tierActual: "D（涉 R 残留）",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "未核销",
      clearance: 3,
      coverPlan: "马甲：老旧办公设备报废与残档清理。",
      chapters: "高危收束 · ~3 小时",
      cast: ["SY04-01", "SY04-02", "SY04-03", "DEPT-IT", "CIV-02"],
      goal: "处置一台准备报废的旧值班机及其深夜自启的无主排班日志与三声座机铃响。",
      resistance: "菜刀撞见自己当年被封口令覆盖的残缺签字格式；第四声座机铃响未落时，需全员克制接听本能（触发手册第 14 条）；许律师侧面催问当年的移交回执。",
      infoGain: "彻底掀开「借名夜班案」冰山一角，并首次坐实 4F 靠门第五张空工位上那只旧帆布包的来历。",
      softHook: "凌晨消防门外没有烟味；屏幕关机前弹出标题：《借名夜班案 · 待核销》。",
      handouts: [
        {
          id: "H-D09-A",
          title: "旧值班机残留日志（半页涂黑签字）",
          clearance: 3,
          body: "抬头被粗黑横线划除，落款仅露半个笔锋熟悉的姓氏与红批：「第四声之后接起来的，通常不再计入正常通话时长。」"
        }
      ],
      redactDetails: true
    },
    {
      id: "R-01",
      tier: "R",
      kind: "expanded",
      order: 210,
      title: "十八层没有电梯的客诉信",
      tierShown: "G-18",
      tierActual: "R",
      mislabeled: true,
      stampLv1: "准予结案",
      stamp: "未核销",
      clearance: 3,
      coverPlan: "马甲：老楼电梯改造前「业主意见回访组」（对接 CIV-01 / 居委）。",
      chapters: "黑档规则怪谈 · ~3–4 小时（拓展新案）",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "CIV-01"],
      goal: "排查一栋只有六层却不断收到「十八层居民」投诉没电梯的老筒子楼，在零点前核销越界执念。",
      resistance: "走进楼梯间后每上两层楼牌号自动翻倍，严禁抱怨累、严禁数台阶、严禁拒绝签名「已收到意见表」——菜刀死轴拆条高光局（把楼道变成必须讲法理的甲方合同）！",
      infoGain: "正面演绎「R 级靠性格缺口与漏洞反拆规则，非打怪异能战」；若航哥触发憋笑破功或青椒把投诉信弄丢，会衍生爆笑变体结局。",
      softHook: "最顶层贴着一张发黄的匿名回信：「谢了，其实我不是要电梯，是怕没人肯上来收这张表。」",
      handouts: [
        {
          id: "H-R01-A",
          title: "楼道公告栏《回访须知》（渗墨版）",
          clearance: 3,
          body: "一、若门牌号超过 6，请勿抬头看声控灯。\n二、接到客诉表时严禁说「这破地方没救了」。\n三、离开前必须至少找出一处格式错误，否则将计入永久待回访名单。"
        }
      ],
      redactDetails: true
    },
    {
      id: "R-04",
      tier: "R",
      kind: "expanded",
      order: 240,
      title: "加十元忘记前世",
      tierShown: "R",
      tierActual: "R",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "未核销",
      clearance: 3,
      coverPlan: "马甲：城南旧货回收与个人隐私清档服务（对接 CIV-02）。",
      chapters: "黑档独立本 · ~3 小时（拓展新案）",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "EXT-01", "CIV-02"],
      goal: "查封一家号称「加十元可代为注销一段不体面记忆或前任聊天记录」的地下清档店，取回误寄进店里的部门旧封条。",
      resistance: "进店者必须当场抵扣一样真实记忆或口头答应一条「不烧心条款」（触发手册第 43 条）；任何把玩笑话当真签下的契约都会即刻生效。本本可完全脱离空工位主线独立运行，也适合用来引入前任或共友角色。",
      infoGain: "直击双母题——「如果能体面忘掉狼狈的那段，你到底换不换？」",
      softHook: "收据背面印着一行小字：*无糖去冰，反正喝完你也不记得甜不甜。*",
      handouts: [
        {
          id: "H-R04-A",
          title: "清档店柜台价目表",
          clearance: 3,
          body: "基础清档（仅删本地缓存）：50 元。\n标准清档（连同联系人备注一并核销）：200 元。\n加十元套餐（顺带忘记为何想删）：面议，签完不退。"
        }
      ],
      redactDetails: true
    }
  ],

  foreshadowing: [
    { id: "F-01", kind: "hard", label: "4F 第五张空工位旧日期单与反光记录（陈延失联暗线）", plantedIn: "G-01", payOffPhase: "D-09", minClearance: 2 },
    { id: "F-02", kind: "hard", label: "白板「未发生越界接触天数」自行归零", plantedIn: "G-01", payOffPhase: "D-01", minClearance: 2 },
    { id: "F-03", kind: "hard", label: "菜刀锁起半页涂黑签字的旧单据", plantedIn: "D-09", payOffPhase: "待扩写 R-xx", minClearance: 3 },
    { id: "F-04", kind: "hard", label: "《员工手册》第 14 / 27 / 39 / 43 条逐一应验", plantedIn: "G-01", payOffPhase: "D-01 / D-09 / R-04", minClearance: 3 },
    { id: "F-05", kind: "soft", label: "电表盒背面已划结清勾的旧欠条", plantedIn: "G-01", payOffPhase: "可选 G-xx", minClearance: 2 },
    { id: "F-06", kind: "soft", label: "安序对静默费大方却死卡打火机报销", plantedIn: "G-14", payOffPhase: "可选 DEPT 支线", minClearance: 1 },
    { id: "F-07", kind: "soft", label: "失踪的印章盒底压着半年前涂黑津贴存根", plantedIn: "G-14", payOffPhase: "D-09 / R-04", minClearance: 3 }
  ]
};
