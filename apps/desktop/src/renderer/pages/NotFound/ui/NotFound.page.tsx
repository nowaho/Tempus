import { motion } from "framer-motion";

export function NotFoundPage() {
  return (
    <motion.main 
      className="flex min-h-screen w-full flex-col items-center justify-center px-4 text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h1 className="text-[8rem] font-extrabold leading-none tracking-tight text-foreground-secondary sm:text-[12rem] lg:text-[16rem]">
        404
      </h1>
      <p className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
        Page not found
      </p>
      <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
        The page you are looking for does not exist or has been moved.
      </p>
    </motion.main>
  );
}


export const Component = NotFoundPage
