import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/",
    "/(pl|en|de)/:path*",
    "/((?!api|_next|images|js|css|favicon|.*\\..*).*)",
  ],
};
