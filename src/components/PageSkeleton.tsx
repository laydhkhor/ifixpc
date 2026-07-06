type PageSkeletonProps = {
  isAuthPage?: boolean;
};

export default function PageSkeleton({ isAuthPage = false }: PageSkeletonProps) {
  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-slate-950 p-4 md:p-6 lg:p-10">
        <div className="mx-auto flex min-h-[600px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/5 bg-slate-900 md:rounded-[40px]">
          <div className="flex-1 p-6 sm:p-8 md:p-12 lg:p-16">
            <div className="loading-skeleton mb-8 h-12 w-36 rounded-xl" />
            <div className="loading-skeleton mb-3 h-10 w-64 rounded-xl" />
            <div className="loading-skeleton mb-10 h-5 w-80 max-w-full rounded-lg" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="loading-skeleton h-14 rounded-2xl" />
              <div className="loading-skeleton h-14 rounded-2xl" />
            </div>
            <div className="mt-8 space-y-4">
              <div className="loading-skeleton h-14 rounded-2xl" />
              <div className="loading-skeleton h-14 rounded-2xl" />
              <div className="loading-skeleton h-14 rounded-2xl" />
            </div>
          </div>
          <div className="loading-skeleton hidden flex-1 md:block" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-28">
      <section className="container-custom py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="loading-skeleton mb-6 h-8 w-48 rounded-full" />
            <div className="loading-skeleton mb-4 h-14 w-full max-w-xl rounded-2xl" />
            <div className="loading-skeleton mb-8 h-14 w-4/5 rounded-2xl" />
            <div className="loading-skeleton mb-4 h-5 w-full max-w-lg rounded-lg" />
            <div className="loading-skeleton mb-10 h-5 w-3/4 rounded-lg" />
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="loading-skeleton h-14 w-full rounded-xl sm:w-44" />
              <div className="loading-skeleton h-14 w-full rounded-xl sm:w-44" />
            </div>
          </div>
          <div className="loading-skeleton aspect-[16/10] rounded-3xl" />
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-custom grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-3xl border border-slate-100 p-6">
              <div className="loading-skeleton mb-6 h-12 w-12 rounded-xl" />
              <div className="loading-skeleton mb-3 h-6 w-2/3 rounded-lg" />
              <div className="loading-skeleton h-4 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
