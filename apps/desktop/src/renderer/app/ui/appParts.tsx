function Layout({children}: {children: React.ReactNode}) {
  return  (
    <div className="flex flex-col h-screen bg-(image:--bg-linear-main) bg-cover bg-center bg-no-repeat bg-fixed">
      {children}
    </div>
    )
}
 function Content({children}: {children: React.ReactNode}) {
return(
  <main className="flex flex-row h-full gap-[17px] p-[17px] overflow-y-auto">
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