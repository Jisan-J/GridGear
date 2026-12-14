import { Action } from '@/components/action'
import { Field, Options } from '@/components/field'
import { Status } from '@/components/status'
import { FiArrowRight } from 'react-icons/fi'
import { categories, initialItems } from '@/data/market'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function EquipmentFields({ editing = false }: { editing?: boolean }) {
  return <Card className="glass padded">
    <div className="form-stack">
      <div className="form-grid">
        <Field label="Equipment name">
          <Input defaultValue={editing ? 'CAT 306 CR Mini Excavator' : undefined} placeholder="e.g. CAT 306 CR Mini Excavator" />
        </Field>
        <Options label="Category" options={categories.map(([name]) => name)} />


        <Field label="Location"><Input placeholder="City, State" defaultValue={editing ? 'Austin, TX' : undefined} />
        </Field>
        <Field label="Rental price ($)"><Input type="number" placeholder="0.00" defaultValue={editing ? 285 : undefined} />
        </Field>

        <Options label="Rental type" options={['Daily', 'Weekly', 'Monthly']} />


        <Field label="Available quantity"><Input type="number" defaultValue={editing ? 2 : 1} />
        </Field>


        <Options label="Condition" options={['Excellent', 'Good', 'Fair']} />

        <Field label="Brand"><Input defaultValue={editing ? 'CAT' : undefined} /></Field>
        <Field label="Model"><Input defaultValue={editing ? '306 CR' : undefined} /></Field>
        <Field label="Equipment image"><Input type="file" accept="image/*" /></Field>

      </div>
      <Field label="Description">
        <textarea defaultValue={editing ? initialItems[0].description : undefined} /></Field>
      <Field label="Rental terms and conditions"><textarea defaultValue={editing ? initialItems[0].terms : undefined} /></Field>
      <div className="flex items-center gap-2 flex-wrap">
        <p className="muted">Owner: Jordan Lee</p>
        <Status tone={editing ? 'positive' : 'neutral'}>{editing ? 'Approved' : 'Pending admin approval'}</Status>
      </div>
      <Action kind="primary">{editing ? 'Save changes' : 'Submit for review'} <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
      </Action>
    </div>
  </Card>
}
