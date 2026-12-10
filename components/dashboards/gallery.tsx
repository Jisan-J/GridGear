import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { FiArrowRight, FiBox, FiHeart, FiShield } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { Card } from '@/components/ui/card'

const roles:[string,string,string,IconType][]=[
  ['Customer','View rentals, saved gear, and the customer profile.','customer',FiHeart],
  ['Owner','See listings, add equipment, and review incoming rentals.','owner',FiBox],
  ['Admin','Preview user management, listing review, and rental oversight.','admin',FiShield],
]

export function DashboardIndex() {
  return <main className="shell main"><Heading level={1} label="UI DESIGN PREVIEW" title="Explore the dashboards" copy="Each workspace is a separate static layout. No account or role selection is required."/><div className="gear-grid">{roles.map(([role,copy,id,Icon])=><Card className="glass padded" key={id}><span className="icon-tile mb-4"><Icon size={20} className="shrink-0" aria-hidden="true"/></span><Heading title={role} copy={copy}/><Action href={`/dashboards/${id}/`} kind="primary">Open workspace <FiArrowRight size={17} className="shrink-0" aria-hidden="true"/></Action></Card>)}</div><section className="home-section"><Heading title="Booking and checkout screens" copy="Standalone previews of the booking dialog, payment form, and confirmation."/><div className="flex flex-wrap gap-2"><Action href="/booking/">Booking dialog</Action><Action href="/checkout/">Checkout</Action><Action href="/checkout/success/">Payment confirmation</Action></div></section></main>
}
