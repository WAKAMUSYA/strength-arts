export const pdfDirectoryPath = '/free'

export const trainingPdfs = {
  hypertrophy: {
    title: '筋肥大の基本',
    description: '筋肥大に向けた種目選び、強度、トレーニング量の考え方。',
    fileName: '筋肥大の基本.pdf',
    cover: '筋肥大表紙.png',
  },
  backpain: {
    title: '腰痛の基本（ジム編）',
    description: 'ジムでのトレーニングと腰痛をテーマにした資料。',
    fileName: '腰痛の基本ジム編.pdf',
    cover: '腰痛の基本ジム編表紙.png',
  },
  women: {
    title: '女性のトレーニング基本',
    description: '目標設定から頻度、強度、種目選びまで。',
    fileName: '女性のトレーニング基本.pdf',
    cover: '女性のトレーニング基本表紙.png',
  },
  handball: {
    title: '高校ハンドボール選手のトレーニング',
    description: '高校ハンドボール選手向けの強化と、トレーニングの組み立て方。',
    fileName: '高校ハンドボール選手のトレーニング.pdf',
    cover: '高校ハンドボール選手のトレーニング表紙.png',
  },
} as const

export function pdfDetailsHref(id: keyof typeof trainingPdfs) {
  return `${pdfDirectoryPath}#${id}`
}
