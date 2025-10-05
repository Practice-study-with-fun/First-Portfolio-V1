import { LoginForm } from "@/components/login-form";
import { MagicLinkLoginForm } from "@/components/magic-link-login-form";
import { RegisterForm } from "@/components/register-form";
import { ReturnButton } from "@/components/return-button";
import { SignInOauthButton } from "@/components/sign-in-oauth-button";
import Link from "next/link";

export default function Page() {
  return (
    <div className="px-8 py-16 container ml-[1%] mr-[1%]  lg:ml-[35%] mx-auto max-w-screen-lg space-y-8">
      <div className="space-y-4">
        <ReturnButton href="/" label="Home" />
        <MagicLinkLoginForm />

        <h1 className="text-3xl font-bold">Login</h1>
      </div>
        <LoginForm />
      
    </div>
        
      

      
      
       
  );
}
