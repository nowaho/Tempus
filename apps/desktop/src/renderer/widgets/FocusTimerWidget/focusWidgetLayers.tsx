

export function FocusWidgetLayers({children, className = ""}: {children: React.ReactNode; className?: string}) {
  return (
    <section
      className={`flex flex-row items-center justify-around
      gap-auto p-[20px] w-full h-[350px]
      ${className}`}
    >
      {children}
    </section>
  );
}
