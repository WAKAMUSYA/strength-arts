'use client';

import { useState } from 'react';
import Link from 'next/link';
import { handRaiseExperiment } from '@/data/experiences';

export default function ExperimentPlayer() {
  const [index, setIndex] = useState(0);
  const step = handRaiseExperiment.steps[index];
  const last = index === handRaiseExperiment.steps.length - 1;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:pt-20">
      <Link href="/experience" className="text-sm text-zinc-400 transition hover:text-white">← 体験一覧へ</Link>
      <div className="mt-12 flex items-center justify-between gap-4 text-xs font-semibold tracking-[0.2em] text-red-400">
        <span>EXPERIMENT {handRaiseExperiment.number}</span>
        <span>STEP {index + 1} / {handRaiseExperiment.steps.length}</span>
      </div>
      <div aria-label="進行状況" className="mt-4 flex gap-2">
        {handRaiseExperiment.steps.map((item, stepIndex) => (
          <span key={item.title} className={`h-1 flex-1 rounded-full ${stepIndex <= index ? 'bg-red-500' : 'bg-zinc-700'}`} />
        ))}
      </div>
      <div key={index} aria-live="polite" className="experiment-step flex min-h-[380px] flex-col justify-center py-14 sm:min-h-[440px]">
        <p className="mb-6 text-sm text-zinc-400">{handRaiseExperiment.theme}を試す</p>
        <h1 className="text-3xl font-semibold leading-snug tracking-wide sm:text-5xl">{step.title}</h1>
        <p className="mt-9 max-w-2xl text-lg leading-[2.1] text-zinc-200 sm:text-xl">{step.body}</p>
        {last && <p className="mt-8 text-sm leading-7 text-zinc-400">感じ方には個人差があります。変化がなくても、それも観察のひとつです。</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-7">
        <button type="button" onClick={() => setIndex((current) => Math.max(0, current - 1))} disabled={index === 0} className="rounded-full border border-zinc-700 px-6 py-3 text-sm transition hover:border-white disabled:cursor-not-allowed disabled:opacity-40">前のステップ</button>
        <button type="button" onClick={() => setIndex((current) => last ? 0 : current + 1)} className="rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-red-500">{last ? 'もう一度試す' : '次へ進む'} →</button>
      </div>
      <p className="mt-10 text-sm leading-7 text-zinc-500">肩や腕に痛み・違和感がある場合は、無理に動かさず中止してください。バーベルを使う部分は任意です。試す場合も重量を増やさず、普段の安全な条件で行ってください。</p>
    </div>
  );
}
