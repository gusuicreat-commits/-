function profile(data) {
  return {
    aliases: [],
    tags: [],
    relations: [],
    steps: [],
    turning_points: [],
    refs: [],
    summary: "",
    verdict: "",
    lead: "",
    ...data
  };
}

function turning(title, text) {
  return { title, text };
}

const DOSSIER_SECTION_TITLES = [
  "他/她先以什么身份进入故事",
  "和路明非的关系是怎么建立的",
  "关键转折点有哪些",
  "人物最深的矛盾、欲望或悲剧核",
  "他/她最后怎样改写了路明非",
  "关键章节 / 名场面"
];

const DOSSIER_LONG_SECTION_TITLES = [
  "初次进入故事时，这个人是什么样子",
  "和路明非的关系，是怎么一点点长出来的",
  "这个人真正想要什么，又在害怕什么",
  "这个人在那条线里，究竟把什么越压越重",
  "他/她和路明非之间，最深的一次靠近或伤害",
  "到最后，他/她究竟在路明非身上留下了什么"
];

const DOSSIER_SNAPSHOT_TITLES = {
  impression: "一句话印象",
  fateKeywords: "命运关键词",
  roleInLumingfei: "他/她在路明非生命里扮演的角色",
  relations: "牵连人物"
};

const DOSSIER_EVENTS_TITLE = "关键转折点";
const DOSSIER_REFS_TITLE = "关键章节 / 名场面";

const CORE_IDS = new Set(["erii", "nono", "mingze", "zihang"]);
const JAPAN_IDS = new Set([
  "erii",
  "chisei",
  "crow",
  "yasha",
  "sakura",
  "genchime",
  "koeru",
  "asoumakoto",
  "herzog"
]);
const PARENT_IDS = new Set(["lulincheng", "giovanna"]);
const OLD_SCAR_IDS = new Set(["chenwenwen", "suxiaoqian", "uncleAunt", "zhaomenghua"]);

function uniqueList(items) {
  return [...new Set((items ?? []).filter(Boolean))];
}

function normalizeParagraphs(parts) {
  const seen = new Set();
  return parts
    .flat()
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((item) => {
      if (!item) return false;
      if (seen.has(item)) return false;
      seen.add(item);
      return true;
    });
}

function buildRoleInLumingfei(person) {
  if (person.id === "lulincheng") {
    return "像一个总站在更大棋盘前面的父亲，让路明非很早就学会了先把自己往后放。";
  }

  if (person.id === "giovanna") {
    return "像隔着很远仍在给他留灯的母亲，让他知道自己并不是没人爱。";
  }

  if (person.id === "herzog") {
    return "像东京线里那只最耐心也最脏的手，把许多原本还能叫温柔的东西一点点拖坏了。";
  }

  if (person.id === "odin") {
    return "更像一场总压在头顶的坏天气，每次出现都逼他重新认一遍代价。";
  }

  if (OLD_SCAR_IDS.has(person.id)) {
    return "像旧日子里留下的钉子，后来很多自卑、后退和难堪都能从这里找到影子。";
  }

  if (JAPAN_IDS.has(person.id)) {
    return "是东京线里最潮湿也最疼的那部分，让路明非知道热闹、霓虹和失去原来能挨得那么近。";
  }

  if (CORE_IDS.has(person.id)) {
    return "不是路过的人，而是会把他后面许多选择都拽偏的名字。";
  }

  if (person.tier === 2) {
    return "更像能一起扛事的人，让他在最乱的时候知道身边还有人站着。";
  }

  if (person.tier === 5) {
    return "不是普通意义上的对手，而是会让账永远算不清的那一种。";
  }

  return "是他命里绕不过去的一笔，未必天天在场，却会一直改写他的判断。";
}

function buildSnapshot(person) {
  if (person.snapshot) {
    return person.snapshot;
  }

  return {
    impression: person.verdict,
    fateKeywords: uniqueList(person.tags).slice(0, 4),
    roleInLumingfei: buildRoleInLumingfei(person)
  };
}

function buildConflictEcho(person) {
  if (person.id === "lulincheng") {
    return "路麟城最难写的地方，不是能不能简单归到“父爱”里，而是你很难说他不爱，可他又确实长期把更大的事摆在儿子前面。这样的父亲不会让人恨得痛快，只会让人一直悬着。";
  }

  if (person.id === "giovanna") {
    return "乔薇尼的难处正相反。爱一直是明确的，柔软也一直在，可位置却总是空着。于是那份爱越真，缺席就越醒目，像隔着海写来的信，字句都暖，人却总不在门口。";
  }

  if (person.id === "herzog") {
    return "赫尔佐格最可怕的地方，不在于他坏，而在于他坏得非常耐心。他懂得什么时候该戴上父亲的脸，什么时候该把人送上实验台，什么时候又该把自己藏回幕后。恶一旦被他做成工序，就会比单纯的疯狂更脏。";
  }

  if (person.id === "odin") {
    return "奥丁之所以难缠，不是因为它像一个能被骂回去的敌人，而是因为它总跟失去绑在一起。高架桥、暴雨、父辈、遗忘、迟到一步，最后都被它压成同一种阴影。";
  }

  if (OLD_SCAR_IDS.has(person.id)) {
    return `${person.name}这一类人物最伤人的地方，不在于多复杂，而在于太日常。就是那种吃饭、说话、被比较、被忽略、被拿来当笑料的小事。小事久了，人才会慢慢学会把自己放低。`;
  }

  if (JAPAN_IDS.has(person.id)) {
    return `${person.name}身上压着的，往往不止一个人的命。东京线里的人常常被家族、秩序、实验、旧债和血统捆在一起，越想活得像个人，越容易被那张网反手勒住。`;
  }

  if (CORE_IDS.has(person.id)) {
    return `${person.name}真正让人躲不开的地方，不只是喜欢或不喜欢，而是这个名字一旦落进命里，路明非后面很多判断都会被带偏。看似只是一个人，后面拽着的却往往是一整段命。`;
  }

  if (person.tier === 2) {
    return `${person.name}这种人最难得的，并不是会说多漂亮的话，而是在局面一塌下来时还能稳住。这类关系不靠抒情长出来，而是靠一次次并肩、回头和顶住长出来。`;
  }

  return `${person.name}最复杂的地方，不在于身份本身，而在于这个人总会逼着路明非看清某种自己本来想绕开的东西。越是难讲清的人，越容易在心里留得久。`;
}

function buildStoryPressureParagraph(person) {
  if (JAPAN_IDS.has(person.id)) {
    return "东京那条线最厉害的地方，是先把日子借给你，再在你快相信一切都能过下去的时候把灯掐灭。夜路、霓虹、家族规矩、执行局和实验残响一起压下来，于是很多看似只是人物关系的东西，最后都带上了潮水的腥气。";
  }

  if (PARENT_IDS.has(person.id)) {
    return "父母线的重量，并不靠在场时的戏剧冲突撑起来，恰恰相反，它靠的是长期不在场。路明非总得从书信、转述、旧档案和别人的评价里，一点点把父母拼回去。拼得越完整，心里越难受。";
  }

  if (OLD_SCAR_IDS.has(person.id)) {
    return "旧伤线最狠的地方，是它根本不需要宏大场面。一次饭局、一句比较、一次告白失败、一次被顺手支使，这些事单拎出来都不够写英雄史诗，可它们真会在人身上留下习惯，后来遇见再大的风浪，那层旧伤也会跟着响。";
  }

  if (person.tier === 2) {
    return "同盟线的人物往往站在任务、行动和危机处理里。平时也许不够煽情，可真正把局面撑起来的，常常就是这种不浪费动作、不浪费情绪的并肩。";
  }

  if (person.tier === 5) {
    return "宿敌线不只是对抗，更像追债。每次照面都不只是眼前赢不赢的问题，而是会把之前那些没救回来的人、没说完的话、没能绕开的代价一起拖上桌。";
  }

  return "这个人所在的那条线本来就不轻。等故事走深以后再回头看，会发现很多情绪不是后来才有的，而是从一开始就埋在这条线的底色里，只是前面还没到翻上来的时候。";
}

function buildRoleEchoParagraph(person) {
  return `在路明非那张情感地图里，${person.name}最后站住的位置，远不只是“${person.role}”。很多时候，一个人的分量不是靠身份撑起来的，而是靠他/她在某个时刻究竟把什么压到了路明非心上。`;
}

function buildClosestParagraph(person) {
  if (person.id === "lulincheng") {
    return "路麟城和路明非之间最深的伤，不在一场正面对吵里，而在长期没有正面发生过什么。一个儿子最难承受的，往往不是父亲公开说不爱你，而是你一直知道他也许爱你，却总轮不到你。";
  }

  if (person.id === "giovanna") {
    return "乔薇尼和路明非之间最深的靠近，也许恰恰发生在那些没能真正相聚的时刻。越是从后续线索里看清她的爱，越会觉得那种爱被拉得太远，像总是差一步才碰到。";
  }

  if (OLD_SCAR_IDS.has(person.id)) {
    return `${person.name}这类人物留下的最深一刀，从来不是惊天动地的场面，而是很多年以后你早就走远了，还会在某个瞬间忽然退回当年的位置。那种退回去的速度，往往比成长更快。`;
  }

  if (JAPAN_IDS.has(person.id)) {
    return `${person.name}和路明非之间最重的那一下，往往都带着东京线特有的味道：夜色、霓虹、短暂的热闹、随后就落下来的血和潮水。越像梦，梦碎的时候就越响。`;
  }

  if (CORE_IDS.has(person.id)) {
    return `${person.name}和路明非之间最重的那一下，通常都不是表白，而是某个他真的想把人带走、留住、或者换回来的瞬间。到了那一步，关系已经不是词语能轻轻带过的东西了。`;
  }

  if (person.tier === 2) {
    return `${person.name}这类关系最动人的地方，不在说过多少心里话，而在于局面塌下来时，对方还在。真正能留下来的并肩，往往比热闹时的许诺更有分量。`;
  }

  return `${person.name}和路明非之间最深的一次靠近或伤害，通常都不是表面那层关系本身，而是这个人逼着他看见了某种本来不想承认的东西。认清的那一刻，关系也就变重了。`;
}

function buildAftermathParagraph(person) {
  if (person.id === "lulincheng") {
    return "所以路明非后来很多时候会下意识先把自己放到后面。不是因为他生来就该如此，而是他太早见过一种父亲：会爱你，但也会毫不犹豫地先去做更大的事。";
  }

  if (person.id === "giovanna") {
    return "她留下来的，不只是温柔，而是一种很奇怪的底色：你知道自己值得被爱，可你也知道那份爱不一定来得及在生活里落地。暖和空会同时留在心里。";
  }

  if (person.id === "herzog") {
    return "把三张脸合在一起看，路明非最后记住的就不是某个代号，而是一种完整的恶：它会伪装，会哄骗，会动用秩序和亲情当工具，最后把你本来还想守住的东西一并弄脏。";
  }

  if (person.id === "odin") {
    return "奥丁最后留下的，不是一次战斗结果，而是一种长期压着人的感觉：只要它还在，很多账就还没算完，很多人就还不能真正放下。";
  }

  if (OLD_SCAR_IDS.has(person.id)) {
    return `${person.name}最后真正留下来的，不一定还是这个人本人，而是那个年纪里形成的习惯：先后退半步，先怀疑自己，先把想要的东西说轻一点。`;
  }

  if (JAPAN_IDS.has(person.id)) {
    return `${person.name}最后留下来的，不只是东京那几天的回声，而是那种“原来日子也会这样突然断掉”的感觉。那之后，路明非再去谈守护和失去，底色都不会再轻。`;
  }

  if (CORE_IDS.has(person.id)) {
    return `${person.name}留给路明非的，最后都不只是一个名字，而是一种会反复在关键时刻被拽出来的判断。等他再去救人、再去拼命、再去认账时，这个名字通常还压在心底。`;
  }

  if (person.tier === 2) {
    return `${person.name}最后留下来的，是一种关于并肩的具体感受：原来真到最乱的时候，有些人是会回头的。人一旦记住过这种事，就很难再彻底退回去。`;
  }

  return `${person.name}最后留下来的，不一定是能说出口的感情，更像一种长期存在的回声。平时也许安静，真到要命的时候却总会被重新听见。`;
}

function buildDossierSections(person) {
  if (person.dossierSections?.length) {
    return person.dossierSections;
  }

  const firstStep = person.steps?.[0]?.content ?? "";
  const secondStep = person.steps?.[1]?.content ?? "";

  return [
    {
      title: DOSSIER_LONG_SECTION_TITLES[0],
      paragraphs: normalizeParagraphs([person.lead, firstStep])
    },
    {
      title: DOSSIER_LONG_SECTION_TITLES[1],
      paragraphs: normalizeParagraphs([secondStep, person.summary])
    },
    {
      title: DOSSIER_LONG_SECTION_TITLES[2],
      paragraphs: normalizeParagraphs([person.core_conflict, buildConflictEcho(person)])
    },
    {
      title: DOSSIER_LONG_SECTION_TITLES[3],
      paragraphs: normalizeParagraphs([buildStoryPressureParagraph(person), buildRoleEchoParagraph(person)])
    },
    {
      title: DOSSIER_LONG_SECTION_TITLES[4],
      paragraphs: normalizeParagraphs([buildClosestParagraph(person), person.verdict])
    },
    {
      title: DOSSIER_LONG_SECTION_TITLES[5],
      paragraphs: normalizeParagraphs([person.why_it_matters, buildAftermathParagraph(person)])
    }
  ];
}

