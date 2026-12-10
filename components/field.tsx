import type { ReactNode } from 'react'
import { Input } from '@/components/ui/input'

export function Field({label,children}:{label:string;children?:ReactNode}) {
  return <label className="field">{label}{children??<Input placeholder={label}/>}</label>
}

export function Options({label,options}:{label:string;options:readonly string[]}) {
  return <Field label={label}><select>{options.map(option=><option key={option}>{option}</option>)}</select></Field>
}
