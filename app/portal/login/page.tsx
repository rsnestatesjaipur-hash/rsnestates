import LoginForm from "@/components/portal/LoginForm";

export const metadata = {
  title: "Admin Login | RSN Estates",
  description:
    "Secure administrator login for RSN Estates.",
};

interface LoginPageProps {
  searchParams: Promise<{
    reason?: string;
  }>;
}

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const { reason } = await searchParams;

  const isBlocked = reason === "blocked";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {/* ================================================
            Logo
        ================================================ */}

        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            RSN Estates
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Administrator Portal
          </p>
        </div>

        {/* ================================================
            Blocked Account Message
        ================================================ */}

        {isBlocked && (
          <div
            role="alert"
            className="mt-8 rounded-xl border border-red-200 bg-red-50 p-4 text-center dark:border-red-900 dark:bg-red-950/40"
          >
            <h2 className="font-semibold text-red-800 dark:text-red-300">
              Account Access Restricted
            </h2>

            <p className="mt-2 text-sm leading-6 text-red-700 dark:text-red-300">
              Your access to RSN Estates has been temporarily
              blocked by the administrator. Please contact the
              administrator for further assistance.
            </p>
          </div>
        )}

        {/* ================================================
            Login Form
        ================================================ */}

        <div className="mt-10">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}