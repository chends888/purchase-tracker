import { redirect } from 'next/navigation'
import { LandingPage } from '@/components/landing/LandingPage'
import { isSupabaseConfigured } from '@/lib/items'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        redirect('/tracker')
      }
    } catch {
      // Fall through to marketing landing if auth check fails.
    }
  }

  return <LandingPage />
}
