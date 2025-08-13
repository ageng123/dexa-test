import {NextRequest, NextResponse} from "next/server";
const locales = ['en', 'id']; // supported locales
const PUBLIC_PATHS = ['/', '/login', '/signup'];
const defaultLocale = "en"

export async function middleware(req: NextRequest) {
    const {pathname} = req.nextUrl;
    // --- 1. Locale detection ---
    const segments = pathname.split('/');
    let locale = segments[1];
    if (!locales.includes(locale)) {
        // redirect to default locale
        return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, req.url));
    }

    // --- 2. JWT check ---
    // Skip public paths
    // const pathWithoutLocale = '/' + segments.slice(2).join('/');
    // if (!PUBLIC_PATHS.includes(pathWithoutLocale)) {
    //     const token = req.cookies.get('access_token')?.value;
    //     const payload = token ? await verifyJWT(token) : null;
    //
    //     if (!payload) {
    //         // No valid token → redirect to login in same locale
    //         return NextResponse.redirect(new URL(`/${locale}/login`, req.url));
    //     }
    //
    //     // Optional: role-based protection
    //     if (pathname.startsWith(`/${locale}/hr`) && payload.role !== 'HR') {
    //         return NextResponse.redirect(new URL(`/${locale}/unauthorized`, req.url));
    //     }
    //
    //     // Attach user payload to request (via request headers)
    //     const res = NextResponse.next();
    //     res.headers.set('x-user-id', payload.sub as string);
    //     res.headers.set('x-role', payload.role as string);
    //     return res;
    // }
}
export const config = {
    matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)', // ✅ Matches ALL paths
};