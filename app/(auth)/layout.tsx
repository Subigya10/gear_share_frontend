import Logo from "@/components/Logo";

// Shared by login, signup and forget password:
// picture on the left, the form on the right
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <aside className="hidden flex-col p-10 md:flex">
        <Logo />
        <h2 className="mt-8 text-4xl font-bold">
          Create, Rent, <span className="text-blue-500">Inspire</span>
        </h2>
        <div className="gear-picture mt-6 flex-1" />
      </aside>

      <main className="flex items-center justify-center bg-[#0e1640] p-6">
        <div className="w-full max-w-sm">
          <div className="mb-6 md:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}