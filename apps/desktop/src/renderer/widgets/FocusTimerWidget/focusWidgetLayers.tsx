

export function FocusWidgetLayers({children}: {children: React.ReactNode}) {
  return (
    <section
      className="flex flex-row items-center justify-around
      gap-auto p-[20px] w-full h-[350px]
      c-border-t"
    >
      {children}
    </section>
  );
}