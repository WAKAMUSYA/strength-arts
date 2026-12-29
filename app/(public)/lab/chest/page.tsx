import LabCourseView from '@/components/lab/course/LabCourseView'
import type { CourseSearchParams } from '@/components/lab/course/course'
import { course } from './course'

export default function CoursePage({ searchParams }: {
  searchParams: CourseSearchParams & { topic?: string }
}) {
  return <LabCourseView course={course} searchParams={searchParams} />
}
