import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const session = req.cookies.get("legal-ai-session");

    // Allow public paths
    const publicPaths = ["/login", "/api/auth"];
    const isPublic = publicPaths.some((p) => req.nextUrl.pathname.startsWith(p));

    if (isPublic) {
        // If already authenticated and trying to access login, redirect to home
        if (req.nextUrl.pathname === "/login" && session?.value === "authenticated") {
            return NextResponse.redirect(new URL("/", req.url));
        }
        return NextResponse.next();
    }

    // Protect everything else
    if (!session || session.value !== "authenticated") {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // Match all routes except static files and Next.js internals
        "/((?!_next/static|_next/image|favicon.ico|.*\\.svg$|.*\\.png$|.*\\.ico$).*)",
    ],
};
