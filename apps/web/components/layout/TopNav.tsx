"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/auth/LogoutButton";

const navItems = [
  { label: "Requirements", href: "/requirements" },
  { label: "Test Cases", href: "/test-cases" },
  { label: "Bug Analyzer", href: "/bug-analyzer" },
  { label: "Test Runs", href: "/test-runs" },
  { label: "Verification", href: "/verification" },
  { label: "Fix Suggestions", href: "/fix-suggestions" },
];

type TopNavProps = {
  userEmail?: string;
};

export default function TopNav({ userEmail }: TopNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Link
          href="/requirements"
          className="shrink-0 text-lg font-bold text-purple-700"
        >
          TestVerifier
        </Link>

        <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/projects"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${pathname.startsWith("/projects")
                ? "bg-purple-50 text-purple-700"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
          >
            Projects
          </Link>

          {userEmail && (
            <span className="hidden text-sm text-gray-500 md:inline">
              {userEmail}
            </span>
          )}
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}