function buildSignatureScene(person) {
  const sceneMap = {
    erii: {
      kicker: "东京夜游",
      title: "她把那几天过得像真的日子",
      summary:
        "最能认识绘梨衣的，不是她作为上杉家主的名字，而是东京夜色里那几天像偷来的人间。抓娃娃、看街景、写小纸条、安安静静跟着走，越像普通少女，后面越疼。",
      beats: [
        { label: "起势", text: "她先不是兵器，也不是家族钥匙，而是一个会安静看你、会认真高兴的小姑娘。" },
        { label: "触发", text: "路明非第一次不是讲道理，也不是算输赢，只想把一个人从命里带出去。" },
        { label: "落点", text: "所以后面最伤的不是死亡本身，而是那句没能做到的“带你走”。" }
      ],
      quote: "“我们都是小怪兽。”",
      impact: "这场戏把绘梨衣从设定里拽回了人间，也把路明非的亏欠从热血台词改成了一辈子都绕不过去的账。"
    },
    nono: {
      kicker: "卡塞尔起点",
      title: "她回头看见了那个总站在边上的人",
      summary:
        "诺诺最精彩的片段，不一定是最轰烈的那一场，而是她第一次把路明非从灰里拽出来的那些瞬间。她不是温柔地靠近，而是直接把他拖进光底下。",
      beats: [
        { label: "起势", text: "所有人都默认路明非该站在画面边缘，只有她先把他看进了自己的视野。" },
        { label: "触发", text: "那种看见不是怜悯，而是很直接地把他往前拽，逼他别再把自己放得那么低。" },
        { label: "落点", text: "后来路明非许多勇气，其实都能往这一个回头追。最早的灯，就是在这里亮的。" }
      ],
      quote: "“门终于开了。”",
      impact: "想认识诺诺，就得看她怎么“看见”人。她在路明非生命里的重量，先不是爱情，而是被认真看见的起点。"
    },
    mingze: {
      kicker: "交易成立",
      title: "别人散场以后，他才来谈条件",
      summary:
        "路鸣泽最精彩的场面，总发生在别人已经说不出话的时候。局面烂透了，感情已经压到人喘不过气，他才慢慢走进来，把奇迹、代价和交易一起摆到桌上。",
      beats: [
        { label: "起势", text: "他每次都挑在路明非最没退路的时候出现，像是早就把人的软肋和犹豫全算好了。" },
        { label: "触发", text: "他不负责安慰，只负责把“你愿意拿什么换”说得非常清楚。" },
        { label: "落点", text: "于是所有温情到了他这里都会带上利息，弟弟、魔鬼和命运共犯就彻底缠在了一起。" }
      ],
      impact: "这场戏最能认识路鸣泽，因为它把他的核心一次性亮出来了：他从不只是帮忙，他是把代价写清的人。"
    },
    zihang: {
      kicker: "从仰望到回头",
      title: "最早像神，后来却成了不能丢下的人",
      summary:
        "楚子航最精彩的片段，不是他最锋利的时候，而是他开始从“被仰望的人”变成“要被带回来的人”的那条弧线。路明非第一次真正回头去救他，这才是关系变重的地方。",
      beats: [
        { label: "起势", text: "他一出场就像刀，冷、准、硬，像永远不会出错。" },
        { label: "触发", text: "可夏弥、奥丁和遗忘把那层神性一点点剥掉，露出人会崩口、会失手、会被命拖着走的一面。" },
        { label: "落点", text: "到那时，路明非终于不再只是仰头看，而是开始认定：无论如何，也得把师兄带回来。" }
      ],
      impact: "看这场戏，才能明白楚子航真正打动人的不是强，而是强者坠落以后，仍有人不肯松手。"
    },
    chisei: {
      kicker: "蛇岐八家",
      title: "强到体面，也苦到体面",
      summary:
        "源稚生最能立住的片段，往往是他一边顶着家族秩序，一边还想护住妹妹和弟弟的那些时刻。看上去体面、冷静、可依靠，其实每一根骨头都绷得发响。",
      beats: [
        { label: "起势", text: "他总是穿得整齐，出手利落，像一座靠纪律和责任撑起来的秩序本身。" },
        { label: "触发", text: "可一旦亲情、旧债和家族利益撞到一处，他就只能一边硬撑，一边眼看自己被往裂口上推。" },
        { label: "落点", text: "所以他越强，越让人发苦，因为那不是轻松的强，而是长期忍出来的强。" }
      ],
      impact: "这一场最能认识源稚生，因为它把他全部的好和苦都摆在一起了：担当是真的，孤独也是真的。"
    },
    finger: {
      kicker: "废柴师兄",
      title: "嘴上全是废话，真出事时却站得住",
      summary:
        "芬格尔最精彩的片段，永远不是他插科打诨的时候，而是别人都觉得他不靠谱，他却在最该回头的时候真的回头。笑话壳子一裂，里面全是旧兵的硬骨头。",
      beats: [
        { label: "起势", text: "他先把自己写得像个笑话，像整个学院里最没出息的那一个。" },
        { label: "触发", text: "可局面一坏，他总能在关键处顶住，像是早把该见的都见过了。" },
        { label: "落点", text: "这时你才知道，他不是废，他只是很少再拿体面当回事。" }
      ],
      impact: "这场戏最能认识芬格尔，因为它把他“看着烂、其实稳”的底色一下子翻了出来。"
    },
    caesar: {
      kicker: "高光对照",
      title: "最刺眼的时候，也最容易照出人的缺口",
      summary:
        "恺撒最精彩的片段，在于他怎么站在光里，又怎么逼得别人也不能一直退在阴影里。他不是靠温柔让人长大的，而是靠存在本身形成压迫和激发。",
      beats: [
        { label: "起势", text: "他带着家世、气场和光亮出场，像天生就该在聚光灯底下。" },
        { label: "触发", text: "这种高光一开始会让路明非觉得难堪，可真到了并肩的时候，又会发现他确实靠得住。" },
        { label: "落点", text: "最早刺眼的那束光，后来反倒成了能一起上场的判断依据。" }
      ],
      impact: "想认识恺撒，就得看他怎么同时构成压力和认可。他不是柔软的同伴，却是真正能并肩的那种人。"
    },
    zero: {
      kicker: "黑天鹅港回声",
      title: "她不热，可她在的时候，人就不会先慌",
      summary:
        "零最精彩的片段，不靠热闹，而靠稳定。她像一块冷静到近乎无声的冰，站在那里时，场面就会先冷下来，人的心也会跟着稳一点。",
      beats: [
        { label: "起势", text: "她总是冷、简短、少动作，像把情绪全收进了壳里。" },
        { label: "触发", text: "可一到真正危险的地方，她给出的不是漂亮话，而是实打实的支撑。" },
        { label: "落点", text: "于是她越冷，反而越可靠，因为她从不在最要命的时候先乱。" }
      ],
      impact: "这场戏最能认识零，因为它说明她的价值从来不在热，而在于关键时刻的稳定。"
    },
    mai: {
      kicker: "场外兜底",
      title: "她像挂在暗处的一把刀，平时懒散，出手极快",
      summary:
        "酒德麻衣最精彩的场面，往往不在正面冲锋，而在所有人都快算漏的时候，她忽然把局兜住。她站在更冷的体系里，却偏偏总带着一点活气。",
      beats: [
        { label: "起势", text: "她看上去松弛、嘴也毒，像永远不把局面当回事。" },
        { label: "触发", text: "可真正轮到她出手，动作又快又准，像一把在暗处早就磨好的刀。" },
        { label: "落点", text: "所以她最迷人的地方不是神秘，而是神秘底下那点确实会兜底的人味。" }
      ],
      impact: "想认识麻衣，就得看她怎么在冷系统里保留一点活人气，这也是她比单纯执行者更动人的地方。"
    },
    crow: {
      kicker: "执行局地气",
      title: "他一开口，东京那条线就落回地上了",
      summary:
        "乌鸦最精彩的片段，往往不是大场面，而是他把执行局那股粗、硬、带脏话也带人味的气质整个顶出来的时候。那种地气，会让东京线忽然长出骨头和体温。",
      beats: [
        { label: "起势", text: "黑西装、狠手、粗话、烟味，他先把自己写成最标准的黑道干将。" },
        { label: "触发", text: "可真正脏的事摆到眼前时，他的厌恶比很多体面人更直接。" },
        { label: "落点", text: "于是你会发现，执行局最像活人的那层质地，偏偏就压在他这样的人身上。" }
      ],
      impact: "看这场戏，才能认识乌鸦的价值：他不是背景音，他是东京线地面那一层最响的生活感。"
    },
    yasha: {
      kicker: "暴烈执行",
      title: "像一脚踹开的门，响、硬，也不留余地",
      summary:
        "夜叉最精彩的片段，在于他怎么把那条线最粗砺、最暴烈、最黑道的一面全顶到前台。他不负责修辞，负责让冲撞真正有响动。",
      beats: [
        { label: "起势", text: "他像风一样闯进场，粗话、狠劲和火药味全都不遮不掩。" },
        { label: "触发", text: "别人还在讲规矩的时候，他先把暴力和忠诚一起摆出来。" },
        { label: "落点", text: "于是东京线不再只是漂亮的霓虹，也有了铁门被踹开的回声。" }
      ],
      impact: "这场戏最能认识夜叉，因为它说明他不是陪衬，而是那条线最响、最硬、最不讲究的一股顶劲。"
    },
    sakura: {
      kicker: "后方撑场",
      title: "她不抢戏，可很多快散掉的东西都是她接住的",
      summary:
        "樱最精彩的片段，不是冲在最前面，而是别人都在动的时候，她还稳稳把后方接住。她越安静，越显得整条线有秩序、有筋骨。",
      beats: [
        { label: "起势", text: "她站在源稚生身边时，总像背景里最不出声的那一根线。" },
        { label: "触发", text: "可真正看执行局怎么运转时，你会发现很多东西都是她在后面撑着。" },
        { label: "落点", text: "于是她不靠抢镜立住，靠的是“没有她，这局就散”立住。" }
      ],
      impact: "想认识樱，就该看她怎么在后方无声承压。她把东京线里很容易被忽视的那层坚硬撑了起来。"
    },
    genchime: {
      kicker: "风间琉璃登场",
      title: "他一半像梦，一半像伤口，合起来就成了源稚女",
      summary:
        "源稚女最精彩的片段，一定得从风间琉璃开始看。舞台灯亮的时候，他美得像幻觉；真相一层层翻出来以后，那份美立刻带上了血和裂口。",
      beats: [
        { label: "起势", text: "他先以风间琉璃的姿态出现，像一场太过漂亮的梦。 " },
        { label: "触发", text: "可舞台越亮，下面那层被撕裂的人生就越清楚，兄弟、实验、旧债全部往上翻。" },
        { label: "落点", text: "于是最后最难看的不是美，而是那份美底下藏着的巨大伤口。" }
      ],
      impact: "这场戏最能认识源稚女，因为它把他的全部矛盾一次性亮出来了：艳、伤、戏梦、裂口，全都是真的。"
    },
    oldtan: {
      kicker: "朋友翻面",
      title: "最狠的地方，是来不及先把他当敌人",
      summary:
        "老唐最精彩的片段，不是诺顿显形，而是朋友和龙王突然叠在同一个人身上那一刻。前面陪你打发夜晚的人还在，后面那个要命的身份也是真的。",
      beats: [
        { label: "起势", text: "他先作为朋友出现，普通、随便、能陪你混过很无聊的时间。" },
        { label: "触发", text: "可一旦真身翻出来，原来熟悉的口气和敌意会一起砸下来。" },
        { label: "落点", text: "这时最疼的就不是战斗本身，而是你再也没法把敌人只当敌人。" }
      ],
      impact: "想认识老唐，就要看这一翻面。它是路明非第一次真正意识到：命运会先把人写成朋友，再逼你承认他也是敌人。"
    },
    anjou: {
      kicker: "校长开门",
      title: "门是他开的，刀也是他递的",
      summary:
        "昂热最精彩的片段，总是带着优雅和冷意一起出现。他给年轻人开门，也把他们送上赌桌；给你世界，也要求你拿命去看清这世界值不值得。",
      beats: [
        { label: "起势", text: "他一出场就是那种你很难不被气场压住的人，像门本身。" },
        { label: "触发", text: "可门一开，后面不是单纯的星光，后面还有血、任务和被推上前线的代价。" },
        { label: "落点", text: "于是昂热真正让人记住的，不是温和，而是那种优雅到近乎冷的决断。" }
      ],
      impact: "这场戏最能认识昂热，因为它把他的两面都亮出来了：识人是真的，用人也是真的。"
    },
    xiami: {
      kicker: "笑着发亮",
      title: "她一笑，原本清楚的黑白就开始发灰",
      summary:
        "夏弥最精彩的片段，是她怎么先把自己写成一个会闹、会笑、会让人放松的女孩，再突然把“人”和“龙”压进同一个身体里。那一反转，会直接把判断线撕开。",
      beats: [
        { label: "起势", text: "她先用人味立住自己，笑、闹、靠近，全都很轻松。 " },
        { label: "触发", text: "等身份翻开，所有已经长出来的亲近感就会变成最难处理的东西。" },
        { label: "落点", text: "所以她最厉害的不是反派感，而是她让“怪物也有人性”这件事真的落地了。" }
      ],
      impact: "想认识夏弥，就必须看她如何把世界的黑白线直接弄脏。她的戏不是单纯反转，而是一次价值观上的撕裂。"
    },
    koeru: {
      kicker: "拉面馆",
      title: "他来得很晚，却把“父亲”两个字短暂拉回了人间",
      summary:
        "上杉越最精彩的片段，往往不是他多能打，而是那股忽然冒出来的烟火气。拉面馆、旧时代的脏口气和迟来的担当摆在一起，东京那条线就忽然有了一个热的地方。",
      beats: [
        { label: "起势", text: "他先像个早就退场的老人，和所有宏大叙事都隔着一层烟火。" },
        { label: "触发", text: "可身份揭开以后，那点烟火气反而更重，因为它证明“父辈”未必只剩冷硬和失控。" },
        { label: "落点", text: "等他重新站回去承担时，迟到的父亲这四个字就一下子有了分量。" }
      ],
      impact: "这场戏最能认识上杉越，因为它说明有些父辈不是不想站回去，只是来得太晚。晚也会疼，但晚不等于没有。"
    },
    ensi: {
      kicker: "账本后面",
      title: "别人看见奇迹，她负责记账",
      summary:
        "苏恩曦最精彩的片段，总在别人觉得事情忽然有转机的时候。她不负责煽情，她负责把奇迹背后的成本、调度和代价算清楚，所以她一出场，世界就会变得更现实。",
      beats: [
        { label: "起势", text: "她看着总是很稳，像什么都能算。 " },
        { label: "触发", text: "越到后面越能看出来，她不是单纯出钱出力，而是在维持一整套看不见的系统。" },
        { label: "落点", text: "所以她最精彩的地方，是把“命运”这两个字重新改写成了“有人在后面算过”。" }
      ],
      impact: "想认识苏恩曦，就得看她怎么把神秘侧重新拖回现实侧。她让奇迹后面的机械声真正响了起来。"
    },
    lulincheng: {
      kicker: "父亲与大局",
      title: "最难受的不是他不爱，而是总轮不到你",
      summary:
        "路麟城最精彩的片段，不在一个温柔的父子瞬间里，而在那些线索终于拼起来的时候。你越来越清楚他并非无情，可也越来越清楚，他的排序里长期有比儿子更前面的东西。",
      beats: [
        { label: "起势", text: "他先以传说、旧档案、别人嘴里的厉害人物存在，而不是以父亲在场存在。" },
        { label: "触发", text: "等信息越拼越完整，才会发现他不是不爱，只是太习惯先去做更大的事。" },
        { label: "落点", text: "所以最伤人的不是决绝，而是那种一直知道爱存在、却总轮不到自己的悬空感。" }
      ],
      impact: "这场戏最能认识路麟城，因为它把“父爱是真的”和“他先顾大局”这两件事同时摆了出来，谁也不能替谁抵消。"
    },
    giovanna: {
      kicker: "隔着很远的爱",
      title: "她不是不爱，只是那份爱总要隔着很远才传过来",
      summary:
        "乔薇尼最精彩的片段，不是一次轰烈重逢，而是那些后续线索慢慢把她的爱照亮的时候。你会发现，那份爱一直在，只是它总隔着信、隔着海、隔着任务和局势。",
      beats: [
        { label: "起势", text: "她先以书信、转述和温柔口气存在，像很远处的一盏灯。" },
        { label: "触发", text: "等线索往后拼，爱会越来越明确，但位置却仍旧空着。" },
        { label: "落点", text: "于是最打人的地方不是不被爱，而是明知被爱，伸手时却总碰不到人。" }
      ],
      impact: "想认识乔薇尼，就得看这份爱是怎么越清楚越让人心软的。她的缺席不是空白，而是隔得太远的温柔。"
    },
    asoumakoto: {
      kicker: "普通人的夜色",
      title: "她属于电车、账单和店里的灯，所以才更让人难受",
      summary:
        "麻生真最精彩的片段，在于她怎么把东京线从龙、家族和阴谋里，忽然拉回到普通人的生活里。她越普通，后面风暴压下来时就越显得疼。",
      beats: [
        { label: "起势", text: "她先是玩具店、下班电车、现实困境里的普通女孩。 " },
        { label: "触发", text: "正因为她太普通，所有卷进来的危险才会显得更不讲理。" },
        { label: "落点", text: "她提醒人，风暴真正碾碎的，往往不是英雄，而是普通人的日子。" }
      ],
      impact: "看这场戏，才能认识麻生真真正的价值：她让东京线不只剩猎奇和宏大，也有最容易被碾碎的人间。"
    },
    chenwenwen: {
      kicker: "文学社饭局",
      title: "最普通的一顿饭，也足够把少年人磨低",
      summary:
        "陈雯雯最精彩的片段，不是因为它有多戏剧化，恰恰是因为它太普通。饭局、告白、沉默、局促、旁人的顺势而为，所有东西都不大，却会在人身上留很久。",
      beats: [
        { label: "起势", text: "她先是文学社里那个发着光的目标，像少年时期最亮的一张照片。" },
        { label: "触发", text: "可饭局一开，热闹一围，难堪和不体面会比感情本身更早落下来。" },
        { label: "落点", text: "所以多年以后再想起她，记住的往往不是她本人，而是那个年纪里的无能为力。" }
      ],
      impact: "想认识陈雯雯，就该看这一顿饭。它说明旧伤未必靠大事造成，很多时候靠的只是太普通。"
    },
    suxiaoqian: {
      kicker: "另一条可能的人生",
      title: "她总让人看见，如果门没开，也许日子本来能这么过下去",
      summary:
        "苏晓樯最精彩的片段，在于她总能把路明非短暂地往现实世界拉回去。不是命运感，而是一种“本来还可以这样活”的参照，让人越看越别扭。",
      beats: [
        { label: "起势", text: "她先是现实里的同学、误解、顶嘴和不服气。" },
        { label: "触发", text: "可等故事走远，再回头看时，她会越来越像另一条原本可能成立的人生。 " },
        { label: "落点", text: "所以她最扎人的地方，不在热烈，而在于她一直提醒你：门一开，人就真的被带走了。" }
      ],
      impact: "这场戏最能认识苏晓樯，因为她不是惊天动地的关系，而是“本来”那两个字的具体脸。"
    },
    uncleAunt: {
      kicker: "日常磨损",
      title: "他们不是反派，只是天天都在把你往低处放",
      summary:
        "叔叔婶婶最精彩的片段，不会是一场撕破脸的大戏，而是那些日常里密密麻麻的小动作。买东西、被使唤、被比较、被默认该让着点，这些都很小，可它们会把一个人的站姿一点点磨矮。",
      beats: [
        { label: "起势", text: "他们先作为监护人和日常生活的上位者存在，看起来没有多大的恶。" },
        { label: "触发", text: "可小事天天都在，人就会慢慢学会先闭嘴、先退半步、先觉得自己不值当。" },
        { label: "落点", text: "真正留下来的不是某一句难听话，而是一整个被磨出来的习惯。" }
      ],
      impact: "想认识这条线，就得看日常怎么伤人。不是所有创口都靠惊天动地，很多只是靠日复一日。"
    },
    zhaomenghua: {
      kicker: "少年人的难堪",
      title: "人也许早不重要了，可那种难堪还记着",
      summary:
        "赵孟华最精彩的片段，其实是一种符号感：你想要的体面、喜欢和位置，别人好像不用费力就能拿走。少年时期的妒意和失衡，往往就靠这样一个具体的人钉住。",
      beats: [
        { label: "起势", text: "他先作为那个更顺、更像“正确答案”的同学出现。" },
        { label: "触发", text: "越是普通的场面，越能把少年的局促和输相照得清楚。" },
        { label: "落点", text: "后来人本身淡了，可那个阶段里的难堪和被比下去的感觉还留着。" }
      ],
      impact: "想认识赵孟华，就不要把他看得太大。他之所以留下来，恰恰是因为他太像每个人青春里都见过的那颗钉子。"
    },
    herzog: {
      kicker: "三张脸合拢",
      title: "不是三个人，是一个人把自己拆成了三张脏脸",
      summary:
        "赫尔佐格最精彩的片段，必须看他怎么把王将、橘政宗和赫尔佐格三重身份一下子收回到同一个人身上。那一刻所有恶意都不再分散，而是忽然汇成一条脏得发亮的总线。",
      beats: [
        { label: "起势", text: "王将先负责把最赤裸的实验恶立起来。 " },
        { label: "触发", text: "橘政宗再把父亲、秩序和领导者这层最能骗人的脸戴好。" },
        { label: "落点", text: "等真身收回一切，你才发现前面的温情、信任和血，全被同一只手摸过。" }
      ],
      impact: "想认识赫尔佐格，就必须看这场合拢。它说明真正可怕的不是某一种坏，而是坏会伪装，会耐心，会把亲情和秩序都拿来当工具。"
    },
    odin: {
      kicker: "高架雨夜",
      title: "它不像敌人，更像一场一直压在头顶的坏天气",
      summary:
        "奥丁最精彩的片段，几乎都绕不开高架、暴雨和迟到一步。它不靠人格魅力立住自己，而是靠不断和失去绑在一起，让人一听见它就先想到来不及。",
      beats: [
        { label: "起势", text: "它总伴着雨、桥和压迫感出现，像一种环境先行的敌意。" },
        { label: "触发", text: "父辈之死、师兄之伤、遗忘与追债一层层往上叠，它也就越来越不像单一敌人。" },
        { label: "落点", text: "最后它留给人的不是一场战斗，而是一种“只要它还在，账就没算完”的悬着。" }
      ],
      impact: "想认识奥丁，就得看它怎么和“来不及”缠在一起。它真正可怕的，是它总拖着最私人的创口一起出现。"
    }
  };

  return sceneMap[person.id] ?? {
    kicker: "人物高光",
    title: `${person.name}最能立住的一场戏`,
    summary: `${person.name}真正打动人的地方，不在设定本身，而在某个场景里，他/她忽然把自己的重量全压了出来。`,
    beats: [
      { label: "起势", text: "这个人先以最能代表自己的一面站到台前。" },
      { label: "触发", text: "局面一变，关系和处境里的真正重量才开始显形。" },
      { label: "落点", text: "读者最后记住的，也就不再只是身份，而是这个人的命和气口。" }
    ],
    impact: "这一场戏最适合用来认识这个人，因为它把人物气质、处境和命运位置都压到了一处。"
  };
}

