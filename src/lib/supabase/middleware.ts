import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const isAdminSubdomain = host.startsWith('admin.');
  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname.startsWith('/admin') || isAdminSubdomain;

  // Skip auth check for regular public pages on main domain
  if (!isAdminRoute) {
    return NextResponse.next({ request });
  }

  const effectivePath =
    isAdminSubdomain && !pathname.startsWith('/admin')
      ? pathname === '/'
        ? '/admin'
        : `/admin${pathname}`
      : pathname;

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = effectivePath;

  let supabaseResponse =
    effectivePath !== pathname
      ? NextResponse.rewrite(rewriteUrl, { request })
      : NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse =
          effectivePath !== pathname
            ? NextResponse.rewrite(rewriteUrl, { request })
            : NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(
            name,
            value,
            options as Parameters<typeof supabaseResponse.cookies.set>[2]
          )
        );
      },
    },
  });

  // Always verify session using getUser(), never getSession() alone on server
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoginRoute = effectivePath === '/admin/login';

  if (!isLoginRoute && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = isAdminSubdomain ? '/login' : '/admin/login';
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isLoginRoute && user) {
    const adminUrl = request.nextUrl.clone();
    adminUrl.pathname = isAdminSubdomain ? '/' : '/admin';
    adminUrl.search = '';
    return NextResponse.redirect(adminUrl);
  }

  return supabaseResponse;
}

