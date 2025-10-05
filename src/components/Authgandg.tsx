import { ReturnButton } from "@/components/return-button";
import { SignInOauthButton } from "@/components/sign-in-oauth-button";
import Link from "next/link";

export default function Authentication() {
  return (
    <div className="flex justify-center items-center">

    <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
      
      <div className="flex flex-col max-w-sm gap-4">
        <SignInOauthButton provider="google" signUp />
        <SignInOauthButton provider="github" signUp />
      </div>
      

      <hr className="max-w-sm" />
      <div className="space-y-4">
        
        <p className="text-muted-foreground text-sm">
          Already have an account?{" "}
          <Link href="/auth/login" className="hover:text-foreground">
            Login
          </Link>
        </p>
      </div>

      
    </div>
    </div>
  );
}