function normalizeCharacterProfile(person) {
  return {
    ...person,
    snapshot: buildSnapshot(person),
    dossierSections: buildDossierSections(person),
    signatureScene: person.signatureScene ?? buildSignatureScene(person),
    turningPoints: person.turningPoints ?? person.turning_points ?? [],
    refs: person.refs ?? []
  };
}

const featuredIds = ["erii", "nono", "mingze"];

const readingKeys = [
  {
    title: "先有人回头看他",
    text:
      "诺诺回头那一下，事后看其实不算什么大事。可对一个总觉得自己该坐在画面边上的人来说，那一下像有人把灯拧亮了。"
  },
  {
    title: "后来他想带一个人走",
    text:
      "到了绘梨衣这里，路明非头一次不想讲道理，也不想算输赢，只想把一个人从命里带出去。东京那几天越像真的，后来就越疼。"
  },
  {
    title: "再后来，每件事都有代价",
    text:
      "路鸣泽总在最不合时宜的时候出现，把喜欢、守护、牺牲这些词一张张摊开，告诉他每一张后面都标了价。"
  }
];

const atlasOverview = {
  title: "路明非心里那张关系图",
  description:
    "这张图不看谁厉害，也不看谁站得高。路明非记住一个人，往往不是因为那个人发光，而是因为那个人在某个时候朝他伸了手，或者从此成了他心里一直过不去的坎。",
  summary:
    "他嘴上常说算了，其实很多事一辈子都没算了。于是那些从他生命里走过的人，最后都留成了痕，轻一点像旧伤，重一点像命。",
  clusters: [
    {
      accent: "1",
      title: "真正改命的几个人",
      subtitle: "碰一下，后面全变了",
      copy: "到这里就不是喜欢不喜欢了，是整个人生被换了条轨。",
      nodes: [
        { name: "绘梨衣", note: "最深的一笔亏欠" },
        { name: "诺诺", note: "第一个回头的人" },
        { name: "路鸣泽", note: "账总记到他这儿" },
        { name: "楚子航", note: "从仰望到想拽回来" }
      ]
    },
    {
      accent: "2",
      title: "能一起扛事的人",
      subtitle: "真出事时，他们还在",
      copy: "平时未必最热闹，真到要命的时候，反倒是这些人靠得住。",
      nodes: [
        { name: "源稚生", note: "强得让人心里发苦" },
        { name: "芬格尔", note: "最早没笑他的人" },
        { name: "恺撒", note: "一开始太刺眼" },
        { name: "零", note: "冷，但很稳" },
        { name: "酒德麻衣", note: "总有人在外面兜底" }
      ]
    },
    {
      accent: "3",
      title: "东京那条线上的人",
      subtitle: "日子像借来的，疼也是真的",
      copy: "东京之所以留得住，不只是因为绘梨衣，也因为这些人把那座城撑得像真的活过。",
      nodes: [
        { name: "源稚女 / 风间琉璃", note: "像伤口，也像戏梦" },
        { name: "乌鸦", note: "粗话里也有人味" },
        { name: "夜叉", note: "一股蛮劲顶着走" },
        { name: "樱", note: "局都是她在后面接" },
        { name: "麻生真", note: "最普通，也最疼" },
        { name: "上杉越", note: "迟到的父亲样子" }
      ]
    },
    {
      accent: "4",
      title: "旧日子和旧伤",
      subtitle: "很多东西从那时就开始了",
      copy: "后来那些怯、那些自轻、那些总往后退一步的习惯，大半都能从这里找到影子。",
      nodes: [
        { name: "路麟城", note: "总把大事摆前面" },
        { name: "乔薇尼", note: "爱是真的，人太远了" },
        { name: "陈雯雯", note: "旧梦没醒干净" },
        { name: "苏晓樯", note: "另一条本来能走的路" },
        { name: "叔叔婶婶", note: "日子久了就成伤" },
        { name: "赵孟华", note: "最难堪的那个符号" }
      ]
    },
    {
      accent: "5",
      title: "非杀不可的",
      subtitle: "不是丢脸，是来不及",
      copy: "真把人逼急的，从来不是面子，而是有人死了、有人没救回来、有人生生被夺走。",
      nodes: [
        { name: "赫尔佐格", note: "一张脸比一张脏" },
        { name: "奥丁", note: "压在头顶的坏天气" }
      ]
    }
  ]
};

const timelineMilestones = [
  {
    label: "01 / 仕兰中学",
    title: "先学会喜欢一个人，再学会把自己往后放",
    text:
      "文学社、饭局、短信、被使唤、被比较，还有那对总不在场的父母，一起把路明非最早那层灰扑扑的底色磨了出来。",
    tags: ["陈雯雯", "苏晓樯", "叔叔婶婶", "路麟城", "乔薇尼"]
  },
  {
    label: "02 / 卡塞尔入学",
    title: "门开了，他才知道自己也会被点名",
    text:
      "门是卡塞尔开的，可先把他从旧日子里拽出来的人是诺诺。昂热给了他世界，芬格尔和楚子航让他知道这个世界里该怎么站。",
    tags: ["诺诺", "昂热", "芬格尔", "楚子航"]
  },
  {
    label: "03 / 青铜与悼亡",
    title: "朋友会变成王，世界一下子灰了",
    text:
      "从老唐到夏弥，很多事就再也没法讲得那么简单。龙会像朋友那样说话，也会像人那样死，世界的边界从这里开始发灰。",
    tags: ["老唐", "夏弥", "恺撒", "楚子航"]
  },
  {
    label: "04 / 日本线",
    title: "东京像做了场好梦，醒来时太疼",
    text:
      "东京最狠，是先把日子借给了人。高天原、街头、抓娃娃机、一起走夜路，看着都像能过下去；可梦越像真的，碎的时候就越响。",
    tags: ["绘梨衣", "源稚生", "源稚女", "上杉越", "赫尔佐格"]
  },
  {
    label: "05 / 奥丁之渊",
    title: "走到这里，什么都开始要代价",
    text:
      "到了奥丁线，很多关系都不再只是关系。谁能回来，谁会被忘掉，谁要拿更冷的东西去换一个可能，路明非已经没法再装糊涂了。",
    tags: ["路鸣泽", "楚子航", "诺诺", "奥丁", "苏晓樯"]
  }
];

const quotes = [
  {
    afterTier: 1,
    text: "“我们都是小怪兽。”",
    author: "《黑月之潮（下）》"
  },
  {
    afterTier: 3,
    text: "“门终于开了。”",
    author: "《火之晨曦》"
  }
];

const coda = {
  title: "最后只剩一句话",
  text:
    "路明非不是被野心推着走的人。他更像总在很晚的时候才赶到，站在一地残局前发一会儿愣，然后把那些没来得及的、救不回来的、忘不掉的，全背在身上继续往前走。"
};

const characterImageMap = {
  mingfei: {
    src: "https://static.wikia.nocookie.net/longzu/images/6/69/Mingfei_donghua.png/revision/latest/scale-to-width-down/429?cb=20220312191451",
    page: "https://longzu.fandom.com/wiki/Lu_Mingfei",
    position: "center top"
  },
  erii: {
    src: "https://static.wikia.nocookie.net/longzu/images/e/e3/Erii-game.png/revision/latest?cb=20220227060022",
    page: "https://longzu.fandom.com/wiki/Uesugi_Erii",
    position: "center 20%"
  },
  nono: {
    src: "https://static.wikia.nocookie.net/longzu/images/3/3c/Nono_donghua.jpg/revision/latest/scale-to-width-down/429?cb=20220312235121",
    page: "https://longzu.fandom.com/wiki/Chen_Motong",
    position: "center 18%"
  },
  mingze: {
    src: "https://static.wikia.nocookie.net/longzu/images/d/d6/Mingze_donghua.jpg/revision/latest/scale-to-width-down/429?cb=20220313023753",
    page: "https://longzu.fandom.com/wiki/Lu_Mingze",
    position: "center 18%"
  },
  zihang: {
    src: "https://static.wikia.nocookie.net/longzu/images/9/95/Zihang-Donghua.png/revision/latest?cb=20231128193629",
    page: "https://longzu.fandom.com/wiki/Chu_Zihang",
    position: "center 16%"
  },
  chisei: {
    src: "https://static.wikia.nocookie.net/longzu/images/c/c8/Chisei-Novel.png/revision/latest/scale-to-width-down/429?cb=20220318070752",
    page: "https://longzu.fandom.com/wiki/Gen_Chisei",
    position: "center 20%"
  },
  finger: {
    src: "https://static.wikia.nocookie.net/longzu/images/1/13/Finger-Donghua.png/revision/latest/scale-to-width-down/429?cb=20220319065351",
    page: "https://longzu.fandom.com/wiki/Finger_Von_Frings",
    position: "center 14%"
  },
  caesar: {
    src: "https://static.wikia.nocookie.net/longzu/images/0/06/Caesar_donghua.png/revision/latest/scale-to-width-down/429?cb=20260221233714",
    page: "https://longzu.fandom.com/wiki/Caesar_Gattuso",
    position: "center 16%"
  },
  zero: {
    src: "https://static.wikia.nocookie.net/longzu/images/5/5b/Zero-Donghua.png/revision/latest/scale-to-width-down/429?cb=20220525161856",
    page: "https://longzu.fandom.com/wiki/Zero",
    position: "center 16%"
  },
  mai: {
    src: "https://static.wikia.nocookie.net/longzu/images/e/ea/Mai_Donghua.png/revision/latest/scale-to-width-down/429?cb=20240508045212",
    page: "https://longzu.fandom.com/wiki/Sakatoku_Mai",
    position: "center 18%"
  },
  sakura: {
    src: "https://static.wikia.nocookie.net/longzu/images/b/b6/Sakura_Yabuki.png/revision/latest?cb=20220223193803",
    page: "https://longzu.fandom.com/wiki/Yabuki_Sakura",
    position: "center 18%"
  },
  genchime: {
    src: "https://static.wikia.nocookie.net/longzu/images/c/c8/Chime.jpg/revision/latest?cb=20210909045253",
    page: "https://longzu.fandom.com/wiki/Gen_Chime",
    position: "center 20%"
  },
  oldtan: {
    src: "https://static.wikia.nocookie.net/longzu/images/4/47/Norton_donghua.png/revision/latest/scale-to-width-down/429?cb=20240511163235",
    page: "https://longzu.fandom.com/wiki/Norton",
    position: "center 14%"
  },
  anjou: {
    src: "https://static.wikia.nocookie.net/longzu/images/2/2f/Anjou_Donghua.png/revision/latest/scale-to-width-down/429?cb=20240508045554",
    page: "https://longzu.fandom.com/wiki/Hilbert_Ron_Anjou",
    position: "center 14%"
  },
  xiami: {
    src: "https://static.wikia.nocookie.net/longzu/images/5/59/Xiami_Donghua.png/revision/latest/scale-to-width-down/429?cb=20251023155214",
    page: "https://longzu.fandom.com/wiki/Xia_Mi",
    position: "center 16%"
  },
  koeru: {
    src: "https://static.wikia.nocookie.net/longzu/images/1/1e/Uesugi_Koshi_Game.png/revision/latest?cb=20211004002450",
    page: "https://longzu.fandom.com/wiki/Uesugi_Koeru",
    position: "center 18%"
  },
  ensi: {
    src: "https://static.wikia.nocookie.net/longzu/images/3/3a/Enxi_manhua_2.png/revision/latest?cb=20210526161515",
    page: "https://longzu.fandom.com/wiki/Su_Enxi",
    position: "center 16%"
  },
  lulincheng: {
    src: "https://static.wikia.nocookie.net/longzu/images/7/74/Lincheng.png/revision/latest?cb=20250720080810",
    page: "https://longzu.fandom.com/wiki/Lu_Lincheng",
    position: "center 18%"
  },
  giovanna: {
    src: "https://static.wikia.nocookie.net/longzu/images/f/f2/Giovanni.png/revision/latest?cb=20250720080822",
    page: "https://longzu.fandom.com/wiki/Giovanna",
    position: "center 18%"
  },
  asoumakoto: {
    src: "https://static.wikia.nocookie.net/longzu/images/a/a4/Makoto_game.png/revision/latest?cb=20210526031358",
    page: "https://longzu.fandom.com/wiki/Asou_Makoto",
    position: "center 20%"
  },
  chenwenwen: {
    src: "https://static.wikia.nocookie.net/longzu/images/b/ba/Wenwen_Donghua.png/revision/latest/scale-to-width-down/429?cb=20220822195314",
    page: "https://longzu.fandom.com/wiki/Chen_Wenwen",
    position: "center 18%"
  },
  suxiaoqian: {
    src: "https://static.wikia.nocookie.net/longzu/images/a/ae/Su_Xiaoqian_Donghua.png/revision/latest/scale-to-width-down/429?cb=20240503083328",
    page: "https://longzu.fandom.com/wiki/Su_Xiaoqian",
    position: "center 18%"
  },
  zhaomenghua: {
    src: "https://static.wikia.nocookie.net/longzu/images/2/24/Zhao_donghua.png/revision/latest/scale-to-width-down/429?cb=20240503090932",
    page: "https://longzu.fandom.com/wiki/Zhao_Menghua",
    position: "center 16%"
  },
  odin: {
    src: "https://static.wikia.nocookie.net/longzu/images/8/84/Odin2.png/revision/latest/scale-to-width-down/429?cb=20250720074032",
    page: "https://longzu.fandom.com/wiki/Odin",
    position: "center center"
  },
  herzog: {
    src: "https://static.wikia.nocookie.net/longzu/images/e/e7/Herzog-game.png/revision/latest?cb=20201205032448",
    page: "https://longzu.fandom.com/wiki/Jung_Von_Herzog",
    position: "center 18%"
  },
  crow: {
    src: "https://i1.hdslb.com/bfs/archive/8279282b3eb49fe17fdffd25eed8d7e054de3234.jpg",
    page: "https://www.bilibili.com/video/BV1VxPKzeEbu/",
    position: "78% 18%"
  },
  yasha: {}
};

