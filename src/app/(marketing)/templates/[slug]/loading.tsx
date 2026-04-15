import { Skeleton } from "@/components/ui/skeleton";

export default function TemplateDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Skeleton className="h-4 w-64 max-w-full" />
      <div className="mt-8 flex gap-2">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Skeleton className="h-12 w-full max-w-xl" />
          <Skeleton className="mt-4 h-20 w-full max-w-2xl" />
        </div>
        <div className="lg:col-span-5">
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <Skeleton className="aspect-[16/10] w-full rounded-2xl lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    </div>
  );
}
