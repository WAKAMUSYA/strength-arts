import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Handball Lab プライバシーポリシー - STRENGTH ARTS',
  description: 'Handball Labのデータ保存と共有について。',
}

export default function HandballLabPrivacyPage() {
  return (
    <main className="min-h-screen bg-black pb-28 text-white">
      <article className="mx-auto max-w-3xl space-y-9 px-6 pb-16 pt-28 text-sm leading-loose text-zinc-300 md:text-base">
        <Link href="/project/handball-lab" className="inline-flex items-center text-xs text-cyan-400 hover:text-cyan-300">
          <ArrowLeft className="mr-2 h-4 w-4" />Handball Labへ戻る
        </Link>
        <header className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Privacy Policy</p>
          <h1 className="text-3xl font-black text-white md:text-5xl">プライバシーポリシー</h1>
          <p className="text-xs text-zinc-500">最終更新日: 2026年10月22日</p>
        </header>
        <p>STRENGTH ARTSが提供するHandball Labは、ハンドボールの戦術を作成・再生するiPhoneアプリです。</p>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white">端末内に保存する情報</h2>
          <p>作成した戦術、選手の配置、ステップ、ボール保持者、表示設定を端末内に保存します。アカウント登録はありません。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white">外部への送信と動画共有</h2>
          <p>アプリは戦術データを開発者のサーバーへ自動送信しません。動画を書き出すと、端末上にMP4を一時作成します。利用者がiOSの共有機能で保存先や送信先を選んだ場合、その操作に従ってファイルが共有されます。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white">収集と追跡</h2>
          <p>現行バージョンには広告、アクセス解析、利用者の追跡、第三者SDKを組み込んでいません。開発者はアプリから個人データを収集しません。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white">データの削除</h2>
          <p>戦術一覧から個別の戦術を削除できます。アプリのアンインストールにより端末内のアプリデータはOSの動作に従って削除されます。端末のバックアップや利用者が共有先へ保存した動画は、各保存先の設定に従います。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white">お問い合わせ・変更</h2>
          <p>本ポリシーに関するお問い合わせは<Link href="/project/handball-lab/support" className="text-cyan-400 underline">サポートページ</Link>からご連絡ください。データの扱いを変更した場合、このページとApp Storeの申告を更新します。</p>
        </section>
      </article>
    </main>
  )
}
