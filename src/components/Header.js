"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { postJson } from "@/lib/api";

const LINKS = [
  ["/dashboard", "Dashboard"], ["/chart", "Chart"], ["/market", "Market"],
  ["/holdings", "Holdings"], ["/history", "History"], ["/learn", "Learn"]
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  async function logout() {
    await postJson("/api/auth/logout");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="header-bar">
      <img src="/Logo.jpg" alt="TradeSphere" className="header-logo" />
      <div className="header-right">
        <nav className="menu" aria-label="Main">
          {LINKS.map(([href, name]) => (
            <Link key={href} href={href} className={pathname === href ? "active" : ""}>{name}</Link>
          ))}
        </nav>
        <span id="welcomeUser">Welcome, {user.name}</span>
        <button className="button button-red" onClick={logout}>Log out</button>
      </div>
    </header>
  );
}
