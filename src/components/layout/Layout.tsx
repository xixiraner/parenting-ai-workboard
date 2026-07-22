import { DesktopSidebar, MobileTabBar } from './Sidebar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-primary w-full overflow-x-hidden">
      <DesktopSidebar />
      <MobileTabBar />
      <main className="min-h-screen w-full pb-20 md:pb-0 md:ml-56">
        <div className="p-4 md:p-6 lg:p-8 max-w-5xl">
          {children}
        </div>
      </main>
    </div>
  )
}
