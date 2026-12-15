import { Action } from '@/components/action'
import { DataTable } from '@/components/data-table'
import { Status } from '@/components/status'
const sampleRental = ['CAT 306 CR Mini Excavator', 'Aug 12, 2026', 'Aug 13, 2026']
const paid = <Status tone="positive">Paid</Status>
const completed = <Status tone="positive">Completed</Status>
export function CustomerRentals() {
  return <DataTable headers={['Equipment', 'Start date', 'End date', 'Booking date', 'Total', 'Payment', 'Status']} rows={[[...sampleRental, 'Aug 7, 2026', '$570', paid, completed]]} />
}
export function CustomerFavorites() {
  return <DataTable headers={['Equipment', 'Category', 'Rental price', 'Actions']} rows={[[ 'Canon EOS R5 Camera', 'Photography', '$85 / day',
  <div className="table-actions" key="actions">
    <Action href="/equipment/item-2/">View details</Action>
    <Action>Remove favorite</Action>

  </div>]]} />
}
export function OwnerRentals() {
  return <DataTable headers={['Customer', 'Equipment', 'Start date', 'End date', 'Quantity', 'Total', 'Payment', 'Status']} rows={[[<Identity key="customer" name="Alex Morgan" detail="alex@example.com" />, ...sampleRental, 1, '$570', paid, completed]]} />
}
export function AdminRentals() {
  return <DataTable headers={['Customer', 'Owner', 'Equipment', 'Start date', 'End date', 'Quantity', 'Total', 'Payment', 'Status']} rows={[[<Identity key="customer" name="Alex Morgan" detail="alex@example.com" />, <Identity key="owner" name="Jordan Lee" detail="jordan@example.com" />, ...sampleRental, 1, '$570', paid, <select key="status" aria-label="Booking status" defaultValue="Completed"><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select>]]} />
}

function Identity({ name, detail }: { name: string; detail: string }) {
  return <div><strong>{name}</strong><p className="muted">{detail}</p></div>
}

export function OwnerEquipment() {
  return <DataTable headers={['Equipment', 'Category', 'Rental price', 'Quantity', 'Status', 'Actions']} rows={[]} />
}

export function AdminEquipment() {
  return <DataTable headers={['Equipment', 'Owner', 'Category', 'Rental price', 'Quantity', 'Status', 'Actions']} rows={[]} />
}

export function AdminUsers() {
  return <DataTable headers={['Name', 'Email', 'Role', 'Registered', 'Actions']} rows={[]} />
}
