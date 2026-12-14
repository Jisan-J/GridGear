import { FiArrowRight, FiCheck, FiCreditCard } from 'react-icons/fi'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { Field } from '@/components/field'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function BookingPreview() {
  return <main className="shell main"><Card role="region" aria-label="Booking dialog design" className="auth glass padded"><Heading level={1} label="BOOKING DIALOG PREVIEW" title="Book CAT 306 CR Mini Excavator"/><div className="form-stack"><div className="form-grid"><Field label="Rental start date"><Input type="date"/></Field><Field label="Rental end date"><Input type="date"/></Field><Field label="Required quantity"><Input type="number" defaultValue={1}/></Field><Field label="Contact number"><Input type="tel"/></Field></div><Field label="Delivery address"/><Field label="Additional notes"><textarea/></Field><p className="muted">Example quote · 2 days · 1 unit</p><div className="summary"><span>Rental total</span><strong>$570</strong></div><Action kind="primary">Continue to payment <FiArrowRight size={17} className="shrink-0" aria-hidden="true"/></Action></div></Card></main>
}

export function CheckoutPreview() {
  return <main className="shell main"><Card className="auth glass padded"><Heading level={1} label="CHECKOUT PREVIEW" title="Review and pay" copy="Stripe checkout design. No payment is processed."/><dl className="detail-specs"><div><dt>Equipment</dt><dd>CAT 306 CR Mini Excavator</dd></div><div><dt>Rental duration</dt><dd>2 days</dd></div><div><dt>Quantity</dt><dd>1</dd></div><div><dt>Delivery address</dt><dd>124 Cedar Lane, Austin, TX</dd></div></dl><div className="form-stack"><Field label="Card number"><Input readOnly placeholder="•••• •••• •••• ••••"/></Field><div className="form-grid"><Field label="Expiration"><Input readOnly placeholder="MM / YY"/></Field><Field label="Security code"><Input readOnly placeholder="CVC"/></Field></div><div className="summary"><span>Total</span><strong>$570</strong></div><Action kind="primary"><FiCreditCard size={18} className="shrink-0" aria-hidden="true"/> Pay $570</Action></div></Card></main>
}

export function SuccessPreview() {
  return <main className="shell main"><Card className="auth glass padded"><span className="icon-tile mb-4"><FiCheck size={24} className="shrink-0" aria-hidden="true"/></span><Heading level={1} label="CONFIRMATION PREVIEW" title="Your rental is booked" copy="Example confirmation for CAT 306 CR Mini Excavator. No payment was taken."/><div className="summary"><span>2 days · 1 unit</span><strong>$570</strong></div><div className="mt-4"><Action href="/dashboards/customer/" kind="primary">View my rentals <FiArrowRight size={17} className="shrink-0" aria-hidden="true"/></Action></div></Card></main>
}
