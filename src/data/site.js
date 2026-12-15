export const site = {
  title: '于佳宜成长日记',
  english: "Joye's Little Big World",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园中班下学期，35 篇成长日记：春节后家里来了一只泰迪狗豆豆，幼儿园里有一场护蛋活动，爸爸参加了春季运动会，还有春天、蚕宝宝、六一和慢慢到来的夏天。',
  semester: '幼儿园中班下学期',
  semesterCode: 'K2-S2',
  schoolYear: '2023—2024 学年',
  kindergarten: '星光国际幼儿园',
  className: '中一班',
  storyCount: 35,
  chapterCount: 5,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k2s2',
  repoName: 'joye-k2s2',
  copyrightYear: 2024,
  ageRange: '4—5 岁 · 亲子共读',
  theme: '春天长一寸，我也长一寸。',
  motto: '你好，春天！我是于佳宜。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = ['K1-S1', 'K1-S2', 'K2-S1', 'K2-S2'].includes(code);
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? 35 : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);
