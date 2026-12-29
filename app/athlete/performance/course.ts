import type { CourseArticle, LabCourse } from '@/components/lab/course/course'
import { PERFORMANCE_ARTICLES, type PerformanceArticle } from '@/data/performanceArticles'

const goalTypes: Record<string, readonly PerformanceArticle['type'][]> = {
  '足を速くしたい': ['sprint', 'power'],
  'ジャンプ力を上げたい': ['jump', 'power', 'strength'],
  '切り返しを速くしたい': ['agility', 'balance'],
  '当たり負けしない身体': ['strength', 'balance'],
  '柔軟性を高めたい': ['flexibility'],
}

const performanceTypes = new Map(PERFORMANCE_ARTICLES.map(({ slug, type }) => [slug, type]))

const articles: CourseArticle[] = PERFORMANCE_ARTICLES.map((article) => ({
  ...article,
  type: article.level === 'BASIC' ? 'basic' : article.level === 'PROGRAM' ? 'program' : 'applied',
}))

export const course = {
  title: 'アスリート能力研究所',
  description: 'スプリント、ジャンプ、敏捷性、柔軟性。競技を支える身体能力と、その伸ばし方を探究します。',
  image: '/athlete.jpg',
  basePath: '/athlete/performance',
  articles,
  essaySlugs: ['elastic-energy-depletion', 'kinetic-chain-collapse', 'coordination-neuroscience'],
  goals: Object.keys(goalTypes),
  goalMatches(article, goal) {
    const type = performanceTypes.get(article.slug)
    return Object.prototype.hasOwnProperty.call(goalTypes, goal) ? type != null && goalTypes[goal].includes(type) : true
  },
} satisfies LabCourse
