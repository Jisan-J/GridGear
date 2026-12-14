import { categories } from '@/data/market'
import { FiSearch } from 'react-icons/fi'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { Options } from '@/components/field'
/* import { GearCards } from '@/components/gear-cards'
 */import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function Catalog() {
  return <main className="shell main pb-0">
    <Heading level={1} label="THE MARKETPLACE" title="All equipment" copy="Find professional gear for your next project." />
    <Card className="glass filters">
      <label className="search-field"><FiSearch size={19} className="shrink-0" aria-hidden="true" /><Input type="search" aria-label="Search equipment or location" placeholder="Search equipment or location" />
      </label>
      <Options label="Category" options={['All categories', ...categories.map(([c]) => c)]} />
      <Options label="Rental type" options={['Any period', 'Daily', 'Weekly', 'Monthly']} />
      <Options label="Price range" options={['Any price', 'Under $100', '$100–$200', 'Over $200']} />
      <Options label="Availability" options={['Any availability', 'Available', 'Unavailable']} />
    </Card>
    <div className="catalog-bar">
      <p className="muted">6 listings</p>
      <div className="flex gap-2 flex-wrap">
        <Action>Reset filters</Action>
        <select aria-label="Sort equipment">
          <option>Featured</option>
          <option>Price: low to high</option>
          <option>Price: high to low</option>
          <option>Recently added</option>
        </select>
      </div>
    </div>
  </main>
}
