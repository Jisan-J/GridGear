import { AdminFrame } from '@/components/dashboards/frame'
import { AdminUsers } from '@/components/dashboards/tables'

export default function Page() {
  return (
    <AdminFrame active="All Users">
      <AdminUsers />
    </AdminFrame>
  )
}