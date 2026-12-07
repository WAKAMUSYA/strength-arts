import type { Metadata } from 'next';
import ExperimentPlayer from '@/components/experience/ExperimentPlayer';

export const metadata: Metadata = { title: 'Experiment 001：右手を挙げる | STRENGTH ARTS', description: '身体の捉え方を変えて、右手を挙げる小さな実験。' };

export default function HandRaisePage() {
  return <main className="min-h-screen bg-[#111111] text-white"><ExperimentPlayer /></main>;
}
