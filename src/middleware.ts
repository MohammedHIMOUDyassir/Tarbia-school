import { withAuth } from "next-auth/middleware";
import { PROTECTED_ROUTES } from "@/shared/constants/routes";

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: PROTECTED_ROUTES,
};
