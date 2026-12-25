import { Suspense } from "react";
import LoginRequired from "@/components/login-required";
import { Skeleton } from "@/components/ui/skeleton";
import { getSafeNextPath } from "@/lib/safe-next-path";

async function LoginRequiredSection({
  searchParams,
}: Pick<PageProps<"/login-required">, "searchParams">) {
  const { next } = await searchParams;
  return <LoginRequired nextPath={getSafeNextPath(next)} />;
}

function LoginRequiredFallback() {
  return (
    <section className="mx-auto w-full max-w-md px-4 py-14 sm:px-6 sm:py-20">
      <Skeleton className="h-[420px] w-full rounded-2xl" />
    </section>
  );
}

export default function LoginRequiredPage({
  searchParams,
}: PageProps<"/login-required">) {
  return (
    <Suspense fallback={<LoginRequiredFallback />}>
      <LoginRequiredSection searchParams={searchParams} />
    </Suspense>
  );
}
