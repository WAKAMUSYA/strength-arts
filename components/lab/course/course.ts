import { redirect } from 'next/navigation'
import type { LabArticle, LabObstacle, LabRelatedLink, LabResearchPaper } from '../types'

export type CourseSearchParams = { tab?: string; obstacle?: string; goal?: string }
export type CourseTab = 'lectures' | 'guide' | 'essays'
export type CourseArticle = Pick<LabArticle, 'slug' | 'title' | 'desc' | 'image' | 'readTime' | 'type' | 'category'>
  & Partial<Pick<LabArticle, 'subtitle' | 'tags' | 'obstacleTag' | 'roadmapNumber'>>

export interface LabCourse {
  title: string
  description: string
  image: string
  basePath: string
  articles: readonly CourseArticle[]
  essaySlugs: readonly string[]
  obstacles?: readonly LabObstacle[]
  papers?: readonly LabResearchPaper[]
  relatedLabs?: readonly LabRelatedLink[]
  resource?: { href: string; title: string }
  chapterTitles?: readonly string[]
  chapterSize?: number
  goals?: readonly string[]
  goalMatches?: (article: CourseArticle, goal: string) => boolean
}

export function getCourseLibrary(course: LabCourse) {
  const basics = course.articles.filter((article) => article.type === 'basic')
  const roadmap = basics.filter((article) => article.roadmapNumber != null)
  const lectures = roadmap.length
    ? roadmap.sort((a, b) => (a.roadmapNumber ?? 0) - (b.roadmapNumber ?? 0))
    : basics
  const lectureSlugs = new Set(lectures.map(({ slug }) => slug))
  const remaining = course.articles.filter(({ slug }) => !lectureSlugs.has(slug))
  const programs = remaining.filter(({ type }) => type === 'program')
  const essays = remaining.filter(({ type, slug }) => type !== 'program' && course.essaySlugs.includes(slug))
  const guides = remaining.filter(({ type, slug }) => type !== 'program' && !course.essaySlugs.includes(slug))
  return { lectures, programs, essays, guides }
}

export function courseHref(
  course: LabCourse,
  tab: CourseTab,
  filters: { obstacle?: string; goal?: string; programs?: boolean } = {},
) {
  const params = new URLSearchParams()
  if (tab !== 'lectures') params.set('tab', tab)
  if (filters.obstacle) params.set('obstacle', filters.obstacle)
  if (filters.goal) params.set('goal', filters.goal)
  if (filters.programs) params.set('topic', 'programs')
  return `${course.basePath}${params.size ? `?${params}` : ''}#${filters.programs ? 'programs' : 'roadmap'}`
}

export function redirectCourseArchive(course: LabCourse, { tab, obstacle, goal }: CourseSearchParams): never {
  if (typeof obstacle === 'string' || typeof goal === 'string') {
    redirect(courseHref(course, 'guide', {
      obstacle: typeof obstacle === 'string' ? obstacle : undefined,
      goal: typeof goal === 'string' ? goal : undefined,
    }))
  }
  const { essays } = getCourseLibrary(course)
  if (tab === 'program') redirect(courseHref(course, 'guide', { programs: true }))
  if (tab === 'basic') redirect(courseHref(course, 'lectures'))
  if (tab === 'applied' && essays.length) redirect(courseHref(course, 'essays'))
  redirect(courseHref(course, 'guide'))
}

export function courseArticleNavigation(course: LabCourse, article: CourseArticle) {
  const { lectures, essays } = getCourseLibrary(course)
  const lectureIndex = lectures.findIndex(({ slug }) => slug === article.slug)
  const tab = lectureIndex >= 0 ? 'lectures' : essays.some(({ slug }) => slug === article.slug) ? 'essays' : 'guide'
  const labels = { lectures: '基礎講義', guide: '実践ガイド', essays: 'SAの考察' }
  const chapterIndex = Math.floor(lectureIndex / (course.chapterSize ?? 4))
  return {
    href: courseHref(course, tab, { programs: article.type === 'program' }),
    label: labels[tab],
    category: lectureIndex >= 0 ? course.chapterTitles?.[chapterIndex] ?? labels[tab]
      : article.type === 'program' ? '実践プログラム' : labels[tab],
  }
}
