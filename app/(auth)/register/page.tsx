"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Field from "@/components/Field";
import { RegisterForm } from "@/lib/schemas";

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: classValidatorResolver(RegisterForm),
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <h1 className="text-2xl font-bold">Create your account</h1>
      <p className="mb-6 text-slate-300">Join GearShare to rent, lend and manage creator gear.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Full name" error={errors.fullName?.message}>
          < input className="input" placeholder="Enter your full name" {...register("fullName")} />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          < input className="input" type="email" placeholder="Enter your email" {...register("email")} />
        </Field>

        <Field label="Phone number" error={errors.phone?.message}>
          < input className="input" type="tel" placeholder="98XXXXXXXX" {...register("phone")} />
        </Field>

        <Field label="City" error={errors.city?.message}>
          < input className="input" placeholder="Enter your city" {...register("city")} />
        </Field>

        <Field label="Gender" error={errors.gender?.message}>
          <select className="input" defaultValue="" {...register("gender")}>
            <option value="" disabled>Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </Field>

        <Field label="Password" error={errors.password?.message}>
          < input className="input" type="password" placeholder="Create a password" {...register("password")} />
        </Field>

        <Field label="Confirm password" error={errors.confirmPassword?.message}>
          < input className="input" type="password" placeholder="Type it again" {...register("confirmPassword")} />
        </Field>

        <button type="submit" className="button w-full">Sign up</button>
      </form>

      <p className="mt-5 text-sm">
        Already have an account? < Link href="/login" className="text-blue-400">Login</ Link>
      </p>
    </>
  );
}