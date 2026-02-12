import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";

export function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;
    const { pathname } = req.nextUrl;

    // Public paths
    if (pathname === "/" || pathname.startsWith("/api/auth") || pathname.startsWith("/customer")) {
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    const payload = verifyToken(token) as any;
    if (!payload) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    // Role Based Access Control Logic
    // For now, we allow any valid token to access dashboard, but we could enforce strict paths here.
    // e.g. if (pathname.startsWith("/stock-intake") && payload.role !== "ADMIN_INTAKE") ...

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/stock-intake/:path*", "/allotments/:path*", "/billing/:path*"],
};
