"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useApp } from "./AppProvider";
import HomeLink from "./HomeLink";
import { signup } from "@/lib/auth";

const fields = [
  { name: "id", label: "아이디", type: "text", autoComplete: "username", empty: "아이디를 입력해 주세요." },
  { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password", empty: "비밀번호를 입력해 주세요." },
  { name: "confirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", empty: "비밀번호를 한 번 더 입력해 주세요." },
  { name: "name", label: "이름", type: "text", autoComplete: "name", empty: "이름을 입력해 주세요." },
] as const;
type FieldName = (typeof fields)[number]["name"];
type Values = Record<FieldName, string>;

export default function SignupScreen() {
  const { notice, openLogin } = useApp();
  const router = useRouter();
  const [values, setValues] = useState<Values>({ id: "", password: "", confirm: "", name: "" });
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  function change(name: FieldName, value: string) {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    setFailure("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return; // 두 번 눌러도 한 번만 보냅니다.
    const form = event.currentTarget;
    const found: Partial<Values> = {};
    for (const { name, empty } of fields) {
      if (!values[name].trim()) found[name] = empty;
    }
    if (!found.confirm && values.confirm !== values.password) found.confirm = "비밀번호가 서로 다릅니다.";
    setErrors(found);
    const first = fields.find(({ name }) => found[name]);
    if (first) return form.querySelector<HTMLInputElement>(`[name="${first.name}"]`)?.focus();

    setFailure("");
    setSending(true);
    try {
      await signup({ id: values.id.trim(), password: values.password, name: values.name.trim() });
      router.push("/");
      openLogin();
      notice("가입이 완료되었습니다. 로그인해 주세요.");
    } catch (reason) {
      setFailure(reason instanceof Error ? reason.message : "가입하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="signup" className="page" aria-labelledby="signup-title">
      <HomeLink homeId={null} className="signup-logo">
        <Image src="/images/logo-gray.svg" width={167} height={54} alt="이방저방 홈으로" priority />
      </HomeLink>
      <form className="signup-form" onSubmit={submit} noValidate>
        <h1 id="signup-title">회원가입</h1>
        <div className="signup-fields">
          {fields.map(({ name, label, type, autoComplete }) => (
            <div className="signup-field" key={name}>
              <label htmlFor={`signup-${name}`}>{label}<span className="required">필수*</span></label>
              <input
                id={`signup-${name}`} className="field" name={name} type={type} autoComplete={autoComplete} autoCapitalize="none" required
                value={values[name]} onChange={(event) => change(name, event.target.value)}
                aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `signup-${name}-error` : undefined}
              />
              {errors[name] && <p className="field-error" id={`signup-${name}-error`}>{errors[name]}</p>}
            </div>
          ))}
        </div>
        {failure && <p className="field-error" role="alert">{failure}</p>}
        <button type="submit" className="signup-submit" aria-disabled={sending}>{sending ? "가입하는 중…" : "가입하기"}</button>
      </form>
    </section>
  );
}