const characterProfiles = [
  profile({
    id: "erii",
    tier: 1,
    rank: "01",
    mark: "绘",
    name: "上杉绘梨衣",
    aliases: ["上杉家主", "小怪兽"],
    epithet: "安静到让人心碎的人",
    role: "温柔、逃亡、最深的亏欠",
    tags: ["深爱", "想保护", "失而不得", "日本线"],
      hook: "东京那几天，他是真想带她走的。",
    summary:
      "绘梨衣真正改写路明非，不是因为她有多强，也不是因为她有多惨，而是她让“带一个人走”这件事第一次像命一样落到他身上。",
      verdict:
        "后来很多时候他拼命，底下都压着那份没带走她的亏欠。",
    lead:
      "东京那几天像夏天里一段偷来的日子。她会写小纸条，会安静地跟着走，会把眼睛抬起来看他。路明非以前没这样护过谁，也没想过自己有一天会为了一个人，认真到想把整座城甩在身后。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以任务对象、危险血裔、上杉家的秘密兵器进入故事。在别人眼里她先是资源和钥匙，最后才轮得到“女孩”这个身份。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "但路明非真正认识她，不是从档案开始，而是从东京街头那种很笨拙的相处开始。她越安静、越依赖、越像一个被世界放错位置的人，路明非就越忍不住想站到她前面。"
      }
    ],
    relations: ["路明非", "源稚生", "上杉越", "赫尔佐格"],
    turning_points: [
      turning("东京夜游", "从任务陪同到真正想让她开心，关系在这一段日常里悄悄换了底色。"),
      turning("“我们都是小怪兽”", "这不是单纯的好听句子，而是路明非第一次认真承认自己想护住谁。"),
      turning("樱怒与天谴", "她的结局把“没保护好重要的人”从热血台词变成了以后一直追着路明非跑的账。")
    ],
    core_conflict:
      "绘梨衣最残忍的地方，不在于她是兵器，而在于她明明那么像个刚学会看世界的女孩。天真和实验体长在同一个人身上，才让这场悲剧连喘气的地方都没有。",
    why_it_matters:
      "她把路明非后面很多次拼命都改了底色。以后他再说救人，就不只是少年热血，而是心里一直压着一个没带走的人。",
    refs: [
      "《黑月之潮（下）》家庭晚宴",
      "《黑月之潮（下）》我们都是小怪兽",
      "《黑月之潮（下）》迎着阳光盛大逃亡",
      "《黑月之潮（下）》樱怒之日 / 天谴"
    ]
  }),
  profile({
    id: "nono",
    tier: 1,
    rank: "02",
    mark: "诺",
    name: "诺诺",
    aliases: ["陈墨瞳", "Nono"],
    epithet: "把他从灰里拎出来的人",
    role: "被看见的起点，长期的精神锚点",
    tags: ["单恋", "被看见", "救赎起点", "门"],
      hook: "她先把他从灰里拉到了光底下。",
    summary:
      "诺诺不是温柔地走进来的，她像伸手拽人。别人都默认路明非该缩在边上，她偏偏把他提到了光底下，让他第一次觉得自己也能算一个人。",
      verdict:
        "路明非后来很多勇气，起头都能往她那儿追。",
    lead:
      "很多人后来只记得诺诺像白月光，其实她更像一脚把门踹开的风。她来得太早，也太重。门开之前，路明非的人生是灰的；门开之后，他才知道原来有人会认真看他。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以学院里耀眼的学姐、恺撒身边的女孩进入故事，一看就和路明非不在同一张画面里。她站在那里，就像在提醒他，世界上真有人可以活得又亮又快。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "可他们的关系不是从爱情开始的，而是从“她先看见了他”开始的。那种看见不是温柔说教，而是直接把他往前一拎，让他别再躲在自己的低评价里。"
      }
    ],
    relations: ["路明非", "恺撒", "楚子航", "路鸣泽"],
    turning_points: [
      turning("卡塞尔之门", "她像命运派来的引路人，一下把路明非从旧世界里拎了出来。"),
      turning("副驾与并肩", "很多微小场景都在强化一件事：她不是在施舍关注，而是真的把他拉进了自己的视野。"),
      turning("奥丁线", "等到更冷的阶段，路明非对她的感情已经不只是单恋，而是搅着依赖、不甘和自我证明的一团东西。")
    ],
    core_conflict:
      "诺诺身上那股自由是真的，可她也一直活在别人的目光和期待里。恺撒要她，家族看她，学院也在用她；她越像火，越容易被当成旗子插在前面。",
    why_it_matters:
      "没有诺诺，很多后来的路明非根本长不出来。不是因为爱情多伟大，而是因为她把他从那个灰扑扑、凡事都想往后缩的人生里先拽了一把。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《火之晨曦》星与花",
      "《奥丁之渊》新娘养成学院",
      "《奥丁之渊》尼伯龙根之门"
    ]
  }),
  profile({
    id: "mingze",
    tier: 1,
    rank: "03",
    mark: "泽",
    name: "路鸣泽",
    aliases: ["魔鬼", "小魔鬼"],
    epithet: "最危险也最绕不开的弟弟",
    role: "弟弟、魔鬼、交易对象、命运共犯",
    tags: ["绑定", "交易", "最危险", "收账人"],
      hook: "别人散场了，他才来谈条件。",
    summary:
      "路鸣泽最麻烦的地方，是他总在路明非最想当人的时候，提醒他命是可以拿来交易的。他把所有温情都折成纸条，上面写着价钱。",
      verdict:
        "他像条看不见的绳子，越到后面越勒得紧。",
    lead:
      "路鸣泽从来不像个干净的身份。他像弟弟，像魔鬼，像影子，也像那个总在你快撑不住时递来刀的人。每多见他一次，路明非就少一条能退回去的路。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以一个似真似幻的小男孩进入故事，像是只有路明非能看见的影子。别人还在讲现实逻辑的时候，他已经把命运、代价和交易这些更冷的词放到桌上了。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "这段关系不是靠日常建立的，而是靠绝境建立的。每次路明非被逼到快没有退路，要救人、要拼命、要跨过不可能的差距时，路鸣泽就出现，把问题改写成一场交易。"
      }
    ],
    relations: ["路明非", "零", "酒德麻衣", "苏恩曦"],
    turning_points: [
      turning("第一次交易", "他把“奇迹不是白给的”这件事很早就塞进了路明非的人生。"),
      turning("日本线连番收账", "感情越浓的时候，他出现得越像账房先生，让温情一下子带上利息。"),
      turning("天谴之后", "他越来越像不是临时外挂，而是从一开始就与路明非绑在一起的另一半命运。")
    ],
    core_conflict:
      "他最可怕的不是强，而是太懂。懂路明非会为了谁低头，会在哪个瞬间认输，会拿什么去换。那种懂里既像亲近，也像捕猎。",
    why_it_matters:
      "后面每一次真正改命的选择，几乎都绕不过他。喜欢、讨厌、依赖、提防放在这里都不够，因为这不是一段能用感情词汇算清的关系。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《火之晨曦》七宗罪",
      "《黑月之潮（上）》潜龙升空之海",
      "《黑月之潮（下）》天谴"
    ]
  }),
  profile({
    id: "zihang",
    tier: 1,
    rank: "04",
    mark: "楚",
    name: "楚子航",
    aliases: ["师兄"],
    epithet: "他一直仰头看的人",
    role: "师兄、仰望对象、后来真正并肩的人",
    tags: ["仰望", "并肩", "赴死同盟", "回头去救"],
      hook: "最早像神，后来像一个不能丢的人。",
    summary:
      "楚子航这条线最动人的地方，不是路明非一直仰头看他，而是后来终于敢伸手去拽他。神一样的人掉下来，才知道自己已经不能只站在后面看了。",
      verdict:
        "这条线最动人的地方，不是仰望，是他终于敢回头去拽师兄。",
    lead:
      "少年时看楚子航，像看刀，像看雨夜里不会后退的人。太稳，太冷，太像永远不会出错。可越往后走，路明非越看见这把刀也会崩口，于是仰望慢慢变成了不肯放手。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以校园传说和学院标杆的身份进入故事，是那种天然会让路明非自惭形秽的人。路明非看他，最开始真的像在看神。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "但两个人的关系不是靠热闹建立的，而是靠一次次危险场景里的共同在场建立的。楚子航话不多，却一直给出了一个很硬的示范：什么叫真能扛事。"
      }
    ],
    relations: ["路明非", "夏弥", "楚天骄", "奥丁"],
    turning_points: [
      turning("学院并肩", "路明非第一次不是只站在他背后，而是真正进入同一张战场。"),
      turning("夏弥一线", "看见楚子航也会在感情和命运里失手之后，路明非开始意识到强者并不等于无懈可击。"),
      turning("奥丁与遗忘", "等到楚子航自己成了必须去救的人，关系就彻底从仰望改成了回头。")
    ],
    core_conflict:
      "楚子航最苦的地方，是太早学会把自己当成武器。挺拔、克制、纪律都是真的，可那也让他很少把自己当成可以被照顾的人。",
    why_it_matters:
      "他让路明非第一次真正想过，也许我有一天能站到他身边。再往后，那句话又变成另一句：无论如何，也得把师兄带回来。",
    refs: [
      "《悼亡者之瞳》蒲公英",
      "《悼亡者之瞳》迷宫 / 耶梦加得",
      "《奥丁之渊》尼伯龙根之门",
      "《奥丁之渊》楚天骄"
    ]
  }),
  profile({
    id: "chisei",
    tier: 2,
    rank: "05",
    mark: "稚",
    name: "源稚生",
    aliases: ["天照命"],
    epithet: "苦得很体面的强者",
    role: "日本线最硬的同类感",
    tags: ["尊重", "同类感", "立场不同", "日本线"],
      hook: "他那样强，却强得让人心里发苦。",
    summary:
      "源稚生让人难受，不是因为他不够强，恰恰是因为他太强了。强到整个人像被家族和责任拧得发紧，连喘气都显得奢侈。",
      verdict:
        "路明非从他身上看见，所谓厉害，也可能只是更早学会硬扛。",
    lead:
      "源稚生站在那里时，什么都很体面：衣服体面，话体面，出手也体面。可体面底下全是硬撑，像有人把一把刀慢慢推进骨头缝里，还不许他出声。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以日本分部的大家长、执行局首脑、极危险局面的负责人进入故事，是那种一出场就把秩序和压迫感一并带进来的人。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "路明非和他的关系不是靠玩笑和闲聊建立的，而是在任务、判断和危机处理里一点点建立的。两个人没说过太多心里话，但彼此都能看出对方肩上压着的东西是真的重。"
      }
    ],
    relations: ["路明非", "绘梨衣", "源稚女", "乌鸦", "夜叉", "樱"],
    turning_points: [
      turning("第一次正式并肩", "从试探和观察，到确认对方不是来添乱的人。"),
      turning("绘梨衣和家族秩序", "他一边想护住妹妹，一边又不得不扛住整个蛇岐八家的秩序，这种拉扯把他越勒越紧。"),
      turning("兄弟真相与日本崩塌", "等真相一层层翻开，他原来赖以站立的秩序也变成了囚笼。")
    ],
    core_conflict:
      "他想护住的人太多，偏偏活在最会把人变成职责和工具的秩序里。越想负责，越容易被那套秩序反过来勒住脖子。",
    why_it_matters:
      "路明非从他身上看见，所谓强者未必活得好看。很多时候，不过是比别人更早学会了忍。",
    refs: [
      "《黑月之潮（上）》日本分部",
      "《黑月之潮（上）》王牌组合",
      "《黑月之潮（下）》樱之坠",
      "《黑月之潮（下）》漆黑之日"
    ]
  }),
  profile({
    id: "finger",
    tier: 2,
    rank: "06",
    mark: "芬",
    name: "芬格尔",
    aliases: ["废柴师兄"],
    epithet: "看着废，其实很靠得住",
    role: "废柴外壳下的可靠师兄",
    tags: ["嘴贱", "懂他", "底层兄弟", "接纳"],
      hook: "别人拿他当笑话，芬格尔偏偏没有。",
    summary:
      "芬格尔最值钱的地方不是本事，是那种脏兮兮、懒洋洋的接纳。别人要先看你配不配，他懒得看这个。",
      verdict:
        "这种不端着的接纳，在路明非的人生里并不多。",
    lead:
      "他看起来太像个笑话了：嘴贱，邋遢，爱偷懒，什么场面都能往烂梗上带。可看久了才知道，这种人才是真正见过事的人，所以不稀得端着。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以室友、废柴师兄、学院里标准边角料的身份进入故事。这个身份很好笑，也因此很容易让人忽略他其实看得很清。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他和路明非的关系，是从“同在底层”的熟悉感里长出来的。别人可能在评估、在俯视，芬格尔却很早就进入了“你狼狈也没关系”的模式。"
      }
    ],
    relations: ["路明非", "诺诺", "楚子航", "学院底层生态"],
    turning_points: [
      turning("寝室生活", "笑闹和嘴贫把关系建立起来，也让路明非第一次在学院里有了不必紧绷的地方。"),
      turning("隐藏伤和本事", "等芬格尔身上的旧伤和旧事慢慢露出来，这段关系的分量就从搞笑室友变成了老兵与后辈。"),
      turning("关键局面回头", "真到危险时他几乎都会回头，这点比很多漂亮姿态都值钱。")
    ],
    core_conflict:
      "他不是没有伤，只是把那些伤都塞进了笑话里。外面越像废柴，里面那点苦就越不肯让人轻易碰见。",
    why_it_matters:
      "路明非太需要这样的人了。你不用先体面，不用先像样，才有资格被当成自己人。",
    refs: [
      "《火之晨曦》黄金瞳",
      "《火之晨曦》星与花",
      "《奥丁之渊》楚天骄"
    ]
  }),
  profile({
    id: "caesar",
    tier: 2,
    rank: "07",
    mark: "恺",
    name: "恺撒",
    aliases: ["Basara King"],
    epithet: "最刺眼的那个对照组",
    role: "最强对照组，后来真正并肩的人",
    tags: ["对照组", "竞争", "同袍感", "高光"],
      hook: "有些人生来站在光里，恺撒就是那种人。",
    summary:
      "恺撒最先照出来的，是路明非那点难堪的自卑。可照着照着，这束光也把他逼到了更前面。",
      verdict:
        "最开始刺眼，后来反倒真成了能并肩的人。",
    lead:
      "家世、光、号召力、诺诺站在身边，这些东西叠在一起，恺撒简直像另一种天气。路明非一开始看他，眼睛都会疼。可走到后面，这种刺眼居然长成了并肩。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以学院王者、加图索继承人、天然会赢的人进入故事。对当时的路明非来说，这种人简直像另一种气候。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "两个人的关系一开始当然带着比较和别扭，尤其诺诺在中间的时候更明显。但真到任务和生死里，恺撒能给出的东西很清楚：他会把你当能上场的人。"
      }
    ],
    relations: ["路明非", "诺诺", "楚子航", "麻生真"],
    turning_points: [
      turning("学院初遇", "那种高光与从容，几乎把路明非最自卑的地方全照出来了。"),
      turning("青铜与日本线", "越在危险场面里相处，越会发现这不是简单的情敌或竞争者。"),
      turning("并肩的承认", "走到后面，路明非其实信他，这种信不是崇拜，而是战场上的判断。")
    ],
    core_conflict:
      "恺撒的问题从来不是能不能赢，而是他生来就活在“你得成为王”的叙事里。那种光一旦落在身上，也是一种不能松手的束缚。",
    why_it_matters:
      "他把路明非最想躲的地方都照出来了，也逼着他学会站到灯底下去。",
    refs: [
      "《火之晨曦》恺撒",
      "《黑月之潮》日本线相关章节",
      "《黑月之潮（中）》檀香味头发的女孩"
    ]
  }),
  profile({
    id: "zero",
    tier: 2,
    rank: "08",
    mark: "零",
    name: "零",
    aliases: ["蕾娜塔"],
    epithet: "冷得很稳的同伴",
    role: "冷淡但稳定的盟友",
    tags: ["冷静", "可靠", "黑天鹅港", "历史回声"],
      hook: "她不热，可她在的时候人就不慌。",
    summary:
      "零的好，不在热。她像一块冰，冷得发亮，但关键时候不会碎。",
      verdict:
        "她一出现，局面会冷下来，心也会跟着稳一点。",
    lead:
      "零很少给人情绪，她站在那里像一块无声的冰。可越是这样，越让人安心，因为你知道这种人不会在最要命的时候先乱。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以冷淡的同伴、话很少的执行者进入故事。她看起来像背景色，可每次出现都不是来凑数的。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "她和路明非的关系不是那种快速升温的路线，而是一次次危险时刻里不断被验证出来的可靠。她不热络，却会在最该撑住的时候撑住。"
      }
    ],
    relations: ["路明非", "路鸣泽", "黑天鹅港", "酒德麻衣"],
    turning_points: [
      turning("并肩执行任务", "她给出的不是安慰，而是很实在的支撑。"),
      turning("黑天鹅港残响", "她的出现让旧时代的秘密慢慢往路明非面前浮。"),
      turning("路鸣泽相关暗流", "越往后越看得出，她不只是普通同伴，而是某个更古老系统留下的回声。")
    ],
    core_conflict:
      "她也是被塑出来的人，却还尽可能给自己留了判断和站位。那种冷静不是天生的，是熬出来的。",
    why_it_matters:
      "她把一整段更老、更冷的历史拖到了路明非面前。看懂她，很多事情就不再只是眼前这点事。",
    refs: [
      "《黑月之潮（上）》冰海王座相关回声",
      "《黑月之潮（中）》风与潮之夜",
      "《黑月之潮（下）》天谴"
    ]
  }),
  profile({
    id: "mai",
    tier: 2,
    rank: "09",
    mark: "麻",
    name: "酒德麻衣",
    aliases: ["长腿师姐"],
    epithet: "一把总在旁边出鞘的刀",
    role: "危险的场外援助者",
    tags: ["神秘", "救场", "路鸣泽阵营", "刀"],
      hook: "平时像在摸鱼，真出手时又快得吓人。",
    summary:
      "酒德麻衣不是让人放心的人，但很多时候，真是她把局兜住了。",
      verdict:
        "她把那边的冰冷算盘里，硬是带出一点活气。",
    lead:
      "她像挂在暗处的一把刀，平时懒洋洋地晃着，真出手时又快得狠。你知道她站在另一套规则里，可也知道很多局面没她就会坏到底。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以神秘援手、路鸣泽侧翼、带着明显秘密的人进入故事。她并不属于学院那条线，所以一出现就带着别的规则。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "她和路明非没有那种很热的关系，更多像彼此都知道对方一部分底牌。可就是这种半明半暗的关系，在关键时刻反而很有用。"
      }
    ],
    relations: ["路明非", "路鸣泽", "苏恩曦", "零"],
    turning_points: [
      turning("第一次明显救场", "她把“路鸣泽阵营”从纯抽象概念变成了真会下场的人。"),
      turning("日本线多次兜底", "越往后越能看出，她不只是漂亮的执行者，而是很懂得什么局面必须保住。"),
      turning("一路同行的别扭人情", "她和苏恩曦一起，让那套冷系统多出了一点令人意外的温度。")
    ],
    core_conflict:
      "她一半是执行者，一半还是个人。恰恰因为她身上职业味太重，那点偶尔露出来的柔软才显得更稀罕。",
    why_it_matters:
      "她让路鸣泽那边不只是交易和筹码。原来账本后面，也不是全都冷。",
    refs: [
      "《悼亡者之瞳》幕后的人",
      "《黑月之潮（上）》东京爱情故事",
      "《黑月之潮（中）》男人的花道"
    ]
  }),
    profile({
      id: "crow",
      tier: 2,
      rank: "10",
      mark: "鸦",
      name: "乌鸦",
      aliases: ["佐伯龙治"],
      epithet: "一开口像巷子里的风，一动手就见血",
      role: "源稚生身边最粗粝、也最像活人的那层质地",
      tags: ["忠诚", "粗粝", "执行局", "日本线"],
      hook: "乌鸦一张口，东京那条线就落回地上了。",
      summary:
        "乌鸦这种人一出来，东京那条线就有了地气。不是因为他多重要，而是因为他张嘴会骂，动手会狠，恶心起来也是真恶心。",
      verdict:
        "有他在，黑西装底下总还像活人。",
      lead:
        "你看见他，就会想起巷子口的风、黑西装上的灰和抽到一半的烟。别人负责把故事往高处抬，乌鸦负责把它拽回地上。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "他最先是以源稚生麾下的执行者进入故事的。黑西装、脏话、利索手脚，一眼看过去就是最标准的黑道干部。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "他和路明非没有多深的私情，可路明非正是通过他这种人，才看见日本分部不是抽象的体制。这里头有人会跑腿，会爆粗，会真心认主，也会对某些脏事露出最直接的厌恶。"
        }
      ],
    relations: ["源稚生", "夜叉", "樱", "路明非"],
      turning_points: [
        turning("小山隆造一役", "最粗、最硬、最吓人的那一面先出来，把执行局那股血腥味一下子立住。"),
        turning("对樱井明的态度", "他不是拿残忍当乐子的人。真正碰到让人作呕的东西时，他厌恶得比谁都直。"),
        turning("分部崩塌前后", "越到后面越看得出，他对源稚生不是单纯听命，而是真认这个人。")
      ],
      core_conflict:
        "他靠暴力秩序吃饭，也靠这套秩序护自己认的人。粗和忠在他身上是长在一起的，分不开。",
      why_it_matters:
        "没有乌鸦，东京那条线会干净得假。",
    refs: [
      "《黑月之潮（上）》樱井明相关章节",
      "《黑月之潮（中）》执行局行动段落",
      "《黑月之潮（下）》日本分部崩塌前后"
    ]
  }),
    profile({
      id: "yasha",
    tier: 2,
    rank: "11",
    mark: "夜",
    name: "夜叉",
    aliases: [],
      epithet: "像一脚踹开的门，响、硬，也不留余地",
      role: "源稚生麾下最暴烈也最外放的执行者",
    tags: ["暴烈", "执行", "黑道气", "日本线"],
      hook: "夜叉一出场，就像有人一脚踹开了门。",
      summary:
        "夜叉把暴力这件事写得很响。不是抽象的狠，是有口音、有火药味、走过来就能听见响动的那种狠。",
      verdict:
        "他把那条线最响、最硬的那股劲顶在了前面。",
      lead:
        "他像门被人一脚踹开时卷进来的风，粗，响，带股蛮劲。很多会被写飘的东西，到他这儿都砸回了地上。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "他最先以执行局打手和行动机器的姿态进入故事。话粗，手也粗，整个人都带着一股很重的黑道气。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "他和路明非的关系更像同场景共存。不是慢慢处出来的情分，而是让路明非亲眼看见：日本分部最脏、最重、最不讲究的那部分，往往就是由这种人扛着。"
        }
      ],
    relations: ["源稚生", "乌鸦", "樱", "路明非"],
      turning_points: [
        turning("小山隆造收尾", "极端暴烈的那一面先露出来，人物的声响一下子就立住了。"),
        turning("与乌鸦搭档", "两人一唱一和，残忍和滑稽竟然能同时成立。"),
        turning("执行局整体命运", "等大局崩坏，夜叉这种人的存在反而成了一种反证：忠诚并不一定保得住秩序。")
      ],
      core_conflict:
        "他把暴力做成了习惯，心里的忠诚却还停在很原始的地方。这样的人最容易跟着体系一起沉下去。",
      why_it_matters:
        "他让那条线的血和吵都有了温度。",
    refs: [
      "《黑月之潮（上）》樱井明相关章节",
      "《黑月之潮（中）》日本执行局行动段落"
    ]
  }),
    profile({
      id: "sakura",
    tier: 2,
    rank: "12",
    mark: "樱",
    name: "樱",
    aliases: ["矢吹樱"],
      epithet: "不大声，却一直站在场上的人",
      role: "源稚生身边的秘书、记录者和无声支点",
    tags: ["冷静", "记录", "秘书", "日本线"],
      hook: "很多人出刀，樱负责把碎掉的地方接住。",
      summary:
        "樱不抢戏，可很多摇摇欲坠的时候，都是她在后面把局接住。",
      verdict:
        "有她在后面，那条线才不至于散。",
      lead:
        "她不大声，不抢光，也不往前站着让人看。可越是这种人，越像梁。有人在前面砍，她在后面把档案、命令、线索和残局一点点拢起来。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "她最先以源稚生身边的秘书和后方大脑的一部分进入故事。冷静，迅速，很少浪费动作，也很少浪费一句话。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "她和路明非没有直接的感情线，可她在日本线里占着一个很重要的见证位。很多危机并不是靠一句豪言组织起来的，而是靠她这种人一点点调度、记录、响应，最后才没有散架。"
        }
      ],
    relations: ["源稚生", "乌鸦", "夜叉", "樱井明"],
      turning_points: [
        turning("樱井明档案检索", "她把执行局那套系统化的一面很稳地托了出来。"),
        turning("危机调度", "别人冲在前面时，她负责让后方不要先乱。"),
        turning("日本线整体崩坏", "越到后面越能看见，这种安静的人其实一直在替整个系统承压。")
      ],
      core_conflict:
        "她的难，是必须一直克制。比别人更安静，更有效，更像一枚钉子，才能留在那样的局里。",
      why_it_matters:
        "她让东京那条线不只剩刀、血和男人的誓言。",
    refs: [
      "《黑月之潮（上）》樱井明相关章节",
      "《黑月之潮（中）》日本执行局行动段落"
    ]
  }),
    profile({
      id: "genchime",
    tier: 3,
    rank: "13",
    mark: "稚",
    name: "源稚女 / 风间琉璃",
    aliases: ["风间琉璃", "猛鬼众龙王"],
      epithet: "美得像幻觉，也疼得像伤口的人",
      role: "日本线最完整、也最妖异的一面镜子",
    tags: ["兄弟", "分裂", "美与鬼", "日本线"],
      hook: "他一半像梦，一半像伤，合在一起就成了源稚女。",
      summary:
        "源稚女这条线一半艳，一半疼。艳到像戏梦，疼到像把伤口翻给人看。",
      verdict:
        "他让人明白，最残忍的不是死，是人还活着就被撕开了。",
      lead:
        "风间琉璃走进来时，像舞台灯突然打亮，整个人漂亮得不真实。可你越往后看，越知道那份美是悬在深井上面的。底下全是血、旧伤和被撕开的命。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "他最先不是以“源稚女”进入故事，而是以风间琉璃进入故事。传奇牛郎、歌舞伎天才、猛鬼众龙王，那个入口已经说明，他一开始就是被面具送到人面前的。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "他和路明非没有深到私情层面的关系，可路明非要真正看懂日本线，就绕不开他。看见源稚女，才看得清源稚生、绘梨衣，甚至看得清那整条线为什么会一步步坏成那个样子。"
        }
      ],
    relations: ["源稚生", "路明非", "绘梨衣", "赫尔佐格", "麻生真"],
      turning_points: [
        turning("高天原来访", "风间琉璃以一种近乎优雅过头的方式登场，美和危险一起被抬到了台面上。"),
        turning("歌舞伎与自白", "等他慢慢把源稚女、猛鬼众、王将和黑天鹅港的旧事翻出来，人物才真正从传奇变成了伤口。"),
        turning("兄弟对峙", "他越想靠近哥哥，命运就越把他们往彼此伤害的方向上推。")
      ],
      core_conflict:
        "他不是单纯在“人”和“鬼”之间摇摆，而是两边都真。风间琉璃太美，美得像给自己盖上的棺盖；源稚女又太疼，疼得像根本没长好就被拖出来见天日。",
      why_it_matters:
        "不看他，就看不懂源氏兄妹，也看不懂东京那条线为什么会那么美，又那么惨。",
    refs: [
      "《黑月之潮（中）》风间琉璃来访高天原",
      "《黑月之潮（中）》歌舞伎演出",
      "《黑月之潮（中）》源稚女自述三个故事"
    ]
  }),
  profile({
    id: "oldtan",
    tier: 3,
    rank: "14",
    mark: "唐",
    name: "老唐 / 诺顿",
    aliases: ["诺顿"],
    epithet: "先是朋友，后来成了敌人",
    role: "朋友先出现，敌人后揭面",
    tags: ["朋友", "悲剧反转", "失去", "龙王"],
      hook: "前面太像兄弟，后面才更疼。",
    summary:
      "老唐最狠的地方，是你来不及先把他当龙王。他先像朋友，像兄弟，像网线那头一个能陪你消磨晚上的人。",
      verdict:
        "从老唐开始，路明非就再也没法把敌人只当敌人。",
    lead:
      "那时候路明非还在等灰掉的头像，还在拿红点打星际。老唐不是命运派来的角色，他先是个活人，一个会陪你扯闲天、会在夜里回消息的人。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以网上认识的朋友、一起打发时间的人进入故事。那层关系没有什么宿命感，反而因为普通而显得很真。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "路明非和他的联系，靠的是一起闲扯、一起游戏、一起把无聊时间混过去。这种看似不重要的陪伴，反而最容易在人心里留下真实分量。"
      }
    ],
    relations: ["路明非", "青铜与火之王", "卡塞尔学院"],
    turning_points: [
      turning("网线那头的朋友", "这时候谁也不会想到，那是一段以后再也回不去的普通。"),
      turning("诺顿揭面", "朋友和龙王突然叠在同一个人身上，整个世界的黑白边界都跟着裂开。"),
      turning("青铜城诀别", "你熟悉的口气和一起打发时间的人都回不来了，只剩下命运强行写下的另一种身份。")
    ],
    core_conflict:
      "“人味”没有彻底消失，命运却非要把他写回龙王。这才是最残忍的地方。",
    why_it_matters:
      "从他开始，敌人这个词再也不干净了。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《火之晨曦》哥哥",
      "《火之晨曦》七宗罪"
    ]
  }),
  profile({
    id: "anjou",
    tier: 3,
    rank: "15",
    mark: "昂",
    name: "昂热",
    aliases: ["校长"],
    epithet: "给他开门的人",
    role: "开门者，也是把他推上战场的人",
    tags: ["敬重", "利用", "距离感", "校长"],
      hook: "门是他开的，刀也是他递的。",
    summary:
      "昂热不是把门温柔推开的人，他是把门打开以后，顺手把刀递给你的人。",
      verdict:
        "路明非敬他，也一直知道他真会把人送上赌桌。",
    lead:
      "他太优雅，也太冷。像一扇雕花的门，门后是新世界，也是血。路明非对他的敬意和戒备，从一开始就是拧在一起的。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以校长、旧时代英雄、学院核心权威进入故事。一出场就是那种你很难不被气场压住的人。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他和路明非的关系，既像伯乐，也像用人者。昂热确实看出了路明非身上的东西，但他从来不是那种只负责温柔托举的人。"
      }
    ],
    relations: ["路明非", "卡塞尔学院", "诺顿战争", "奥丁线"],
    turning_points: [
      turning("入学与认可", "他让路明非知道，世界里有人会认真看血统和可能性。"),
      turning("一次次任务推进", "越往后越看得出，他默认了这孩子也要被送进战争逻辑里。"),
      turning("旧时代秘密与学院政治", "当世界越来越复杂，昂热也越来越不像单纯校长，而更像那个优雅的操盘者。")
    ],
    core_conflict:
      "他既会识人，也真会用人。既像长辈，也真能把年轻人当筹码往前推。",
    why_it_matters:
      "没有他，路明非不会进来；正因为是他开的门，路明非后面的成长才从来没便宜过。",
    refs: [
      "《悼亡者之瞳》守夜人",
      "《黑月之潮》荆棘丛中的男孩",
      "《黑月之潮（下）》漆黑之日"
    ]
  }),
  profile({
    id: "xiami",
    tier: 3,
    rank: "16",
    mark: "夏",
    name: "夏弥",
    aliases: ["耶梦加得"],
    epithet: "笑着把世界变灰的人",
    role: "让“敌人也有人性”真正落地的人",
    tags: ["反转", "人性", "龙王", "楚子航线"],
      hook: "她一笑，原本清楚的黑白就开始发灰。",
    summary:
      "夏弥出现以后，很多黑白分明的东西一下子就脏了。",
      verdict:
        "见过她以后，再也没法拿一句“杀龙”把事情说完。",
    lead:
      "她笑的时候太像普通女孩了，会接梗，会耍赖，会把人逗得一愣。也正因为像，真相翻出来时才会那么狠。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以会在校园里笑、会接梗、会闹腾的女孩进入故事，进入方式非常“人”。这就是后来反转最伤的地方。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "她和路明非不是主线式私交，更像是通过楚子航那条线把影响传到路明非这里。可这种间接关系也很重，因为她改的是底层判断。"
      }
    ],
    relations: ["楚子航", "路明非", "耶梦加得", "龙王"],
    turning_points: [
      turning("校园状态", "先把她完全写成活生生的人，让后面的崩塌更完整。"),
      turning("身份揭面", "人和龙突然叠在一处，原本稳定的敌我判断被直接打穿。"),
      turning("死亡与余波", "她死后留下来的不是单次震动，而是一层长久的灰。")
    ],
    core_conflict:
      "她不是“人性”和“龙性”二选一的角色，两样东西都长在她身上。越像人，越难动手；越记得她是龙，越没法不难过。",
    why_it_matters:
      "见过她以后，怪物和人之间那条线就再也画不直了。",
    refs: [
      "《悼亡者之瞳》防火防盗防师兄",
      "《悼亡者之瞳》迷宫 / 耶梦加得"
    ]
  }),
  profile({
    id: "koeru",
    tier: 3,
    rank: "17",
    mark: "越",
    name: "上杉越",
    aliases: ["拉面师傅", "末代皇"],
    epithet: "迟来的老狮子",
    role: "日本线里短暂而明亮的父辈反证",
    tags: ["父辈感", "担当", "烟火气", "日本线"],
      hook: "上杉越一出来，东京忽然就有了烟火气。",
    summary:
      "上杉越像东京那条线里一碗很热的面，端上来时你才发现自己早就饿了。",
      verdict:
        "他来得很晚，却把“父亲”两个字短暂地拨回了人间。",
    lead:
      "他嘴硬，狼狈，还带点晚年人的不体面。可真站起来时又像头老狮子，叫人一下子明白父辈也不全是冷的。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以拉面师傅、失踪的旧时代人物、看起来跟大叙事已经脱节的老人进入故事。入口很烟火。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他和路明非的关系称不上极深，但他们之间有一种很特别的松弛感。一起吃面、一起说话、看一个老男人重新把责任扛回肩上，这个过程很有分量。"
      }
    ],
    relations: ["路明非", "绘梨衣", "源稚生", "源稚女"],
    turning_points: [
      turning("拉面馆相识", "先把人物从神话、血统和秘史里拉回烟火地面。"),
      turning("身世揭开", "一旦知道他是谁，这点烟火气立刻带上了巨大反差。"),
      turning("最后站回去", "他重新承担的那一刻，让“父亲”两个字短暂地有了别的解释。")
    ],
    core_conflict:
      "他知道自己来得太晚，很多事已经补不上。可越是来晚的人，最后那点站回去的力气就越重。",
    why_it_matters:
      "他给“父亲”两个字留了一个不一样的样子。",
    refs: [
      "《黑月之潮（下）》末代皇帝&最后一个克格勃",
      "《黑月之潮（下）》漆黑之日"
    ]
  }),
  profile({
    id: "ensi",
    tier: 3,
    rank: "18",
    mark: "曦",
    name: "苏恩曦",
    aliases: ["老板娘"],
    epithet: "坐在账本后面的人",
    role: "幕后操盘者，理性到近乎无情",
    tags: ["计算", "幕僚", "老板娘", "路鸣泽体系"],
      hook: "很多人只看见奇迹，苏恩曦负责记账。",
    summary:
      "苏恩曦一出手，就让人知道奇迹不是天上掉下来的。",
      verdict:
        "她在提醒你，所有好运背后都有人算过。",
    lead:
      "她看着总是平平静静，像什么都能算。别人看见的是巧合、好运、转机，她看见的是成本、调度和落在哪一页上的账。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以路鸣泽体系里的后方操盘者、资金与信息枢纽进入故事。她就像一套看不见的基础设施。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "她和路明非的关系不是情感层面建立起来的，而是通过一次次局面反转、一次次看似无缘无故的及时支援，让路明非慢慢意识到：后面一直有人在算。"
      }
    ],
    relations: ["路明非", "路鸣泽", "酒德麻衣", "零"],
    turning_points: [
      turning("作为老板娘显形", "让路鸣泽那一边第一次有了清晰的后方形象。"),
      turning("多线调度", "越往后越看得出，她不是随便出钱出力，而是在维护一整个复杂系统。"),
      turning("对奇迹的定价", "她把很多本来会被看成宿命或好运的东西，重新解释成了计算结果。")
    ],
    core_conflict:
      "她太会用理性处理一切，于是偶尔漏出来的那点人情味才会显得特别真。",
    why_it_matters:
      "她让路鸣泽那边的世界不只剩命运，还有非常现实的算盘声。",
    refs: [
      "《黑月之潮（中）》老板",
      "《黑月之潮（中）》老板娘",
      "《黑月之潮（下）》相关幕后段落"
    ]
  }),
    profile({
      id: "lulincheng",
    tier: 3,
    rank: "19",
    mark: "父",
    name: "路麟城",
    aliases: [],
      epithet: "总把更大的事摆在前面的父亲",
      role: "传奇血裔、缺席父亲、把家留在远处的人",
      tags: ["父亲", "缺席", "S级父母", "谜"],
      hook: "轮到家里的时候，他总像还有更大的事要先做。",
      summary:
        "路麟城最伤人的不是不爱，而是总让人觉得，等他把更大的事做完，才会轮到这个家。可很多孩子，就是在这种“等一等”里慢慢长大的。",
      verdict:
        "他让路明非很早就懂了，有些父亲会爱你，但不会先顾你。",
      lead:
        "路明非说起父母时，总像在说两封从远方寄来的信。信里有温度，人却不在。等后面的线索慢慢浮出来，轻重才分开：乔薇尼的爱越来越清楚，路麟城却始终像站在更大的棋盘前面。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "他最先是以不在场的父亲、S级传奇血裔、身世谜团的一部分进入故事的。大家都知道他厉害，可路明非能抓住的，很多时候只有名字和传闻。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "这段父子关系几乎不是靠一起生活建立的，而是靠汇款、书信、零碎传闻和后来学院档案一点点拼出来的。路明非知道自己有父亲，可很难从这个人身上得到真正的父亲感。"
        }
      ],
      relations: ["路明非", "乔薇尼", "昂热", "秘党旧档案"],
      turning_points: [
        turning("信尾和抚养费", "父亲这个身份先以最抽象、最不碰生活的方式存在。"),
        turning("学院档案揭示", "路麟城被重新介绍成传奇人物，反而把“父亲”这件事推得更远。"),
        turning("后续线索浮出", "越到后面越能看出，这个人在感情上不是空白，而是长期把大局摆在了前面。")
      ],
      core_conflict:
        "他也许真的在做很大的事，可“你父亲很伟大”和“你父亲不在家”对一个孩子来说，永远不是一句话。",
      why_it_matters:
        "路明非那种“我是不是可以先放一放”的底色，和路麟城脱不开。最难过的不是不爱，是永远轮不到。",
      refs: [
        "《火之晨曦》卡塞尔之门相关家书",
        "《黑月之潮》路明非谈父母不在场",
        "《奥丁之渊》学院高层讨论路明非父母",
        "后续篇章父母线相关线索"
      ]
    }),
    profile({
      id: "giovanna",
    tier: 3,
    rank: "20",
    mark: "母",
    name: "乔薇尼",
    aliases: [],
      epithet: "爱是真的，只是人总隔着很远",
      role: "缺席的母亲、温柔的书信、后来越来越清楚的爱",
      tags: ["母亲", "缺席", "书信", "温柔"],
      hook: "她不是不爱，只是那份爱总隔着很远。",
      summary:
        "乔薇尼这条线越往后看，越不能只写缺席。她是爱路明非的，这点越来越清楚；可这份爱总是隔着水、隔着路、隔着很多没法讲明白的事。",
      verdict:
        "她把“母亲”这个词留得很暖，也留得很空。",
      lead:
        "她比路麟城更容易让人心软，因为她的柔软一直都在。只是那份柔软大多落在信里、叮嘱里、别人转述的话里，很少真正落回儿子的日常。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "她最先是以书信、叮嘱、温柔措辞和传说中的精英母亲进入故事的。在语言里，她几乎一直是体面的，也一直是会爱的。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "她和路明非的关系，并不是靠在场建立的，而是靠路明非从信、抚养费、别人转述的话里，一点点把母亲这个形象想象出来的。这种关系从一开始就带着空缺。"
        }
      ],
      relations: ["路明非", "路麟城", "叔叔婶婶", "学院旧档案"],
      turning_points: [
        turning("家书与转达", "文字里的温柔，和现实里的缺席，一开始就并排站着。"),
        turning("成为亲戚比较对象", "乔薇尼在婶婶眼里像巨大的阴影，在路明非那里却更像一个隔得太远的名字。"),
        turning("后续线索显形", "越到后面越能看出，母亲这条线不只是温柔，她对路明非的爱其实一直都在，只是一直被更复杂的事隔开。")
      ],
      core_conflict:
        "爱和空位在她身上是并排站着的。越温柔，那个空位反而越明显。",
      why_it_matters:
        "她把“被爱”这件事留得很暖，也留得很不稳。你知道有人爱你，可你伸手的时候总碰不到。",
      refs: [
        "《火之晨曦》卡塞尔之门相关家书",
        "《黑月之潮》路明非谈父母不在场",
        "《奥丁之渊》学院高层讨论路明非父母",
        "后续篇章父母线相关线索"
      ]
    }),
    profile({
      id: "asoumakoto",
    tier: 3,
    rank: "21",
    mark: "真",
    name: "麻生真",
    aliases: [],
      epithet: "不在风暴中心，却最能让人感觉到疼的普通人",
      role: "日本线里普通人世界留下来的那点亮色",
      tags: ["普通人", "日本线", "脆弱", "暖光"],
      hook: "她属于下班电车和店里灯光，所以才更让人难受。",
      summary:
        "麻生真一出来，东京就不再只属于龙、家族和阴谋了。她把电车、账本、店里灯光和普通人的喘气声都带了进来。",
      verdict:
        "她提醒人，风暴砸下来的时候，先碎的往往是普通人的日子。",
      lead:
        "她不是设定，也不是传奇。她只是一个想攒钱、想上学、会怕也会发抖的普通女孩。正因为太普通，风暴压到她身上时，人才会真觉得疼。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "她最先以玩具店店员、被黑帮勒索的普通女孩进入故事。没有传奇出身，也不靠血统，入口现实得几乎有点发酸。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "她和路明非没有核心私人关系，可她和日本线那些风暴之间的关系非常直接：她就是会被那套世界碾到的人。对路明非这样已经被卷进龙族战争的人来说，她的存在会提醒他，这个世界不只有怪物和英雄。"
        }
      ],
    relations: ["日本线普通人世界", "恺撒", "樱", "暴走族"],
      turning_points: [
        turning("玩具店被勒索", "她先带着最普通的现实困境出现，把整条线一下子拽回街面。"),
        turning("与高天原相关场景", "她让这条线短暂生出一种错觉：如果这只是普通青春故事，也许日子是能过下去的。"),
        turning("危险场面中的惊惶", "她的惊惶和脆弱，恰恰反证了日本线后面的局势有多不像人过的日子。")
      ],
      core_conflict:
        "她的命太小，小到像不该写进大叙事里。可越是这样，越能看出大叙事落下来时，先碎的往往就是这种日子。",
      why_it_matters:
        "没有她，东京会只剩猎奇和宏大；有了她，那条线才真正有了会疼的地方。",
    refs: [
      "《黑月之潮（中）》玩具店相关章节",
      "《黑月之潮（下）》高天原相关段落",
      "《黑月之潮（下）》麻生真在危险场面中的惊惶"
    ]
  }),
  profile({
    id: "chenwenwen",
    tier: 4,
    rank: "22",
    mark: "陈",
    name: "陈雯雯",
    aliases: [],
    epithet: "少年时候那场旧梦",
    role: "少年白月光，也是普通人生幻想",
    tags: ["青春期", "单向喜欢", "旧梦", "白月光"],
      hook: "提起她，连带着整段灰扑扑的青春都回来了。",
    summary:
      "陈雯雯不是后来最重的人，可她牵着路明非最早那段灰扑扑的少年心事。",
      verdict:
        "她不是最深的伤，却装着最早那场普通人生的梦。",
    lead:
      "放学、文学社、短信、请客、告白失败，很多很旧很轻的东西都绕着她打转。她后来剩下多少没那么重要，重要的是那时候路明非几乎把普通人生的梦都系在她身上。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以同学、文学社女孩、路明非青春期里最亮的那个目标进入故事。入口非常普通，也正因为普通才疼。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他们的关系其实不复杂，大多数时候就是路明非在默默喜欢、默默替她做事、默默把自己放得很低。这种单向关系的分量，恰恰来自持续时间和青春滤镜。"
      }
    ],
    relations: ["路明非", "赵孟华", "苏晓樯", "文学社"],
    turning_points: [
      turning("文学社日常", "喜欢发生得很慢，却把整个青春期都染上了颜色。"),
      turning("饭局与告白失败", "最普通的屈辱，往往比真正的大场面更早把人磨低。"),
      turning("后来的重逢感", "等路明非走远，她更像一张旧照片，而不是仍能改变现在的人。")
    ],
    core_conflict:
      "她本人并不复杂，复杂的是路明非往她身上放的东西太多了：体面、被喜欢的可能、普通生活、青春期里那点不肯承认的盼头。",
    why_it_matters:
      "她像一张旧照片，照片里装着的不是一个女孩，而是那段再也回不去的普通日子。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《悼亡者之瞳》同学少年都不贱",
      "《奥丁之渊》恰同学少年"
    ]
  }),
  profile({
    id: "suxiaoqian",
    tier: 4,
    rank: "23",
    mark: "苏",
    name: "苏晓樯",
    aliases: [],
    epithet: "本来可能走近的另一条线",
    role: "如果没被卡塞尔带走的另一条人生参照",
    tags: ["错位", "重新理解", "现实世界", "另一条线"],
      hook: "她总把人拉回那个“本来还能过下去”的假设里。",
    summary:
      "苏晓樯这条线最值钱的地方，是她让“如果门没开”这句话有了具体的脸。",
      verdict:
        "她在提醒你，路明非不是生来就属于这一边的。",
    lead:
      "她不像诺诺那样带命，也不像绘梨衣那样带毁灭。她更像原本还有机会继续往下过的一条普通路线，所以每次出现都像在把路明非往旧世界那边拽一下。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "她最先以同学、会顶嘴也会看不惯路明非的女孩进入故事。入口很现实，没有命运滤镜。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "她和路明非的关系，是从互相误解、互相看不顺眼的校园气里长出来的。正因为不是一下就浪漫，所以后来再看才有“另一种人生可能”的分量。"
      }
    ],
    relations: ["路明非", "陈雯雯", "赵孟华", "现实世界"],
    turning_points: [
      turning("校园时期", "关系里更多是错位和不服气，而不是理想化。"),
      turning("再相见", "成年之后再见面，反而更能看出当年没说透的东西。"),
      turning("奥丁线前后", "她的存在把路明非从龙族世界短暂拉回普通人的参照系。")
    ],
    core_conflict:
      "她的遗憾不是史诗式的，而是现实式的：明明差一点就能走成另一种人生，偏偏门一开，人就被带走了。",
    why_it_matters:
      "没有她，路明非的命运感会轻很多。因为总得有人替那个“本来”站在那里。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《奥丁之渊》苏晓樯的夏季攻略"
    ]
  }),
  profile({
    id: "uncleAunt",
    tier: 4,
    rank: "24",
    mark: "家",
    name: "叔叔婶婶",
    aliases: ["监护家庭"],
    epithet: "最日常、也最长久的刺",
    role: "日常轻慢构成的长期伤口",
    tags: ["被比较", "被使唤", "低自我评价", "日常伤"],
      hook: "他们不是反派，只是天天都在把你往低处放。",
    summary:
      "叔叔婶婶这种伤，不是一下扎进去的，是一天一天磨出来的。",
      verdict:
        "少年人的怯，很多就是这样一天天磨出来的。",
    lead:
      "买东西、被使唤、拿来比较、默认该多让着些，这些都不是大事。可路明非后面很多怯和先把自己放低的习惯，恰恰就是这些小事一点点磨出来的。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他们最先以监护人、日常生活的上位者、家里那种理所当然可以差遣路明非的人进入故事。没有大反派戏份，只有无穷无尽的日常。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他们和路明非的关系不是单一一次伤害，而是长期结构性的轻慢。最糟糕的不是一句话，而是这种话天天都在，久了以后人会默认自己就该站在边上。"
      }
    ],
    relations: ["路明非", "路鸣泽", "乔薇尼", "旧家庭结构"],
    turning_points: [
      turning("长期寄养", "关系一开始就带着“不是自己亲生孩子”的微妙位置。"),
      turning("被比较和被使唤", "一桩桩小事把自我评价磨低。"),
      turning("后来再回望", "等路明非见过大场面，这层记忆仍会把他拉回桌边最不起眼的位置。")
    ],
    core_conflict:
      "他们未必觉得自己多坏，可普通俗人的轻慢一旦变成日常，也一样会在一个孩子身上留下很深的痕。",
    why_it_matters:
      "不把这层旧日子写清楚，后面很多自嘲、后退和不敢要，都像没来由。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《黑月之潮（下）》家庭晚宴"
    ]
  }),
  profile({
    id: "zhaomenghua",
    tier: 4,
    rank: "25",
    mark: "赵",
    name: "赵孟华",
    aliases: [],
    epithet: "少年时最难堪的符号",
    role: "青春期屈辱和嫉妒的象征",
    tags: ["嫉妒", "羞辱", "旧伤口", "竞争"],
      hook: "他总站在路明非最想体面、却体面不了的时候。",
    summary:
      "赵孟华早就不是最重要的人了，可那种“你想要的东西别人轻轻松松就拿走了”的感觉还在。",
      verdict:
        "走远以后，人不重要了，难堪还记着。",
    lead:
      "他最刺人的地方不是强，而是总站在路明非最想体面、却偏偏体面不了的地方。少年人的难堪一旦有了这么个具体人，就会记很久。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "他最先以同学、陈雯雯周边更合适的人、那种看起来什么都更顺的人进入故事。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "他和路明非的关系并不深，甚至未必算真正意义上的宿敌。可青春期里这种不深却总能刺到你的角色，反而特别容易留下符号意义。"
      }
    ],
    relations: ["路明非", "陈雯雯", "文学社", "青春期屈辱"],
    turning_points: [
      turning("文学社与饭局", "最普通的比较和失面子，已经足够把人扎痛。"),
      turning("被拿来做参照", "赵孟华这个人慢慢变成了“别人不费力就能拿走你想要的东西”的象征。"),
      turning("后来不再重要", "人本人褪色了，符号却留了下来。")
    ],
    core_conflict:
      "他没有什么宏大矛盾，恰恰因为庸常，才像很多人青春里都遇见过的那颗钉子。",
    why_it_matters:
      "后来敌人会越来越大，可在那之前，人总得先学会咽下那些没法跟别人讲明白的小丢脸。",
    refs: [
      "《火之晨曦》卡塞尔之门",
      "《悼亡者之瞳》同学少年都不贱"
    ]
  }),
    profile({
      id: "herzog",
    tier: 5,
    rank: "26",
    mark: "赫",
    name: "赫尔佐格（王将 / 橘政宗）",
    aliases: ["王将", "橘政宗", "赫尔佐格"],
      epithet: "一个人，三张脸，三张脸都不做人",
      role: "王将是施暴者，橘政宗是伪父，赫尔佐格是把一切收拢的人",
    tags: ["三重身份", "伪装", "操控", "总源头"],
      hook: "不是三个人，是一个人把自己拆成了三张脏脸。",
      summary:
        "把赫尔佐格拆开看，总像三段不同的坏。可把三张脸叠起来，才知道那股恶有多耐心，又有多脏。",
      verdict:
        "他把日本线里那些原本还能叫温柔和希望的东西，一点点做脏了。",
      lead:
        "王将像实验台旁边的鬼，橘政宗像站在光里的父亲，赫尔佐格则像最后才把底牌翻开的那只手。可这三样东西偏偏是一个人。最可怕的不是狠，是他肯慢慢来。",
      steps: [
        {
          title: DOSSIER_SECTION_TITLES[0],
          content:
            "他从来不是以一个名字进入故事的。王将先把最赤裸的恶立住，橘政宗再把最像秩序和父权的那层假面戴好，最后赫尔佐格作为真身，把前面两张脸都收成工具。"
        },
        {
          title: DOSSIER_SECTION_TITLES[1],
          content:
            "他和路明非之间不是私人恩怨，而是他对绘梨衣、源稚生、源稚女、蛇岐八家和白王线的系统性毁坏，最后都集中落成了路明非面前的一笔总账。路明非恨的不是某个代号，而是这个完整的人。"
        }
      ],
    relations: ["路明非", "绘梨衣", "源稚生", "源稚女", "蛇岐八家", "白王线"],
      turning_points: [
        turning("王将阶段", "最赤裸的实验恶先出来，把“人只是材料”这句话做到了极致。"),
        turning("橘政宗阶段", "他开始站进光里骗人，把父亲、领袖和秩序这几个词都用脏。"),
        turning("赫尔佐格真身", "等真身露出来，前面所有恶意都被收成了同一个人的手笔。")
      ],
      core_conflict:
        "他不是会在善恶之间犹豫的人。他从根上就不把人当人，只当材料、容器和步骤。没有同情心的人一旦又聪明、又耐心，恶就会变得像工序。",
      why_it_matters:
        "只有把三张脸合起来，才看得清他在东京那条线里的位置：不是反派之一，而是把几乎所有温柔都拖脏了的总源头。",
    refs: [
      "《黑月之潮（下）》刺王杀驾之夜",
      "《黑月之潮（下）》风与潮之夜（II）",
      "《黑月之潮（下）》小丑",
      "《黑月之潮（下）》天谴"
    ]
  }),
  profile({
    id: "odin",
    tier: 5,
    rank: "27",
    mark: "奥",
    name: "奥丁",
    aliases: [],
    epithet: "一直压在头顶的黑影",
    role: "命运黑影与父辈创伤的总和",
    tags: ["宿敌", "失去", "代价", "高架雨夜"],
      hook: "它不像敌人，更像一场一直压在头顶的坏天气。",
    summary:
      "奥丁不像一个会说话的敌人，更像一场一直压在高架桥上空的雨。",
      verdict:
        "只要它还在，很多账就永远算不完。",
    lead:
      "暴雨、高架路、黄金瞳、父亲的死、师兄的失踪，这些东西一路纠缠，最后全缠成了它的影子。它最可怕的不是力量，是它总把人最私人的那层疼拖出来一起结算。",
    steps: [
      {
        title: DOSSIER_SECTION_TITLES[0],
        content:
          "它最先不是以“角色”进入故事，而是以意象进入故事：雨夜、高架、尼伯龙根、黄金瞳、死亡和无法解释的压迫感。"
      },
      {
        title: DOSSIER_SECTION_TITLES[1],
        content:
          "它和路明非的关系，建立在一次次逼近式的失去里。它不像某个人那样能对话，却总能精准踩中路明非最怕来不及的那部分。"
      }
    ],
    relations: ["路明非", "楚子航", "楚天骄", "尼伯龙根"],
    turning_points: [
      turning("雨落狂流", "它先以压迫性的场景和记忆进入人物命运。"),
      turning("父辈与高架路", "奥丁开始和“父亲之死”这类私人创伤绑在一起。"),
      turning("奥丁之渊", "等到师兄和遗忘都被拖进来，它已经彻底变成了命运黑影。")
    ],
    core_conflict:
      "它逼人把感情和代价同时摆到天平上。你想保谁，就得先想自己还能赔什么。",
    why_it_matters:
      "只要奥丁还在，路明非就没法把成长当成热血升级。因为每撞上它一次，几乎都要再承认一点来不及。",
    refs: [
      "《悼亡者之瞳》雨落狂流之暗",
      "《奥丁之渊》尼伯龙根之门",
      "《奥丁之渊》第十四章 / 第十五章"
    ]
  })
];

