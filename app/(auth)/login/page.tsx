"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Field from "@/components/Field";
import { LoginForm } from "@/lib/schemas";

export default function LoginPage() {
  // register connects a box, handleSubmit validates, errors holds messages
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: classValidatorResolver(LoginForm),
  });

  // Runs only when every rule passes
  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mb-6 text-slate-300">Log in to rent and share creator gear.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Email" error={errors.email?.message}>
          < input className="input" type="email" placeholder="Enter your email" {...register("email")} />
        </Field>

        <Field label="Password" error={errors.password?.message}>
          < input className="input" type="password" placeholder="Enter your password" {...register("password")} />
        </Field>

        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2">
            < input type="checkbox" /> Remember me
          </label>
          < Link href="/forget-password">Forgot password?</ Link>
        </div>

        <button type="submit" className="button w-full">Login</button>
      </form>

      <p className="mt-5 text-sm">
        New here? < Link href="/register" className="text-blue-400">Create an account</ Link>
      </p>
    </>
  );
}