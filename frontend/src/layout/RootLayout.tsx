import { Outlet } from "react-router-dom";
import { SiteNavbar } from "../components/SiteNavbar";

/**
 * Wraps the entire app: top navigation + scrollable page content.
 * Individual screens render inside `<Outlet />`.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-dvh w-full max-w-[100vw] flex-col overflow-x-hidden bg-eng-bg">
      <SiteNavbar />
      <main className="w-full max-w-[100vw] flex-1 px-4 py-8 sm:px-8 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
