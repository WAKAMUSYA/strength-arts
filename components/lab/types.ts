export interface LabArticleSection {
  title: string
  paragraphs: string[]
  note?: {
    type: 'warning' | 'info' | 'success'
    title: string
    content: string
  }
  bullets?: string[]
}

export interface LabArticle {
  id: string
  slug: string
  title: string
  subtitle?: string
  category: string
  type: 'basic' | 'applied' | 'program'
  readTime: string
  desc: string
  image?: string
  tags: string[]
  level: string
  obstacleTag?: string
  roadmapNumber?: number
  overview: string
  sections: LabArticleSection[]
  conclusion?: string
  nextArticle?: {
    title: string
    slug: string
  }
}

export interface LabObstacle {
  label: string
  desc: string
}

export interface LabResearchPaper {
  id: string
  title: string
  journal: string
  year: number
  doi: string
  findings: string
  citationCount: number
  tag: string
}

export interface LabRelatedLink {
  title: string
  desc: string
  href: string
}

export interface LabTabLabels {
  basic?: string
  applied?: string
  program?: string
}
