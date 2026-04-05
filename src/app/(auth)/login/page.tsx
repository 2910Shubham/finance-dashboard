import { Suspense } from 'react'
import LoginClient from './LoginClient'

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-sm">
            <div className="h-6 w-32 bg-zinc-800 rounded mb-2" />
            <div className="h-4 w-40 bg-zinc-800 rounded" />
            <div className="mt-6 space-y-3">
              <div className="h-10 bg-zinc-800 rounded" />
              <div className="h-10 bg-zinc-800 rounded" />
              <div className="h-10 bg-zinc-800 rounded" />
            </div>
          </div>
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  )
}