const normalizedCharacterProfiles = characterProfiles.map(normalizeCharacterProfile);

const charactersById = Object.fromEntries(
  normalizedCharacterProfiles.map((item) => [item.id, { ...item, ...(characterImageMap[item.id] ?? {}) }])
);

const sectionBlueprints = [
  {
    tier: 1,
    nav: "核心",
    title: "真正把他往前推的人",
    description:
      "到这一层，已经不是谁喜欢谁的问题了。是从这里开始，他愿意赔进去的东西变了。",
    ids: ["erii", "nono", "mingze", "zihang"]
  },
  {
    tier: 2,
    nav: "同盟",
    title: "能一起扛事的人",
    description:
      "平时未必最会说话，真到塌天的时候，反而是这几个人会回头。",
    ids: ["chisei", "finger", "caesar", "zero", "mai", "crow", "yasha", "sakura"]
  },
  {
    tier: 3,
    nav: "复杂",
    title: "看见他们，就像看见另一种命",
    description:
      "这一层最难讲，不是亲不是仇，是照面之后，心里会慢慢发沉。",
    ids: ["genchime", "oldtan", "anjou", "xiami", "koeru", "ensi", "lulincheng", "giovanna", "asoumakoto"]
  },
  {
    tier: 4,
    nav: "旧伤",
    title: "那些旧日子留下的伤",
    description:
      "没有什么惊天动地的大事，都是些小事。可人往往就是被这些小事慢慢磨成现在这个样子的。",
    ids: ["chenwenwen", "suxiaoqian", "uncleAunt", "zhaomenghua"]
  },
  {
    tier: 5,
    nav: "宿敌",
    title: "让他再也没法算了的人",
    description:
      "真正让人过不去的，从来不只是坏，而是它们把你本来还能有的东西也一并拿走了。",
    ids: ["herzog", "odin"]
  }
];

