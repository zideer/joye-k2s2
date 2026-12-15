export const chapters = [
  {
    id: 1,
    title: '豆豆来了',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2 月 — 3 月',
    theme: '开学、一只小狗，和慢慢亮起来的春天',
    intro:
      '开学第一天，走廊的窗户上还留着过年的红窗花。妈妈从同事家抱回一只泰迪狗，白色的毛上点缀着橙色的斑，两条小眉毛像两个逗号，佳宜给它起名叫豆豆。豆豆夜里会叫，打针会发抖，也会在门口把尾巴摇成一把小扇子。这个春天，是从一声细细的“汪”开始的。',
    cover: 'images/placeholder.svg',
    alt: '初春的家里，佳宜蹲在地板上，一只白色带橙色斑块的泰迪小狗仰着头看她，尾巴摇成一团模糊的影子',
    color: '#C99A55',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '蛋宝宝的一天',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '3 月 — 4 月',
    theme: '春分、护蛋活动和一场春雨',
    intro:
      '春分那天，白天和黑夜一样长。米老师抱来一篮生鸡蛋，说：“从今天起，你们每个人都是爸爸妈妈。”吃饭要带着蛋宝宝，午睡要带着蛋宝宝，连去洗手间也要先把它安顿好。三天里，教室里安静了许多，也温柔了许多。只有方嘉桐的蛋宝宝，在打饭的时候，不小心掉在了地上。',
    cover: 'images/placeholder.svg',
    alt: '春天的教室里，孩子们胸前挂着小小的蛋宝宝窝，走路慢慢的，阳光从窗户照在铺着软垫的蛋窝上',
    color: '#7F9674',
    soft: '#EDF2E8'
  },
  {
    id: 3,
    title: '春天开运动会',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '4 月 — 5 月',
    theme: '谷雨、第一颗掉下的牙、爸爸的运动会和母亲节',
    intro:
      '谷雨一到，种子都醒了。四月的风把操场吹得又软又亮，佳宜在门框上多了一道新线，也掉了第一颗乳牙。春季运动会那天，爸爸请了半天假，穿着运动鞋站在家长队伍里。他跑得不算快，接力棒接得也不算稳，可是看台上的佳宜，把手掌都拍红了。',
    cover: 'images/placeholder.svg',
    alt: '春天的幼儿园操场，彩旗在风里飘，家长和孩子一起参加接力跑，佳宜在跑道边用力挥手',
    color: '#D08F62',
    soft: '#F9E8DA'
  },
  {
    id: 4,
    title: '蚕宝宝和六一',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '5 月 — 6 月',
    theme: '小满、蚕蜕皮、六一演出和端午的艾草',
    intro:
      '小满的时候，麦子胖了，蚕宝宝也胖了。它们在桑叶上慢慢地爬，慢慢地蜕皮，慢慢地把一个春天吃成了丝。六一的舞台上，佳宜扮演一颗小星星；端午的门口，挂起了一束艾草。豆豆在厨房门口闻了闻粽子，打了一个很响的喷嚏。',
    cover: 'images/placeholder.svg',
    alt: '初夏的教室，孩子们围在蚕盒旁看蚕宝宝吃桑叶，窗台上晒着粽叶，门口挂着一束艾草',
    color: '#8B74A8',
    soft: '#F1EAF7'
  },
  {
    id: 5,
    title: '夏天说再见',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '6 月 — 7 月',
    theme: '夏至、大班毕业、豆豆走丢和暑假',
    intro:
      '夏至是一年里最长的一天。大班的哥哥姐姐穿上小小学士服，唱完歌就毕业了。豆豆在一个傍晚走丢过，佳宜在小区里一声一声地喊它的名字，直到听见灌木丛里一声细细的回应。学期快结束时，中一班的窗台被擦得发亮。暑假在前面等着，像一片很蓝很蓝的天。',
    cover: 'images/placeholder.svg',
    alt: '夏日的幼儿园门口，佳宜背着书包回头挥手，梧桐树的影子落在地上，操场边的向日葵长得很高',
    color: '#4F8B80',
    soft: '#E8F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
