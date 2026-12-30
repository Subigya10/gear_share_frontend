import Link from "next/link";
import Logo from "@/components/Logo";

const features = [
  { title: "Rent", text: "Borrow cameras, lights and mics for your next shoot." },
  { title: "Lend", text: "List the gear you are not using and earn from it." },
  { title: "Create", text: "Make your project without buying everything." },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6">
      <header className="flex items-center justify-between py-5">
        <Logo />
        <nav className="flex items-center gap-5">
          < Link href="/login">Login</ Link>
          < Link href="/register" className="button">Sign up</ Link>
        </nav>
      </header>

      <main className="flex flex-1 flex-col justify-center py-12">
        <h1 className="text-5xl font-bold">
          Create, Rent, <span className="text-blue-500">Inspire</span>
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          Rent and share creator gear with people near you.
        </p>
        <div className="mt-8">
          < Link href="/register" className="button">Get started</ Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl bg-[#111a44] p-5">
              <h2 className="text-xl font-bold">{feature.title}</h2>
              <p className="mt-2 text-slate-300">{feature.text}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-5 text-sm text-slate-400">GearShare</footer>
    </div>
  );
}