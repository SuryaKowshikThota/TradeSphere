import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import AuthBox from "@/components/AuthBox";

export const metadata = { title: "TradeSphere - Log in" };

// The login page ("/"). If you are already logged in, go to the dashboard.
export default async function LoginPage() {
  if (await getUser()) redirect("/dashboard");

  return (
    <div className="login-page">
      <div className="login-layout">
        <div className="login-intro">
          <img src="/Logo.jpg" alt="TradeSphere" className="login-logo" />
          <h1>Learn to trade without risking a rupee.</h1>
          <p>Start with ₹1,00,000 in virtual cash, buy and sell real-looking stocks, and watch your portfolio move.</p>
        </div>
        <AuthBox />
      </div>
    </div>
  );
}
