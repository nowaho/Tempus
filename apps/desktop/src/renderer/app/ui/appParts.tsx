function Layout({children}: {children: React.ReactNode}) {
  return  (
    <div className="flex flex-col h-screen bg-page">
      {children}
    </div>
    )
}
 function Content({children}: {children: React.ReactNode}) {
return(
  <main className="flex flex-row items-start h-full gap-x-5 p-5 overflow-y-auto overflow-x-hidden [scrollbar-gutter:stable]">
    {children}
  </main>
)
}
 function Header({children}: {children: React.ReactNode}) {
  return (
    <header>
      {children}
    </header>
    )
}

export const Main = { Layout, Content, Header}