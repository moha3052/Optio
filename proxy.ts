import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({
    request: { headers: request.headers },
  })

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseKey) return response

  let session = null
  try {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    })
    const { data } = await supabase.auth.getSession()
    session = data.session
  } catch {
    return response
  }

  const { pathname } = request.nextUrl
  const isAuth = !!session
  const isPublicPage = pathname === '/' || pathname === '/login' || pathname === '/register'
  const isDashboardPage =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/jobs') ||
    pathname.startsWith('/applications') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/billing')

  if (isAuth && isPublicPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (!isAuth && isDashboardPage) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return response
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/dashboard/:path*',
    '/jobs/:path*',
    '/applications/:path*',
    '/profile/:path*',
    '/billing/:path*',
  ],
}
