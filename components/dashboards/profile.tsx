import { Action } from '@/components/action'
import { Field } from '@/components/field'
import { FiUser } from 'react-icons/fi'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function Profile({ name, email, address = '' }: { name: string; email: string; address?: string }) {
  return <Card className="glass padded"><div className="form-stack"><div className="profile-avatar"><FiUser size={27} className="shrink-0" aria-hidden="true" /></div><div className="form-grid"><Field label="Name"><Input defaultValue={name} /></Field><Field label="Email"><Input type="email" defaultValue={email} /></Field><Field label="Phone number"><Input type="tel" placeholder="(555) 000-0000" /></Field><Field label="Address"><Input defaultValue={address} placeholder="Street address" /></Field></div><Field label="Profile image"><Input type="file" accept="image/*" /></Field><Action kind="primary">Save profile</Action></div></Card>
}
