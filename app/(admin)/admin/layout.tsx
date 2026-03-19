import { AdminSidebar } from "@/components/admin/admin-sidebar"

export const metadata = {
  title: "CoilMat Admin",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add auth check — redirect to login if not authenticated
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <AdminSidebar />
      <main className="flex-1 overflow-x-hidden">
        <div className="p-4 lg:p-6">{children}</div>
      </main>
    </div>
  )
}
