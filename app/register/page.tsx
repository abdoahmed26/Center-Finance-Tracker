import { redirect } from "next/navigation";
import AuthForm from "@/app/auth-form";
import { registerAction } from "@/app/auth-actions";
import { getCurrentUser } from "@/lib/session";

export default async function RegisterPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return <AuthForm mode="register" action={registerAction} />;
}
