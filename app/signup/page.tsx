import type { Metadata } from "next";
import SignupScreen from "@/components/SignupScreen";

export const metadata: Metadata = { title: "회원가입" };

export default function SignupPage() {
  return <SignupScreen />;
}
