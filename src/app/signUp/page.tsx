import { Suspense } from "react";
import SignupForm from "@/components/SignUpForm";
import { Skeleton } from "@/components/ui/skeleton";
import { getSafeNextPath } from "@/lib/safe-next-path";

async function SignUpSection({
  searchParams,
}: Pick<PageProps<"/signUp">, "searchParams">) {
  const { next } = await searchParams;
  const callbackUrl = getSafeNextPath(next);

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignupForm callbackUrl={callbackUrl} />
      </div>
    </div>
  );
}

export default function SignUpPage({ searchParams }: PageProps<"/signUp">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
          <Skeleton className="h-[440px] w-full max-w-sm rounded-2xl" />
        </div>
      }
    >
      <SignUpSection searchParams={searchParams} />
    </Suspense>
  );
}
