import { cookies } from "next/headers";
import ResetPasswordForm from "@/components/admin/ResetPasswordForm";

export const metadata = {
  title: "Set New Password",
};

export default async function AdminResetPasswordPage() {
  const cookieStore = await cookies();
  const hasRecoverySession =
    cookieStore.get("ttp_pw_recovery")?.value === "1";

  return <ResetPasswordForm hasRecoverySession={hasRecoverySession} />;
}
