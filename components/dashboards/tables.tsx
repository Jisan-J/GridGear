import { Action } from '@/components/action'
import { DataTable } from '@/components/data-table'
import { Status } from '@/components/status'
/* import { initialItems, initialMembers, money } from '@/data/market'
 */
const sampleRental = ['CAT 306 CR Mini Excavator', 'Aug 12, 2026', 'Aug 13, 2026']
const paid = <Status tone="positive">Paid</Status>
const completed = <Status tone="positive">Completed</Status>
export function CustomerRentals() {
  return <DataTable headers={['Equipment', 'Start date', 'End date', 'Booking date', 'Total', 'Payment', 'Status']} rows={[[...sampleRental, 'Aug 7, 2026', '$570', paid, completed]]} />
}
export function CustomerFavorites() {
  return <DataTable headers={['Equipment', 'Category', 'Rental price', 'Actions']} rows={[[initialItems[1].name, 'Photography', '$85 / day',
  <div className="table-actions">
    <Action href="/equipment/item-2/">View details</Action>
    <Action>Remove favorite</Action>

  </div>]]} />
}
export function OwnerRentals() {
  return <DataTable headers={['Customer', 'Equipment', 'Start date', 'End date', 'Quantity', 'Total', 'Payment', 'Status']} rows={[[<Identity name="Alex Morgan" detail="alex@example.com" />, ...sampleRental, 1, '$570', paid, completed]]} />
}
export function AdminRentals() {
  return/*  <DataTable headers={['Customer', 'Owner', 'Equipment', 'Start date', 'End date', 'Quantity', 'Total', 'Payment', 'Status']} rows={[[<Identity name="Alex Morgan" detail="alex@example.com" />, <Identity name="Jordan Lee" detail="jordan@example.com" />, ...sampleRental, 1, '$570', paid, <select aria-label="Booking status" defaultValue="Completed"><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select>]]} /> */
}

function Identity({ name, detail }: { name: string; detail: string }) {
  return <div><strong>{name}</strong><p className="muted">{detail}</p></div>
}

export function OwnerEquipment() {
  return <DataTable headers={['Equipment', 'Category', 'Rental price', 'Quantity', 'Status', 'Actions']} rows={[initialItems[0], initialItems[2], initialItems[4], initialItems[6]].map(i => [i.name, i.category, `${money(i.price)} / day`, i.quantity, <Status tone={i.status === 'Approved' ? 'positive' : 'neutral'}>{i.status}</Status>, <div className="table-actions"><Action href={`/equipment/item-${i.id}/`}>View</Action><Action href="/dashboards/owner/edit-equipment/">Edit</Action><Action>Delete</Action></div>])} />
}

export function AdminEquipment() {
  return {/* <DataTable headers={['Equipment', 'Owner', 'Category', 'Rental price', 'Quantity', 'Status', 'Actions']} rows={initialItems.map(i => [i.name, i.owner === 'owner' ? 'Jordan Lee' : 'Studio Supply Co.', i.category, `${money(i.price)} / day`, i.quantity, <Status tone={i.status === 'Approved' ? 'positive' : 'neutral'}>{i.status}</Status>, <div className="table-actions"><Action>Approve</Action><Action>Reject</Action><Action href="/dashboards/admin/edit-equipment/">Edit</Action><Action>Delete</Action></div>])} /> */}
}

export function AdminUsers() {
  return {/* <DataTable headers={['Name', 'Email', 'Role', 'Registered', 'Actions']} rows={initialMembers.map((m, i) => [m.name, m.email, <select aria-label={`Role for ${m.name}`} defaultValue={m.role}><option>Customer</option><option>Owner</option><option>Admin</option></select>, ['Aug 1, 2026', 'Jul 21, 2026', 'Jun 12, 2026', 'Aug 3, 2026'][i], <Action>Remove user</Action>])} /> */}
}
