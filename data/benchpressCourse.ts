import { BENCHPRESS_ARTICLES } from './benchpressArticles'

export const benchpressPath = '/lab/benchpress'

const chapters = [
  {
    title: '構えをつくる',
    image: '/benchpress/bench3.jpg',
    lessons: [
      { number: 1, title: 'フォームと骨格の基本', reflection: 'いつもの挙上を振り返り、バーを下ろす位置と押し終える位置を言葉にしてみる。', related: 'barpath-analysis' },
      { number: 2, title: 'ウォームアップ', reflection: 'アップの最初と最後で、構えやバーの動きの感覚がどう変わるかを振り返る。', related: 'thoracic-mobility' },
      { number: 3, title: 'グリップと手首', reflection: 'いつもの握りで、バーが手のひらのどこに乗っているかを確認する。', related: 'kendo-grip-philosophy' },
      { number: 4, title: 'ラックアウト', reflection: 'バーを外す前後で、背中の接地や構えが変わっていないかを振り返る。', related: 'safety-setting' },
    ],
  },
  {
    title: '力をバーに伝える',
    image: '/benchpress/bench5.jpg',
    lessons: [
      { number: 5, title: '肩の使い方', reflection: 'いつもの動作で、肩の位置や感覚が変わる場面を振り返る。', related: 'scapula-lock' },
      { number: 6, title: '呼吸と腹圧', reflection: 'セット中のどの場面で息を吸い、どの場面で吐いているかを振り返る。', related: 'tanden-core-power' },
      { number: 7, title: 'レッグドライブ', reflection: 'バーを下ろすときと押すときで、足裏の圧がどこにかかっているかを比べる。', related: 'bench-clamping-kinetics' },
      { number: 8, title: '胸元での切り返し', reflection: 'バーが胸に近づいたとき、下ろす速さが途中で変わっていないかを振り返る。', related: 'eccentric-velocity' },
    ],
  },
  {
    title: '伸び悩みを見直す',
    image: '/benchpress/bench6.jpg',
    lessons: [
      { number: 9, title: 'バーが止まりやすい位置', reflection: '直近のセットでバーが減速した位置を、記録や動画があれば見返してみる。', related: 'accessory-lifts' },
      { number: 10, title: '重量が伸びないときの練習', reflection: '直近の記録を見て、重量・回数・練習頻度のうち、何が変わったかを整理する。', related: 'frequency-volume' },
    ],
  },
]

const lessonsByNumber = new Map(BENCHPRESS_ARTICLES.map((article) => [article.roadmapNumber, article]))

export const benchpressChapters = chapters.map((chapter, index) => ({
  ...chapter,
  number: index + 1,
  lessons: chapter.lessons.flatMap((lesson) => {
    const article = lessonsByNumber.get(lesson.number)
    return article ? [{ ...lesson, article }] : []
  }),
}))

export const benchpressLessons = benchpressChapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ ...lesson, chapterTitle: chapter.title })),
)

export const benchpressTopicGroups = [
  {
    id: 'setup',
    title: '構え・器具',
    slugs: ['safety-setting', 'gear-physics', 'arch-mechanics', 'thoracic-mobility'],
  },
  {
    id: 'shoulders',
    title: '胸・肩の使い方',
    slugs: ['chest-activation', 'inner-outer-chest', 'scapula-lock', 'shoulder-drift'],
  },
  {
    id: 'movement',
    title: 'バーの動き・身体操作',
    slugs: ['eccentric-velocity', 'barpath-analysis', 'hypertrophy-range'],
  },
  {
    id: 'training',
    title: '練習の組み方',
    slugs: ['accessory-lifts', 'frequency-volume', 'cns-fatigue'],
  },
]

const lectureSlugs = new Set(benchpressLessons.map(({ article }) => article.slug))

export const benchpressThemeArticles = BENCHPRESS_ARTICLES.filter(
  (article) => article.type !== 'program' && !lectureSlugs.has(article.slug),
)

export const benchpressPrograms = BENCHPRESS_ARTICLES.filter((article) => article.type === 'program')

export const benchpressFeaturedGuides = ['safety-setting', 'barpath-analysis', 'frequency-volume']

export const benchpressFeaturedEssays = ['kendo-grip-philosophy', 'bench-clamping-kinetics', 'body-bar-unity']

export const benchpressEssayGroups = [
  {
    id: 'connections',
    title: '武術・競技との接点',
    slugs: ['kendo-grip-philosophy', 'martial-arts-alignment', 'pitching-scapular-rhythm', 'aikido-inertia-control'],
  },
  {
    id: 'perception',
    title: '感覚と身体操作',
    slugs: ['bench-clamping-kinetics', 'body-bar-unity', 'flow-state-tension', 'tanden-core-power', 'blind-bench-press', 'sensory-integration'],
  },
]

const essaySlugs = new Set(benchpressEssayGroups.flatMap(({ slugs }) => slugs))

export function isBenchpressEssay(slug: string) {
  return essaySlugs.has(slug)
}
