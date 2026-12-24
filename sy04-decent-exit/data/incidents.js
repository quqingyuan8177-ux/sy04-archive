/*
 * data/timeline.js
 * 扁平编号驱动的事件 / 模组台账（取消 V1/V2/V3 分卷）。
 * 新增事件只需选一个空闲编号（G-xx / D-xx / R-xx）追加进 cases 数组即可。
 */
window.TIMELINE = {
  idSpec: [
    { prefix: "G-01 ~ G-99", label: "纯现实（灰档）", desc: "家庭谎言、奇葩遗产、财务扯皮、旧友聚会等零超自然短本。已用：G-01 / G-02 / G-03 / G-06 / G-08 / G-14 / G-19 / G-22。" },
    { prefix: "D-01 ~ D-99", label: "数字遗骸（灰黑档）", desc: "异常缓存、删不掉的照片与模仿死者的旧账号。已用：D-01 / D-03 / D-05 / D-09。" },
    { prefix: "R-01 ~ R-99", label: "规则怪谈（黑档）", desc: "扭曲社交契约与死规则，必须借助马甲与角色缺陷破局。已用：R-01 / R-04 / R-07。" }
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
      softHook: "电表盒背面夹着一张已划结清勾的旧欠条，可随时接往新 G 级支线；回到 4F 办公室时，鱼哥留守桌（SY04-00）最里侧旧帆布包底下压着的日期单，莫名停在鱼哥赴澳之前半年。",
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
      id: "G-02",
      tier: "G",
      kind: "expanded",
      order: 12,
      title: "秋日聚叶火攻误报案",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "涉事时期：俞sir 少年求学期间（早年私档补录，非 AXCS 正式工单；纯档案归档，暂不接跑团模组）。",
      chapters: "领导陈年黑历史短档（Lv.1 江湖自吹版 / Lv.2 档案真相版）",
      cast: ["DEPT-00", "SY04-04"],
      goal: "归档俞sir 每次拒收航航为徒时顺嘴吹嘘的「年少借丙丁火势起阵化煞、摇来天兵」壮举，并留存其对明火报销与社会静默率极度神经质的心理源头。",
      resistance: "据大仙本人宣称，当日系「在城郊空地聚起枯叶起阵开坛」，不料风燥气盛火光冲天，直接惊动值守人员摇来「天兵」（警车与消防联动）。",
      infoGain: "与张哥（CASE-01）恶性违法引天兵形成鲜明对照：俞sir 纯属年少脑回路跑偏的离谱乌龙，事后被迫写满三千字检讨，自此患上「见打火机报销就犯冲」的后遗症。",
      softHook: "每次狼试图找滨江 SY-03 衡度内审报销那 11 个一次性打火机时，俞sir 总会用本案当作反面教材——「看见红蓝闪灯跟卦象犯冲」。",
      handouts: [
        {
          id: "H-G02-A",
          title: "桥洞口传版：大仙少年「丙丁开坛」自述",
          clearance: 1,
          body: "「当年我还是初中生，见秋风肃杀便在墙角聚了一堆枯叶，本想借丙丁火势演一演起阵化煞的童子功。谁料天干物燥火舌蹿起老高，把巡逻的凡人吓个半死，硬是叫来了天兵——所以航航啊，这行真是童子功，你没机会了。」"
        },
        {
          id: "H-G02-B",
          title: "内部核实备忘（剥离玄学滤镜版）",
          clearance: 2,
          body: "真实经过：初中学校后角闲极无聊，堆了座一人高的枯树叶自己点火烧着玩，火光冲天被路过的老师误以为发生重大火灾，吓得当场报警引动「天兵」（警消双联动）。事后写了三千字检讨，顺带留下见到明火与红蓝闪灯就下意识强调「社会静默率」的终身习惯。"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-03",
      tier: "G",
      kind: "expanded",
      order: 15,
      title: "半场失踪秽物联合排查",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：AXCS 跨部门联合体能/外勤演练（地点：市体育馆外草坪演练场）。",
      chapters: "黑历史短档（仅档案归档 · 暂不接跑团模组）",
      cast: ["DEPT-00", "SY04-04"],
      goal: "原本半小时走完过场即可原地解散的日常体能/外勤演练，被俞sir 强行改为地毯式搜寻一坨失踪狗屎。",
      resistance: "俞sir 在草皮边缘扫见疑似狗屎后坚称「方位极凶，不找出来影响本月社会静默率」，面不改色牵制带队安保教练陪其低头排查了整整半场，其余人原地懵逼。",
      infoGain: "进一步立住俞sir「高智商但脑回路偏执、能一本正经拉正常人陪他发疯」的核心特质；事后那位教练每次在 4F 门口碰见俞sir 都要下意识低头看鞋底。",
      softHook: "可随时在体育馆外场（LM-STADIUM）或联训桥段作为搞笑彩蛋触发，顺便给倒霉的普通安保教官预留 CIV 槽位。",
      handouts: [
        {
          id: "H-G03-A",
          title: "演练场地异常巡检备忘（安保教练手记）",
          clearance: 1,
          body: "「原定流程：热身 10 分钟 + 疏散跑位 20 分钟。实际执行：陪安序四部那个俞科长在南半场草坪找了整整 45 分钟狗屎。临走他还叮嘱我，今天东南角湿气重，别踩空。」"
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
      resistance: "真绝版与同人废料混杂；动漫街核对出处时菜刀封印解除甩下三人单摸；林夜（老林）顶着高冷专家脸输出冷梗并拒收复杂规则红包。",
      infoGain: "自然引出编外林夜（老林 / EXT-01）与菜刀的考据切磋；青椒随口报出老版 PS2 Galgame 出处险些掉马。",
      softHook: "纸箱最底层混着一张反光极亮的未编号旧光盘，可留作 D 级拓展入口。",
      handouts: [
        {
          id: "H-G06-A",
          title: "委托箱夹页：林夜（老林）批注便签",
          clearance: 1,
          body: "「06 年初回限定那盒别让家属当垃圾扔了，品相还行。另，结算别发那种只能别人扫我二维码的红包，谢谢。」"
        },
        {
          id: "H-G06-B",
          title: "未编号旧光盘反面划痕",
          clearance: 2,
          body: "盘面无标签，反光刺眼。若转交高新 SY-02 灰镜机房读取，会发现里面只有一段空白桌面录屏。"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-08",
      tier: "G",
      kind: "expanded",
      order: 25,
      title: "4F 备用机联赛与互抽耐受大赛",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "准予结案",
      stamp: "准予结案",
      clearance: 1,
      coverPlan: "马甲：临港一部（SY-01）与静港四部（SY-04）跨区「设备联调与团队解压」。",
      chapters: "跨部日常短档（仅档案归档 · 暂不接跑团模组）",
      cast: ["SY01-01", "DEPT-00", "SY04-04", "SY04-01"],
      goal: "记录临港一部「荣誉四组人」马哥（SY01-01）常驻 4F 串门期间，与俞sir 在备用旧电脑上举办《死神vs火影》双人联赛及「第一届体面互抽耐受大赛」的闹剧实况。",
      resistance: "俞sir 一边起卦预测连招一边连吃满屏大招；随后两人嫌坐着不过瘾，改在 4F 缓步台攒起互相扇巴掌憋笑赛——围观的航哥当场触发《员工手册》第 27 条破功危机。",
      infoGain: "正式打通临港一部（SY-01）与静港四部（SY-04）的日常串门通道，确立马哥「阵营松散 · 社交中立缓冲带」的生态定位。",
      softHook: "可作为后续临港一部更多朋友登场或跨区借车/传话的自然入口（参见暗线 F-09）。",
      handouts: [
        {
          id: "H-G08-A",
          title: "4F 备用机桌面便利贴（赛事战绩）",
          clearance: 1,
          body: "《死神vs火影》非正式双人赛：俞sir（号称起卦预判）vs 马哥（荣誉四组人）。比分被人用黑笔涂改了三次，旁边小字备注：「互抽耐受赛暂停，航航在旁边笑太大声，差点把楼上租户招下来。」"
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
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "DEPT-00", "DEPT-SY03"],
      goal: "月底报销截止前，找回青椒顺手塞丢的「SY-04 科内小额报销章」，并说服滨江 SY-03 衡度内审批下外勤杂费。",
      resistance: "SY-03 衡度内审只认发票不认鬼话，甩出红字驳回清单；全员互相踢皮球，菜刀现场写《消耗品必要性论证》，航哥抱 1.5L 凉白水游说前台，狼默默摊开真停车票。",
      infoGain: "彻底盘活滨江 SY-03 衡度内审生态；揭示沉余体系「宁可批巨额静默外包费，也不批 11 个打火机」的荒诞预算逻辑。",
      softHook: "找回印章时，盒底压着一张半年前某笔大额「封口津贴」存根，经办栏涂黑。",
      handouts: [
        {
          id: "H-G14-A",
          title: "SY-03 衡度内审退回通知单（背面附注）",
          clearance: 1,
          body: "驳回项目：① 心理安抚费；② 批量一次性打火机（11 个）。批注：“无法界定是否属消耗品；若人有九条命，三条已耗在考试、面试和看退单。”"
        }
      ],
      redactDetails: false
    },
    {
      id: "G-19",
      tier: "G",
      kind: "expanded",
      order: 35,
      title: "便利蜂夜间零元购黑名单",
      tierShown: "G",
      tierActual: "G",
      mislabeled: false,
      stampLv1: "待核实",
      stamp: "待核实",
      clearance: 1,
      coverPlan: "涉案主体：前 SY-01 外包张哥（CASE-01 · 已除名）。无公司授权，属个人违法违规引发的治安隐患。",
      chapters: "反面传奇短档（仅档案归档 · 涉现实警力预警）",
      cast: ["CASE-01", "DEPT-SY01", "SY01-01"],
      goal: "归档前 SY-01（临港一部）外包人员张哥下班频繁在周边「便利蜂」24h 便利店顺手牵羊，最终惊动片区真实警力（「天兵」）并登上商圈黑名单的始末。",
      resistance: "起初周边还以为只是怪盗式恶作剧，直至累计损失触及报警门槛、店长联名调监控移交「天兵」，迫使 SY-01（临港一部）高层连夜紧急切割止损。",
      infoGain: "正式划定「四司绝对红线」（与俞sir 初中乌龙烧枯叶 G-02 形成鲜明反差）：搞怪和嘴硬可以，但踩穿现实治安底线把「天兵」引到门口属于直接除名项。",
      softHook: "便利蜂门店（LM-BLF）保留为全城风险预警地标，后续可作为高危游民 CASE-01 再度露面的线索点。",
      handouts: [
        {
          id: "H-G19-A",
          title: "周边「便利蜂」店长联防提示（脱敏转抄）",
          clearance: 1,
          body: "「各夜班店员留意：曾着旧工装常于下班时段进店之某男子，多次发生未结账带离商品行为，已报片区派出所（天兵）备案。如其再次现身，请勿正面争执，直接保留监控截图。」"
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
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04", "DEPT-SY02", "CIV-01"],
      goal: "清空某旧楼下午封锁清理后仍在各群传播的无人空镜照片，守住「社会静默率」。",
      resistance: "场地天亮前已洗净、通知压下，围观者冷漠地说「以前也有」；删掉桌面备份 4 分钟后自行重生，封锁带像素每日外渗一寸（触发手册第 39 条）。",
      infoGain: "狼与高新 SY-02 灰镜运维抓出 EXIF 时间戳比官方通报晚四小时；俞sir 摇了三枚铜钱后首盖暗黄方章「待核实」，白板天数归零。",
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
      id: "D-03",
      tier: "D",
      kind: "expanded",
      order: 115,
      title: "越界窥探终端与错位储物柜案",
      tierShown: "D",
      tierActual: "D（涉现实治安刑事）",
      mislabeled: false,
      stampLv1: "待核实",
      stamp: "未核销",
      clearance: 2,
      coverPlan: "涉案主体：前 SY-01 外包张哥（CASE-01 · 事发当夜即被除名切割）。敏感涉违法隐私物证已全部依法封存涂黑。",
      chapters: "高危丑闻卷宗（敏感内容严格涂黑 · 决定除名切割案）",
      cast: ["CASE-01", "DEPT-SY01", "DEPT-00"],
      goal: "复盘并封存一起因临时混坐工位引发的严重侵犯隐私终端失窃及错位栽赃事件——直接导致真实警力（「天兵」）进场核查，并击穿当期社会静默率。",
      resistance: "涉事者借分座混坐之机，擅自翻看一名女同事留在桌内的私人手机并截留极高隐私级别内容 ██████ [涉违法隐私影像 · 已依法封存涂黑]；下课/下班后更将手机随手塞入一名完全无关人员的储物柜企图嫁祸丢锅。失主报警后「天兵」直接介入清查。",
      infoGain: "成为 SY-01（临港一部）与四司全面切割除名张哥的决定性案例；确立「严禁美化越界犯罪、绝不替触碰红线者擦屁股」的内部铁律。",
      softHook: "张哥除名后仍流窜于临港灰区 EXT-ZONE A（参见暗线 F-10）；日后若有任何“无关储物柜里凭空冒出失窃终端或异常物证”的桥段，均系极佳的嫌疑引信。",
      handouts: [
        {
          id: "H-D03-A",
          title: "SY-01（磐固三号库）紧急除名与切割通告（摘要）",
          clearance: 2,
          body: "「鉴于原临时外包人员（代称：张哥 / CASE-01）在 ██████ 期间擅自翻窥他人私人终端、截留涉违法隐私内容 ██████ [已依法封存涂黑]，并恶意将失物错置他人储物柜企图转移视线，致使『天兵』进场、片区静默率跌破底线。即日起予以永久除名，一切法律责任由其个人承担，四司永不录用。」"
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
      cast: ["SY04-01", "SY04-03", "SY04-04", "DEPT-SY02", "CIV-01"],
      goal: "查清一位已销户住户的微信/外卖账号为何连续半个月在凌晨拼单、并在物业群回消息催门禁。",
      resistance: "骑手坚称门缝有人接餐；账号回复全是精准的「曾毅式复读」——只抓对方最后两个字回复；若强行注销，群里会多出一个头像灰白的新账号。",
      infoGain: "揭示 D 级数字遗骸会模仿生前未消解的日常执念（如没人陪吃夜宵、怕被群聊遗忘）；高新 SY-02 灰镜运维提供缓存镜像抓包工具。",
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
      cast: ["SY04-01", "SY04-02", "SY04-03", "DEPT-SY02", "CIV-02"],
      goal: "处置一台准备报废的旧值班机及其深夜自启的无主排班日志与三声座机铃响。",
      resistance: "菜刀撞见自己当年被封口令覆盖的残缺签字格式；第四声座机铃响未落时，需全员克制接听本能（触发手册第 14 条）；许律师侧面催问当年的移交回执。",
      infoGain: "彻底掀开「借名夜班案」冰山一角，并首次坐实 4F 鱼哥留守桌（SY04-00）最里侧那只旧帆布包的来历——跨时差连麦时鱼哥一句「那包不是我的啊」直接掀翻日常掩护。",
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
      resistance: "进店者必须当场抵扣一样真实记忆或口头答应一条「不烧心条款」（触发手册第 43 条）；任何把玩笑话当真签下的契约都会即刻生效。本本可完全脱离第五张桌前任残档主线独立运行，也适合用来引入前任或共友角色。",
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
    },
    {
      id: "R-07",
      tier: "R",
      kind: "expanded",
      order: 270,
      title: "五分钟体面清算",
      tierShown: "G-09",
      tierActual: "R",
      mislabeled: true,
      stampLv1: "准予结案",
      stamp: "未核销",
      clearance: 3,
      coverPlan: "马甲：AXCS「临港尾货清仓与样衣盘点组」（事发地位于 EXT-ZONE A 临港旧货黑市外缘废弃样衣直播间；仅档案立项，暂不接跑团模组）。",
      chapters: "黑档归档条目（暂未开发模组 · 预留中立裁判 / 倒爷槽位）",
      cast: ["SY04-01", "SY04-02", "SY04-03", "SY04-04"],
      goal: "核查一间即将清退的废弃尾货样衣直播间，收回混入堆衣区的异常留存物，并在 5 分钟倒计时清算规则结束前完整脱身。",
      resistance: "进场者一句「搬回去多费钱，直接往身上套算了」极易触发手册第 43 条口头契约，导致卷帘门落死、灯箱跳转 05:00 倒计时。规则判定「结束时身上衣物配饰件数最少者为不够体面」，必须留下一样原本属于自己的随身物或执念外壳；而每多套一件前主播/旧主留下的样衣，就会同步扛上该衣物附带的短暂羞耻感或焦虑执念（如剪不掉吊牌的讨好感、退货七次的账单焦灼）。",
      infoGain: "沉余源头典型案例：由「死要面子不想显得寒酸」与「低价囤积、搬家清仓时哪件都舍不得扔」两股日常执念发酵而成，精准反讽世界观核心词「体面」。",
      softHook: "规则现场可自然接入一名不站任何公司立场的「中立第三方尾货倒爷 / 退役主播」（待补设）：只认清场规矩与破损赔偿，不归沉余处理处管辖。",
      handouts: [
        {
          id: "H-R07-A",
          title: "废弃直播间灯箱提示牌（05:00 倒计时规则）",
          clearance: 3,
          body: "【清场大促 · 体面保卫战】\n一、倒计时 05:00 内，凡可穿戴于身之衣物、帽饰、鞋套、发卡均计为有效件数。\n二、钟停结算，件数最少者判定为「不够体面」，须当场抵押一件本人原生随身物（或一项体面外壳）方可离场。\n三、严禁撕毁吊牌；每损坏一件，顺带接管原主一笔未核销退货记录。"
        },
        {
          id: "H-R07-B",
          title: "样品风衣内侧未剪吊牌（背面手写字）",
          clearance: 3,
          body: "「退货第 7 次｜备注：穿着显得寒酸，还是不想出门。——如果真能把别人的壳全套在身上撑住场面，里头那个本来是谁，其实也没人在乎了吧？」"
        }
      ],
      redactDetails: true
    }
  ],

  foreshadowing: [
    { id: "F-01", kind: "hard", label: "4F 鱼哥留守桌暗层：早于赴澳半年的旧日期单与帆布包（前任陈延残档）", plantedIn: "G-01", payOffPhase: "D-09", minClearance: 2 },
    { id: "F-02", kind: "hard", label: "白板「未发生越界接触天数」自行归零", plantedIn: "G-01", payOffPhase: "D-01", minClearance: 2 },
    { id: "F-03", kind: "hard", label: "菜刀锁起半页涂黑签字的旧单据", plantedIn: "D-09", payOffPhase: "待扩写 R-xx", minClearance: 3 },
    { id: "F-04", kind: "hard", label: "《员工手册》第 14 / 27 / 39 / 43 条逐一应验", plantedIn: "G-01", payOffPhase: "D-01 / D-09 / R-04", minClearance: 3 },
    { id: "F-05", kind: "soft", label: "电表盒背面已划结清勾的旧欠条", plantedIn: "G-01", payOffPhase: "可选 G-xx", minClearance: 2 },
    { id: "F-06", kind: "soft", label: "安序对静默费大方却死卡打火机报销", plantedIn: "G-14", payOffPhase: "可选 DEPT 支线", minClearance: 1 },
    { id: "F-07", kind: "soft", label: "失踪的印章盒底压着半年前涂黑津贴存根", plantedIn: "G-14", payOffPhase: "D-09 / R-04", minClearance: 3 },
    { id: "F-08", kind: "soft", label: "临港尾货直播间背后的中立倒爷渠道（待补外部人物）", plantedIn: "R-07", payOffPhase: "EXT-ZONE A 支线", minClearance: 2 },
    { id: "F-09", kind: "soft", label: "马哥（荣誉四组人）牵出的临港一部（SY-01）人脉与跨部缓冲口", plantedIn: "G-08", payOffPhase: "SY-01 支线", minClearance: 1 },
    { id: "F-10", kind: "soft", label: "已除名的张哥（CASE-01）仍流窜临港灰区，随时可能引来「天兵」", plantedIn: "D-03", payOffPhase: "EXT-ZONE A 支线", minClearance: 2 }
  ]
};
