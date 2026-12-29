import { redirectCourseArchive, type CourseSearchParams } from '@/components/lab/course/course'
import { course } from '../course'

export default function LegacyArticlesPage({ searchParams }: { searchParams: CourseSearchParams }) {
  redirectCourseArchive(course, searchParams)
}
