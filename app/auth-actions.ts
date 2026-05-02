"use server";

import { redirect } from "next/navigation";
import { createSession, deleteCurrentSession } from "@/lib/session";
import { hashPassword, verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

export type AuthState = {
  error?: string;
};

function readString(formData: FormData, key: string) {
  return String(formData.get(key) || "").trim();
}

export async function registerAction(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = readString(formData, "name");
  const email = readString(formData, "email").toLowerCase();
  const password = String(formData.get("password") || "");

  if (!name || !email || password.length < 6) {
    return { error: "اكتب الاسم والبريد وكلمة مرور لا تقل عن 6 أحرف." };
  }

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: hashPassword(password),
      },
    });

    await createSession(user.id);
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") {
      return { error: "هذا البريد مستخدم بالفعل." };
    }

    return { error: "حدث خطأ أثناء إنشاء الحساب." };
  }

  redirect("/");
}

export async function loginAction(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = readString(formData, "email").toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "اكتب البريد وكلمة المرور." };
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "بيانات الدخول غير صحيحة." };
  }

  await createSession(user.id);
  redirect("/");
}

export async function logoutAction() {
  await deleteCurrentSession();
  redirect("/login");
}
