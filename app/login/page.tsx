import { redirect } from "next/navigation";
import AuthForm from "@/app/auth-form";
import { loginAction } from "@/app/auth-actions";
import { getCurrentUser } from "@/lib/session";

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return <AuthForm mode="login" action={loginAction} />;
}
