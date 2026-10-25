export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-4 text-center">
      <h1 className="text-[8rem] font-extrabold leading-none tracking-tight text-green-500 sm:text-[12rem] lg:text-[16rem]">
        404
      </h1>
      <p className="mt-4 text-xl font-semibold text-neutral-100 sm:text-2xl">
        Page not found
      </p>
      <p className="mt-2 max-w-md text-sm text-neutral-400 sm:text-base">
        The page you are looking for does not exist or has been moved.
      </p>
    </main>
  );
}


export const Component = NotFoundPage