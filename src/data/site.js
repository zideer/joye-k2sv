export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的中班暑假，20 篇夏日小日记：蝉声、泳池、青禾镇的井、五岁生日、立秋、七夕和开学前的那阵风。',
  semester: '幼儿园中班暑假',
  semesterCode: 'K2-SV',
  kindergarten: '星光国际幼儿园',
  className: '中一班',
  storyCount: 20,
  chapterCount: 4,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k2sv',
  repoName: 'joye-k2sv',
  ageRange: '4—6 岁 · 亲子共读',
  theme: '夏天很长，我一天一天地长。',
  motto: '井里泡着西瓜，蝉声叫醒夏天。'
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

// 假期册不是“上下学期”，单独插在学期之间：寒假在 S1 之后，暑假在 S2 之后。
const termOrder = {
  K1: ['S1', 'S2', 'SV'],
  K2: ['S1', 'WV', 'S2', 'SV'],
  K3: ['S1', 'S2'],
  G1: ['S1', 'S2'],
  G2: ['S1', 'S2'],
  G3: ['S1', 'S2'],
  G4: ['S1', 'S2'],
  G5: ['S1', 'S2'],
  G6: ['S1', 'S2']
};

const publishedStories = {
  'K1-S1': 35,
  'K1-S2': 35,
  'K1-SV': 20,
  'K2-S1': 35,
  'K2-WV': 10,
  'K2-S2': 35,
  'K2-SV': 20
};

const termLabel = (gradeName, code) => {
  if (code === 'S1') return `${gradeName}上学期`;
  if (code === 'S2') return `${gradeName}下学期`;
  if (code === 'WV') return `${gradeName}寒假`;
  return `${gradeName}暑假`;
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) => {
    const gradeName = chineseNames[grade];
    return (termOrder[grade] ?? ['S1', 'S2']).map((half) => {
      const code = `${grade}-${half}`;
      const stories = publishedStories[code];
      const isHoliday = half === 'SV' || half === 'WV';
      return {
        code,
        stage,
        grade: gradeName,
        semester: termLabel(gradeName, half),
        holiday: isHoliday,
        status: stories ? 'done' : 'planned',
        stories: stories ?? null,
        note: code === 'K2-SV' ? '当前册' : stories ? '已发布' : '规划中'
      };
    });
  })
);