const featuredCharacters = featuredIds.map((id) => charactersById[id]);

const sections = sectionBlueprints.map((section) => ({
  ...section,
  people: section.ids.map((id) => charactersById[id]).filter(Boolean)
}));

const totalCharacterCount = sections.reduce((sum, section) => sum + section.people.length, 0);

const content = document.querySelector("#content");
const nav = document.querySelector("#tier-nav");
const stack = document.createElement("div");
stack.className = "content-stack";
content.appendChild(stack);

const dossierOverlay = document.querySelector("#dossier-overlay");
const dossierPanel = document.querySelector("#dossier-panel");
const dossierContent = document.querySelector("#dossier-content");
let activeDossierId = null;
let lastFocusedElement = null;

setHeroStats();
renderPage();
setupActiveNav();
setupDossierEvents();
syncDossierWithHash();

function setHeroStats() {
  const tierCount = document.querySelector("#stat-tier-count");
  const characterCount = document.querySelector("#stat-character-count");
  const featuredCount = document.querySelector("#stat-featured-count");

  if (tierCount) tierCount.textContent = String(sectionBlueprints.length);
  if (characterCount) characterCount.textContent = String(totalCharacterCount);
  if (featuredCount) featuredCount.textContent = String(featuredIds.length);
}

function renderPage() {
  nav.innerHTML = sections
    .map(
      ({ tier, nav: label }) => `
        <a class="nav-pill" data-tier="${tier}" href="#tier-${tier}">
          T${tier}
          <span>${label}</span>
        </a>
      `
    )
    .join("");

  stack.appendChild(renderAtlas());
  stack.appendChild(renderFeaturedStage());
  stack.appendChild(renderTimeline());

  sections.forEach((section) => {
    stack.appendChild(renderSection(section));

    quotes
      .filter((item) => item.afterTier === section.tier)
      .forEach((item) => stack.appendChild(renderQuote(item)));
  });

  stack.appendChild(renderCoda(coda));
}

