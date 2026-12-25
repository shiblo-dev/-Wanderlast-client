import { Suspense } from "react";
import LoginForm from "@/components/login-form";
import { Skeleton } from "@/components/ui/skeleton";
import { getSafeNextPath } from "@/lib/safe-next-path";

async function LoginSection({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const { next } = await searchParams;
  const callbackUrl = getSafeNextPath(next);

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm callbackUrl={callbackUrl} />
      </div>
    </div>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
          <Skeleton className="h-[380px] w-full max-w-sm rounded-2xl" />
        </div>
      }
    >
      <LoginSection searchParams={searchParams} />
    </Suspense>
  );
}
