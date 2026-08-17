export type Note = {
  title: string;
  category: string;
  date: string;
  summary: string;
  readTime: string;
  accent: string;
};

export type Novel = {
  title: string;
  chapter: string;
  status: string;
  date: string;
  summary: string;
  href: string;
};

export const notes: Note[] = [
  {
    title: '把经验写成可复用的航线',
    category: '学习记录',
    date: '2026.07.17',
    summary: '记录一次从混乱输入到稳定输出的整理方法：先标记，再归纳，最后留下一条能被未来的自己找到的路。',
    readTime: '6 分钟',
    accent: '01',
  },
  {
    title: '创作时，给故事留一段前奏',
    category: '创作心得',
    date: '2026.07.11',
    summary: '人物还没有开口前，场景已经在说话。用色彩、天气与细小物件为章节建立情绪。',
    readTime: '4 分钟',
    accent: '02',
  },
  {
    title: '我的个人知识库不追求完美',
    category: '技术与工具',
    date: '2026.07.04',
    summary: '比起一开始就设计复杂系统，更重要的是让每一次记录都足够轻，轻到愿意持续写下去。',
    readTime: '8 分钟',
    accent: '03',
  },
];

export const novels: Novel[] = [
  {
    title: '恋绫九世',
    chapter: '第一章 · 医仙篇：彼岸花开',
    status: '第一世',
    date: '2026.07.17',
    summary: '从医谷传出的传说开始，医仙篇写下相逢、执念与一场彼岸花开。',
    href: '/novels/lianling-nine-lives/medical-immortal',
  },
  {
    title: '恋绫九世',
    chapter: '第二章 · 将军篇：洛水残阳',
    status: '第二世',
    date: '2026.07.17',
    summary: '洛城风云未歇，将军篇在残阳与长剑之间展开另一段宿命。',
    href: '/novels/lianling-nine-lives/general',
  },
];
