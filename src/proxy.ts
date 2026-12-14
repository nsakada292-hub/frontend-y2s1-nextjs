


// -------------------------------------------------from resource-------------------------------------------------------
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    // check login using cookie
    const cookieName = request.cookies.get('access_token_key');
    console.log("===> Cookie Value: ", cookieName?.value)

    console.log("===> Welcome to proxy <===")

    if(!cookieName?.value && request.nextUrl.pathname.startsWith('/dashboard')){
        return NextResponse.redirect(new URL('/login', request.url))
    }
//   return NextResponse.redirect(new URL('/', request.url))    // here where proxy redirect route
    return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/dashboard/:path*', '/product/:path*']     // protected route by proxy
}