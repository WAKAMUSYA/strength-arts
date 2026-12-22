'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { createClient } from '@/utils/supabase/server'
import { webMembershipsPaused } from '@/data/web-memberships'

export async function login(formData: FormData) {
  if (webMembershipsPaused) redirect('/login')
  const supabase = createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect(`/login?message=${error.message}`)
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  if (webMembershipsPaused) redirect('/login')
  const supabase = createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    redirect(`/signup?message=${error.message}`)
  }

  // 登録完了後、確認メールを送信した旨を通知
  redirect(`/signup?message=登録確認メールを送信しました。メール内のリンクをクリックして登録を完了してください。`)
}

export async function signInWithGoogle() {
  if (webMembershipsPaused) redirect('/login')
  const supabase = createClient()
  
  const headersList = headers()
  const host = headersList.get('host') || 'localhost:3000'
  const protocol = host.includes('localhost') ? 'http' : 'https'
  const origin = `${protocol}://${host}`

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  })

  if (error) {
    redirect(`/login?message=${error.message}`)
  }

  if (data?.url) {
    redirect(data.url)
  }
}

