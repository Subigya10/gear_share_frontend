"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Field from "@/components/Field";
import { ForgetPasswordForm } from "@/lib/schemas";

export default function ForgetPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<ForgetPasswordForm>({
    resolver: classValidatorResolver(ForgetPasswordForm),
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <h1 className="text-2xl font-bold">Forgot password?</h1>
      <p className="mb-6 text-slate-300">Enter your email and we will send you a reset link.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Email" error={errors.email?.message}>
          < input className="input" type="email" placeholder="Enter your email" {...register("email")} />
        </Field>

        <button type="submit" className="button w-full">Send reset link</button>
      </form>

      <p className="mt-5 text-sm">
        < Link href="/login" className="text-blue-400">Back to login</ Link>
      </p>
    </>
  );
}