import Link from 'next/link'
import { redirect } from 'next/navigation'
import { signup, signInWithGoogle } from '../login/actions'
import { Shield, ChevronRight } from 'lucide-react'
import { webMembershipsPaused } from '@/data/web-memberships'

export default function SignupPage({
  searchParams,
}: {
  searchParams: { message: string }
}) {
  if (webMembershipsPaused) redirect('/login')

  return (
    <div className="min-h-screen bg-black flex flex-col items-center py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden selection:bg-blue-900 selection:text-white">
      {/* Background ambient effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black pointer-events-none -z-10" />

      <div className="w-full max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-8 items-start relative z-10">
        
        <div className="lg:col-span-7 space-y-6">
          <h1 className="site-title text-white">STRENGTH ARTSに登録</h1>
          <p className="max-w-xl text-base leading-8 text-zinc-200">
            無料アカウントを作ると、気になったコラムを保存したり、学んだ内容の履歴を確認したりできます。
          </p>
          <p className="text-sm leading-7 text-zinc-300">
            公開中のPDFは、<Link href="/free" className="site-focus rounded-sm text-red-300 underline underline-offset-4">資料・PDFのページ</Link>から利用できます。
          </p>
        </div>

        {/* Right column: Signup Form */}
        <div className="lg:col-span-5 w-full max-w-md mx-auto lg:mx-0">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative">
            
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">アカウント作成</h2>
              <p className="text-zinc-400 text-sm">
                まずは無料アカウントでSTRENGTH ARTSを体験
              </p>
            </div>
            
            <div className="space-y-6">
              <form action={signInWithGoogle}>
                <button className="w-full bg-white hover:bg-zinc-100 text-black font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Googleで登録する
                </button>
              </form>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-800"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-zinc-900 text-zinc-500 font-medium text-xs">またはメールアドレスで登録</span>
                </div>
              </div>

              <form className="space-y-5" action={signup}>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider" htmlFor="email">
                      メールアドレス
                    </label>
                    <input
                      className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider" htmlFor="password">
                      パスワード
                    </label>
                    <input
                      className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                      type="password"
                      name="password"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-500 transition-all duration-300 py-3.5 rounded-xl text-white font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] group mt-2">
                  無料でアカウントを作成
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                {searchParams?.message && (
                  <p className={`p-4 border text-sm text-center rounded-xl font-medium ${
                    searchParams.message.includes('確認メール') 
                      ? 'bg-emerald-950/50 border-emerald-900 text-emerald-400' 
                      : 'bg-red-950/50 border-red-900 text-red-400'
                  }`}>
                    {searchParams.message}
                  </p>
                )}

                <p className="text-center text-sm text-zinc-500 pt-6">
                  すでにアカウントをお持ちですか？{" "}
                  <Link href="/login" className="text-blue-400 hover:text-blue-300 transition-colors font-medium underline underline-offset-4">
                    ログインはこちら
                  </Link>
                </p>
              </form>
            </div>
            
            <div className="mt-8 pt-6 border-t border-zinc-800/50 flex items-center justify-center gap-2 text-zinc-500 text-xs">
              <Shield className="w-4 h-4" /> 
              <span>アカウント作成により、<Link href="/terms" className="underline hover:text-zinc-300">利用規約</Link>と<Link href="/privacy" className="underline hover:text-zinc-300">プライバシーポリシー</Link>に同意したものとみなされます。</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
