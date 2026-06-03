import TripForm from "@/components/planner/TripForm";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16 bg-stone-50">
      <div className="w-full max-w-xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">Haven</h1>
          <p className="mt-2 text-base text-stone-500">
            Find your haven. Plan your escape.
          </p>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <TripForm />
        </div>

        <p className="mt-6 text-center text-xs text-stone-400">
          Powered by AI · Every pick explained
        </p>
      </div>
    </div>
  );
}
