import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { AuthProvider } from "@/context/AuthContext";
import { MarketProvider } from "@/context/MarketContext";
import { ToastProvider } from "@/components/Toast";
import Header from "@/components/Header";

// Every page inside the (app) folder needs a login, and shares this header.
export default async function AppLayout({ children }) {
  const user = await getUser();
  if (!user) redirect("/");

  const initialUser = { name: user.name, email: user.email, cashBalance: user.cashBalance };

  return (
    <AuthProvider initialUser={initialUser}>
      <MarketProvider>
        <ToastProvider>
          <Header />
          <main className="page-content">{children}</main>
        </ToastProvider>
      </MarketProvider>
    </AuthProvider>
  );
}
