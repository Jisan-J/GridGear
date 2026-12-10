import { OwnerEquipment } from '@/components/dashboards/tables'
import { OwnerFrame } from '@/components/dashboards/frame'
import { Action } from '@/components/action'
import { FiPlus } from 'react-icons/fi'
export default function Page() { return <OwnerFrame active="My Equipment" action={<Action href="/dashboards/owner/add-equipment/" kind="primary"><FiPlus size={17} className="shrink-0" aria-hidden="true"/> Add equipment</Action>}><OwnerEquipment/></OwnerFrame> }
