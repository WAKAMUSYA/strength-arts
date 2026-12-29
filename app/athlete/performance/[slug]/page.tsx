import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FlaskConical,
  Users,
  Compass,
  Lightbulb,
  Target,
  List,
} from 'lucide-react'
import { PERFORMANCE_ARTICLES } from '@/data/performanceArticles'
import { courseArticleNavigation, getCourseLibrary } from '@/components/lab/course/course'
import { course } from '../course'
import ArticleRenderer from '@/components/ArticleRenderer'

export default function PerformanceArticlePage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = PERFORMANCE_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  const catalogArticle = course.articles.find((entry) => entry.slug === slug)
  if (!catalogArticle) notFound()

  const navigation = courseArticleNavigation(course, catalogArticle)
  const { lectures } = getCourseLibrary(course)
  const index = lectures.findIndex((lesson) => lesson.slug === slug)
  const next = index >= 0 ? lectures[index + 1] : undefined

  return (
    <main className="site-paper site-paper-blue min-h-screen pb-24">
      <nav
        aria-label="記事ナビゲーション"
        className="sticky top-14 z-30 border-b border-paper-line bg-paper-base/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-12 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href={navigation.href}
            className="site-focus inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-steel-blue"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{navigation.label}</span>
          </Link>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
            <Clock size={13} aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
      </nav>

      <article className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 sm:pt-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-steel-blue px-3 py-1 text-white">
              {article.category}
            </span>
            <span className="rounded-full border border-paper-line bg-paper-panel px-3 py-1 text-stone-700">
              {index >= 0 ? `第${index + 1}講 / 全${lectures.length}講` : navigation.category}
            </span>
          </div>

          <h1 className="text-2xl font-bold leading-snug tracking-tight text-stone-900 sm:text-4xl sm:leading-tight">
            {article.title}
          </h1>

          <p className="text-base leading-7 text-stone-700 sm:text-lg">{article.desc}</p>

          {article.image && (
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-paper-line bg-stone-200">
              <img src={article.image} alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </header>

        <div className="mt-8 space-y-6">
          {/* 目次 */}
          <nav
            aria-label="この記事の目次"
            className="rounded-2xl border border-paper-line bg-paper-panel p-5"
          >
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600">
              <List size={15} aria-hidden="true" />
              目次
            </p>
            <ol className="mt-3 space-y-2 text-sm font-medium text-stone-800">
              <li>
                <a href="#theme" className="site-focus hover:text-steel-blue hover:underline">
                  01. 探究テーマ
                </a>
              </li>
              <li>
                <a href="#science" className="site-focus hover:text-steel-blue hover:underline">
                  02. 科学的な解説
                </a>
              </li>
              <li>
                <a href="#practical" className="site-focus hover:text-steel-blue hover:underline">
                  03. 現場での思考転換
                </a>
              </li>
              <li>
                <a href="#action" className="site-focus hover:text-steel-blue hover:underline">
                  04. 実践アクション
                </a>
              </li>
              <li>
                <a href="#insight" className="site-focus hover:text-steel-blue hover:underline">
                  05. STRENGTH ARTS の考察
                </a>
              </li>
            </ol>
          </nav>

          {/* ① 探究テーマ */}
          <section
            id="theme"
            className="scroll-mt-32 rounded-2xl border border-steel-blue/25 bg-steel-wash/50 p-5 sm:p-6"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-steel-blue">
              <Compass size={17} aria-hidden="true" />
              01. 探究テーマ
            </h2>
            <p className="mt-2.5 text-lg font-bold leading-snug text-stone-900">
              {article.theme.question}
            </p>
            <p className="mt-2.5 text-[15px] leading-[1.85] text-stone-800 sm:text-base">
              {article.theme.overview}
            </p>
          </section>

          {/* ② 科学的な解説 */}
          <section
            id="science"
            className="scroll-mt-32 rounded-2xl border border-paper-line bg-[#faf9f7] px-5 py-7 sm:px-9 sm:py-9"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-steel-blue">
              <FlaskConical size={17} aria-hidden="true" />
              02. 科学的な解説
            </h2>
            <h3 className="mt-2 border-l-4 border-steel-blue pl-3.5 text-lg font-bold text-stone-900 sm:text-2xl">
              {article.science.title}
            </h3>
            <div className="mt-5">
              <ArticleRenderer content={article.science.content} theme="paper" />
            </div>
          </section>

          {/* ③ 現場での思考転換 */}
          <section id="practical" className="scroll-mt-32 space-y-4">
            <h2 className="flex items-center gap-2 text-base font-bold text-stone-900 sm:text-xl">
              <Users size={18} className="text-steel-blue" aria-hidden="true" />
              03. 現場での思考転換
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="site-panel p-5">
                <span className="text-xs font-bold text-steel-blue">高校生アスリート</span>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-stone-800">
                  {article.practical.highSchool.replace('高校生アスリート：\n', '')}
                </p>
              </div>
              <div className="site-panel p-5">
                <span className="text-xs font-bold text-steel-blue">一般アスリート</span>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-stone-800">
                  {article.practical.general.replace('一般アスリート：\n', '')}
                </p>
              </div>
              <div className="site-panel p-5">
                <span className="text-xs font-bold text-steel-blue">指導者</span>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-stone-800">
                  {article.practical.coach.replace('指導者：\n', '')}
                </p>
              </div>
            </div>
          </section>

          {/* ④ 選手のための実践アクション */}
          <section
            id="action"
            className="scroll-mt-32 rounded-2xl border border-paper-line bg-[#faf9f7] px-5 py-7 sm:px-9 sm:py-9"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-steel-blue">
              <Target size={17} aria-hidden="true" />
              04. 実践アクション
            </h2>
            <h3 className="mt-2 border-l-4 border-steel-blue pl-3.5 text-lg font-bold text-stone-900 sm:text-2xl">
              {article.actionPlan?.title || '実践プラン'}
            </h3>
            <div className="mt-5">
              <ArticleRenderer content={article.actionPlan?.content || ''} theme="paper" />
            </div>
          </section>

          {/* ⑤ STRENGTH ARTSの考察 */}
          <section
            id="insight"
            className="scroll-mt-32 rounded-2xl bg-steel-canvas p-6 text-steel-silver sm:p-8"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-steel-accent">
              <Lightbulb size={16} aria-hidden="true" />
              05. STRENGTH ARTS の考察
            </h2>
            <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
              {article.insight.title}
            </h3>
            <div className="mt-4">
              <ArticleRenderer content={article.insight.content} theme="dark" />
            </div>
          </section>
        </div>

        {next && (
          <Link
            href={`${course.basePath}/${next.slug}`}
            className="site-panel site-focus mt-8 flex items-center justify-between gap-3 p-4 hover:border-steel-blue"
          >
            <span>
              <span className="block text-sm font-semibold text-steel-blue">次の講義</span>
              <span className="mt-1 block font-semibold">{next.title}</span>
            </span>
            <ArrowRight size={18} className="shrink-0 text-steel-blue" aria-hidden="true" />
          </Link>
        )}

        <footer className="mt-10 flex flex-col gap-3 border-t border-paper-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={navigation.href}
            className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {navigation.label}へ戻る
          </Link>
          <Link
            href="/athlete/performance"
            className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
          >
            アスリート能力研究所トップへ
          </Link>
        </footer>
      </article>
    </main>
  )
}