function renderAtlas() {
  const protagonist = {
    name: "路明非",
    mark: "路",
    ...characterImageMap.mingfei
  };

    const metrics = [
      {
        value: String(totalCharacterCount),
        label: "关系节点",
        note: "该留下的人都在这儿了，少一个都不对。"
      },
      {
        value: String(sectionBlueprints.length),
        label: "情感层级",
        note: "越往上越不是喜欢，更像改命。"
      },
      {
        value: String(featuredIds.length),
        label: "决定性支点",
        note: "这三个人，几乎把他的心和命分着拿走了。"
      }
    ];

  const section = document.createElement("section");
  section.className = "atlas-section";
  section.innerHTML = `
    <div class="atlas-head">
      <p class="atlas-kicker">关系总览</p>
      <h2>${atlasOverview.title}</h2>
      <p>${atlasOverview.description}</p>
    </div>
    <div class="atlas-board">
      <article class="atlas-main">
        <div class="atlas-main-top">
          ${renderAvatarMedia(protagonist, "atlas-avatar", { interactive: false })}
          <div>
            <strong>中心人物</strong>
            <h3>路明非</h3>
          </div>
        </div>
        <p>${atlasOverview.summary}</p>
        <div class="atlas-metrics">
          ${metrics
            .map(
              (item) => `
                <div class="metric-box">
                  <strong>${item.value}</strong>
                  <span>${item.label}</span>
                  <span>${item.note}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <div class="atlas-clusters">
        ${atlasOverview.clusters.map((cluster) => renderCluster(cluster)).join("")}
      </div>
    </div>
  `;
  return section;
}

function renderCluster(cluster) {
  return `
    <article class="atlas-cluster" data-accent="${cluster.accent}">
      <div class="cluster-title">
        <div>
          <strong>${cluster.title}</strong>
          <p class="cluster-copy">${cluster.subtitle}</p>
        </div>
      </div>
      <p class="cluster-copy">${cluster.copy}</p>
      <div class="cluster-list">
        ${cluster.nodes
          .map(
            (node) => `
              <div class="cluster-node">
                <strong>${node.name}</strong>
                <span>${node.note}</span>
              </div>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}

function renderFeaturedStage() {
  const section = document.createElement("section");
  section.className = "featured-stage";
  section.innerHTML = `
      <div class="featured-head">
        <p class="featured-kicker">核心海报</p>
        <h2>三位真正改命的人</h2>
        <p>首页只留一句话。真正的分量都在档案里：他怎么出场，怎么靠近路明非，又怎么在很久以后还留在那里。点头像进去看。</p>
      </div>
    <div class="featured-grid">
      ${featuredCharacters.map((person) => renderPoster(person)).join("")}
    </div>
    <div class="reading-grid">
      ${readingKeys
        .map(
          (item) => `
            <article class="reading-card">
              <strong>${item.title}</strong>
              <p>${item.text}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
  return section;
}

function renderPoster(person) {
  const accent = String(featuredIds.indexOf(person.id) + 1);
  return `
    <article class="poster-card" data-accent="${accent}">
      <div class="poster-visual" data-accent="${accent}">
        <span class="visual-label">TOP</span>
        ${renderAvatarMedia(person, "poster-avatar")}
        <p class="poster-hook">${person.hook}</p>
      </div>
      <div class="poster-body">
        <p class="poster-no">Top ${person.rank}</p>
        <h3 class="poster-name">${person.name}</h3>
        <p class="poster-epithet">${person.epithet}</p>
        <p class="poster-role">${person.role}</p>
        <p class="poster-copy">${person.summary}</p>
        <p class="poster-hit">${person.verdict}</p>
        <p class="detail-hint">点头像看完整人物档案</p>
      </div>
    </article>
  `;
}

function renderTimeline() {
  const section = document.createElement("section");
  section.className = "timeline-section";
  section.innerHTML = `
    <div class="timeline-head">
      <p class="timeline-kicker">关系时间线</p>
      <h2>有些名字，不是忽然变重的</h2>
      <p>时间往前走的时候，很多事看着都很平常。一场雨，一封信，一次请客，一趟东京夜游。等走远了再回头看，才知道心里的底色就是在那些时候一点点换掉的。</p>
    </div>
    <div class="timeline-track">
      ${timelineMilestones
        .map(
          (item) => `
            <article class="timeline-card">
              <p class="timeline-year">${item.label}</p>
              <strong>${item.title}</strong>
              <p>${item.text}</p>
              <div class="timeline-tags">
                ${item.tags.map((tag) => `<span class="mini-pill">${tag}</span>`).join("")}
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
  return section;
}

function renderSection(section) {
  const [lead, ...rest] = section.people;
  const article = document.createElement("section");
  article.className = "tier-section";
  article.id = `tier-${section.tier}`;
  article.dataset.tier = section.tier;

  article.innerHTML = `
    <header class="tier-heading">
      <p class="section-kicker">Tier ${section.tier}</p>
      <h2>${section.title}</h2>
      <p class="section-description">${section.description}</p>
    </header>
    ${renderSpotlight(lead, section.tier)}
    ${
      rest.length
        ? `
          <div class="person-grid">
            ${rest.map((person) => renderPerson(person, section.tier)).join("")}
          </div>
        `
        : ""
    }
  `;

  return article;
}

function renderSpotlight(person, tier) {
  return `
    <article class="spotlight-card" data-tier="${tier}">
      <div class="spotlight-visual" data-tier="${tier}">
        <span class="visual-label">TOP</span>
        ${renderAvatarMedia(person, "spotlight-avatar")}
        <p class="spotlight-quote">${person.hook}</p>
      </div>
      <div class="spotlight-body">
        <div class="spotlight-heading">
          <div>
            <p class="person-no">人物 ${person.rank}</p>
            <h3 class="person-name">${person.name}</h3>
            <p class="person-epithet">${person.epithet}</p>
            <p class="person-role">${person.role}</p>
          </div>
        </div>
        <div class="chip-row">
          ${person.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
        </div>
        <p class="spotlight-copy">${person.summary}</p>
        <p class="detail-hint">点头像看完整人物档案</p>
        <div class="spotlight-divider"></div>
        <p class="spotlight-highlight">${person.verdict}</p>
        <div class="evidence-row">
          ${person.refs.slice(0, 3).map((ref) => `<span class="evidence-pill">${ref}</span>`).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderPerson(person, tier) {
  return `
    <article class="person-card" data-tier="${tier}">
      <div class="person-top">
        ${renderAvatarMedia(person, "avatar")}
        <div>
          <p class="person-no">人物 ${person.rank}</p>
          <h3 class="person-name">${person.name}</h3>
          <p class="person-epithet">${person.epithet}</p>
          <p class="person-role">${person.role}</p>
        </div>
      </div>
      <div class="chip-row">
        ${person.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
      </div>
      <p class="person-lead">${person.hook}</p>
      <p class="person-copy person-summary">${person.summary}</p>
      <p class="detail-hint">点头像看完整人物档案</p>
      <p class="person-highlight">${person.verdict}</p>
      <p class="person-source">${person.refs.slice(0, 2).join(" / ")}</p>
    </article>
  `;
}

function renderAvatarMedia(person, className, options = {}) {
  const interactive = options.interactive !== false && person.id && charactersById[person.id];
  const openLabel = `查看${person.name}完整人物档案`;
  const tierAttr = person.tier ? ` data-tier="${person.tier}"` : "";
  const imageStyles = [];

  if (person.position) {
    imageStyles.push(`object-position:${person.position}`);
  }

  if (person.fit) {
    imageStyles.push(`object-fit:${person.fit}`);
  }

  const imageStyleAttr = imageStyles.length ? ` style="${imageStyles.join(";")}"` : "";

  if (person.src) {
    if (interactive) {
      return `
        <button class="${className} avatar-shell avatar-trigger" type="button" data-character-id="${person.id}" aria-label="${openLabel}"${tierAttr}>
          <img class="avatar-image" src="${person.src}" alt="${person.name} 动漫形象" loading="lazy" referrerpolicy="no-referrer"${imageStyleAttr} />
        </button>
      `;
    }

    return `
      <div class="${className} avatar-shell"${tierAttr}>
        <img class="avatar-image" src="${person.src}" alt="${person.name} 动漫形象" loading="lazy" referrerpolicy="no-referrer"${imageStyleAttr} />
      </div>
    `;
  }

  if (interactive) {
    return `
      <button class="${className} avatar-shell avatar-fallback avatar-trigger" type="button" data-character-id="${person.id}" aria-label="${openLabel}"${tierAttr}>
        <span>${person.mark ?? person.name?.slice(0, 1) ?? "人"}</span>
      </button>
    `;
  }

  return `
    <div class="${className} avatar-shell avatar-fallback"${tierAttr}>
      <span>${person.mark ?? person.name?.slice(0, 1) ?? "人"}</span>
    </div>
  `;
}

function renderQuote(quote) {
  const figure = document.createElement("figure");
  figure.className = "quote-block";
  figure.innerHTML = `
    <blockquote>${quote.text}</blockquote>
    <figcaption>${quote.author}</figcaption>
  `;
  return figure;
}

function renderCoda(item) {
  const section = document.createElement("section");
  section.className = "coda-card";
  section.innerHTML = `
    <h2>${item.title}</h2>
    <p>${item.text}</p>
  `;
  return section;
}

function renderDossier(person) {
  const aliasLine = person.aliases.length
    ? `<p class="dossier-aliases">别名 / 身份：${person.aliases.join(" / ")}</p>`
    : "";
  const sourceLink = person.page
    ? `<p class="dossier-aliases"><a href="${person.page}" target="_blank" rel="noreferrer">图源角色页</a></p>`
    : "";

  return `
    <header class="dossier-hero" data-tier="${person.tier}">
      <div class="dossier-hero-top">
        ${renderAvatarMedia(person, "dossier-avatar", { interactive: false })}
        <div class="dossier-heading">
          <p class="dossier-tier">Tier ${person.tier} · 人物 ${person.rank}</p>
          <h2 id="dossier-title">${person.name}</h2>
          ${aliasLine}
          <p class="dossier-epithet">${person.epithet}</p>
          <p class="dossier-role">${person.role}</p>
          ${sourceLink}
        </div>
      </div>
      <p class="dossier-lead">${person.lead}</p>
      <div class="dossier-meta-grid">
        <article class="dossier-card">
          <strong>一句总判断</strong>
          <p>${person.verdict}</p>
        </article>
        <article class="dossier-card">
          <strong>牵连人物</strong>
          <div class="dossier-relations">
            ${person.relations.map((item) => `<span class="relation-chip">${item}</span>`).join("")}
          </div>
        </article>
      </div>
    </header>
    <div class="dossier-body">
      ${person.steps.map((step, index) => renderTextSection(index + 1, step.title, step.content)).join("")}
      ${renderTurningSection(person)}
      ${renderTextSection(4, DOSSIER_SECTION_TITLES[3], person.core_conflict)}
      ${renderTextSection(5, DOSSIER_SECTION_TITLES[4], person.why_it_matters)}
      ${renderRefSection(person)}
    </div>
  `;
}

function renderTextSection(order, title, content) {
  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step ${order}</p>
      <h3>${title}</h3>
      <p>${content}</p>
    </section>
  `;
}

function renderTurningSection(person) {
  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step 3</p>
      <h3>${DOSSIER_SECTION_TITLES[2]}</h3>
      <ul class="turning-list">
        ${person.turning_points
          .map(
            (item) => `
              <li class="turning-item">
                <strong>${item.title}</strong>
                <span>${item.text}</span>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderRefSection(person) {
  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step 6</p>
      <h3>${DOSSIER_SECTION_TITLES[5]}</h3>
      <ul class="ref-list">
        ${person.refs.map((item) => `<li class="dossier-ref">${item}</li>`).join("")}
      </ul>
    </section>
  `;
}

function renderDossier(person) {
  const snapshot = person.snapshot ?? buildSnapshot(person);
  const aliasLine = person.aliases.length
    ? `<p class="dossier-aliases">别名 / 身份：${person.aliases.join(" / ")}</p>`
    : "";
  const sourceLink = person.page
    ? `<p class="dossier-aliases"><a href="${person.page}" target="_blank" rel="noreferrer">图源角色页</a></p>`
    : "";

  return `
    <header class="dossier-hero" data-tier="${person.tier}">
      <div class="dossier-hero-top">
        ${renderAvatarMedia(person, "dossier-avatar", { interactive: false })}
        <div class="dossier-heading">
          <p class="dossier-tier">Tier ${person.tier} · 人物 ${person.rank}</p>
          <h2 id="dossier-title">${person.name}</h2>
          ${aliasLine}
          <p class="dossier-epithet">${person.epithet}</p>
          <p class="dossier-role">${person.role}</p>
          ${sourceLink}
        </div>
      </div>
      <p class="dossier-lead">${person.lead}</p>
      <div class="dossier-meta-grid">
        <article class="dossier-card">
          <strong>${DOSSIER_SNAPSHOT_TITLES.impression}</strong>
          <p>${snapshot.impression}</p>
        </article>
        <article class="dossier-card">
          <strong>${DOSSIER_SNAPSHOT_TITLES.fateKeywords}</strong>
          <div class="dossier-relations">
            ${snapshot.fateKeywords.map((item) => `<span class="relation-chip">${item}</span>`).join("")}
          </div>
        </article>
        <article class="dossier-card">
          <strong>${DOSSIER_SNAPSHOT_TITLES.roleInLumingfei}</strong>
          <p>${snapshot.roleInLumingfei}</p>
        </article>
        <article class="dossier-card">
          <strong>${DOSSIER_SNAPSHOT_TITLES.relations}</strong>
          <div class="dossier-relations">
            ${person.relations.map((item) => `<span class="relation-chip">${item}</span>`).join("")}
          </div>
        </article>
      </div>
    </header>
    <div class="dossier-body">
      ${renderSignatureScene(person.signatureScene)}
      ${person.dossierSections.map((section, index) => renderTextSection(index + 1, section.title, section.paragraphs)).join("")}
      ${renderTurningSection(person, person.dossierSections.length + 1)}
      ${renderRefSection(person, person.dossierSections.length + 2)}
    </div>
  `;
}

function renderSignatureScene(scene) {
  if (!scene) {
    return "";
  }

  const quoteBlock = scene.quote ? `<blockquote class="signature-scene-quote">${scene.quote}</blockquote>` : "";

  return `
    <section class="signature-scene">
      <p class="signature-scene-kicker">${scene.kicker}</p>
      <h3 class="signature-scene-title">${scene.title}</h3>
      <p class="signature-scene-summary">${scene.summary}</p>
      <div class="signature-scene-beats">
        ${scene.beats
          .map(
            (beat) => `
              <article class="signature-scene-beat">
                <p class="signature-scene-beat-label">${beat.label}</p>
                <p>${beat.text}</p>
              </article>
            `
          )
          .join("")}
      </div>
      ${quoteBlock}
      <p class="signature-scene-impact">${scene.impact}</p>
    </section>
  `;
}

function renderTextSection(order, title, content) {
  const paragraphs = normalizeParagraphs(Array.isArray(content) ? content : [content]);

  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step ${order}</p>
      <h3>${title}</h3>
      <div class="dossier-section-body">
        ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </div>
    </section>
  `;
}

function renderTurningSection(person, order) {
  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step ${order}</p>
      <h3>${DOSSIER_EVENTS_TITLE}</h3>
      <ul class="turning-list">
        ${person.turningPoints
          .map(
            (item) => `
              <li class="turning-item">
                <strong>${item.title}</strong>
                <span>${item.text}</span>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderRefSection(person, order) {
  return `
    <section class="dossier-section">
      <p class="dossier-step-no">Step ${order}</p>
      <h3>${DOSSIER_REFS_TITLE}</h3>
      <ul class="ref-list">
        ${person.refs.map((item) => `<li class="dossier-ref">${item}</li>`).join("")}
      </ul>
    </section>
  `;
}

function setupDossierEvents() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-character-id]");
    if (trigger) {
      openDossier(trigger.dataset.characterId, { updateHash: true });
      return;
    }

    if (event.target.closest("[data-dossier-close]")) {
      closeDossier({ updateHash: true });
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeDossierId) {
      closeDossier({ updateHash: true });
    }
  });

  window.addEventListener("hashchange", syncDossierWithHash);
}

function openDossier(id, options = {}) {
  const person = charactersById[id];
  if (!person) {
    return;
  }

  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  activeDossierId = id;
  dossierContent.innerHTML = renderDossier(person);
  dossierOverlay.hidden = false;
  dossierOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");

  requestAnimationFrame(() => {
    dossierPanel.focus();
    dossierContent.scrollTop = 0;
  });

  if (options.updateHash) {
    setHashForCharacter(id);
  }
}

function closeDossier(options = {}) {
  if (!activeDossierId) {
    return;
  }

  activeDossierId = null;
  dossierContent.innerHTML = "";
  dossierOverlay.hidden = true;
  dossierOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }

  if (options.updateHash) {
    clearCharacterHash();
  }
}

function syncDossierWithHash() {
  const match = window.location.hash.match(/^#char-([a-zA-Z0-9_-]+)$/);
  if (!match) {
    if (activeDossierId) {
      closeDossier({ updateHash: false });
    }
    return;
  }

  const id = decodeURIComponent(match[1]);
  if (charactersById[id]) {
    openDossier(id, { updateHash: false });
  }
}

function setHashForCharacter(id) {
  const nextHash = `#char-${encodeURIComponent(id)}`;
  if (window.location.hash === nextHash) {
    return;
  }

  try {
    history.replaceState(null, "", nextHash);
  } catch (error) {
    window.location.hash = nextHash;
  }
}

function clearCharacterHash() {
  if (!window.location.hash.startsWith("#char-")) {
    return;
  }

  try {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  } catch (error) {
    window.location.hash = "";
  }
}

function setupActiveNav() {
  const navPills = Array.from(document.querySelectorAll(".nav-pill"));
  const tierSections = Array.from(document.querySelectorAll(".tier-section"));
  if (!navPills.length || !tierSections.length || !("IntersectionObserver" in window)) {
    return;
  }

  const setActive = (tier) => {
    navPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.tier === tier);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (!visible.length) {
        return;
      }

      setActive(visible[0].target.dataset.tier);
    },
    {
      rootMargin: "-20% 0px -45% 0px",
      threshold: [0.2, 0.45, 0.7]
    }
  );

  tierSections.forEach((section) => observer.observe(section));
  setActive(String(sectionBlueprints[0].tier));
}
