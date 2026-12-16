import { categories } from '@/data/market'
import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaStar } from 'react-icons/fa'
import { FiArrowRight, FiChevronRight, FiClock, FiCreditCard, FiShield, FiTag } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
/* import { GearCards } from '@/components/gear-cards'
 */import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getHomePageEquipment } from '@/lib/api/equipments'
import { EquipmentDataType } from '@/lib/eqtype'
import EquipmentCard from './equipment-card'
import { EquipmentCardGridSkeleton } from './equipment-skeletons'

const benefits: [IconType, string, string][] = [[FiTag, 'Fair, upfront pricing', 'Compare rates and see what you’ll pay before you book.'], [FiShield, 'Verified equipment owners', 'Rent from owners whose listings have been reviewed.'], [FiClock, 'Flexible rental periods', 'Book by the day, week, or month to suit your project.'], [FiCreditCard, 'Secure checkout', 'A clear checkout with a full summary of your rental.']]
const reviews = [
  ['Maya R.', 'Site manager', 'Found the right excavator and had it on site the next morning. Much easier than calling around.'],
  ['Devon L.', 'Photographer', 'The camera kit was exactly as listed. I could take on a bigger shoot without buying new gear.'],
  ['Priya S.', 'Event producer', 'We booked the PA system for a weekend event. Clear pricing and a smooth handoff.'],
  ['Elliot M.', 'Small business owner', 'I only needed a generator for two days. Renting one nearby saved money and storage space.'],
]

function FeaturedEquipmentHeading() {
  return (
    <Heading
      label="READY TO RENT"
      title="Featured equipment"
      copy="Explore top picks from our equipment marketplace."
      action={
        <Action href="/equipment/">
          View all equipment
          <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
        </Action>
      }
    />
  )
}

async function FeaturedEquipmentSection() {
  const rentals: EquipmentDataType[] = await getHomePageEquipment()

  return (
    <section className="home-section">
      <FeaturedEquipmentHeading />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mt-8">
        {rentals.length > 0 ? (
          rentals.map((equipment) => (
            <EquipmentCard key={equipment._id} equipment={equipment} />
          ))
        ) : (
          <div className="col-span-full text-center py-16 rounded-2xl border border-white/10 bg-[#1B1628]/80">
            <p className="text-[#A1A1AA]">
              No featured equipment available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function FeaturedEquipmentSkeleton() {
  return (
    <section className="home-section" aria-busy="true">
      <FeaturedEquipmentHeading />
      <EquipmentCardGridSkeleton
        count={3}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mt-8"
      />
    </section>
  )
}

export function Home() {
  return <main className="shell main home">
    <section className="hero" aria-labelledby="hero-title">

      <div className="hero-art">
        <Image src="/images/hero.webp" alt="Yellow excavator on a rocky jobsite at dusk" fill priority sizes="100vw" />
        </div>

      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-kicker">
          <i /> THE EQUIPMENT RENTAL MARKETPLACE</p>
        <h1 id="hero-title">The right gear.<br /><span>Right when you need it.</span></h1>
        <p className="hero-copy">Rent professional equipment from trusted local owners. From job sites to creative shoots, get the gear to get it done.</p>
        <div className="flex gap-3 flex-wrap">
          <Action kind="primary" href="/equipment/">Explore equipment <FiArrowRight size={18} className="shrink-0" aria-hidden="true" />
          </Action>

          <Action href="/dashboards/owner/add-equipment/">List your equipment</Action>
        </div>
      </div>


      <div className="hero-caption">
        <span className="caption-icon"><FiShield size={19} className="shrink-0" aria-hidden="true" /></span>
        <span><strong>Verified listings</strong><small>Rent with confidence</small></span>
      </div>
    </section>


    <section className="home-section">
      <div title="Browse by category" />
      <div className="category-grid">
        {categories.map(([name, Icon]) => (
          <Button
            asChild
            key={name}
            variant="outline"
            className="glass category-card"
          >
            <Link href={`/equipment?category=${encodeURIComponent(name)}`}>
              <span className="icon-tile">
                <Icon size={23} className="shrink-0" aria-hidden="true" />
              </span>
              <span>{name}</span>
              <FiChevronRight
                size={15}
                className="shrink-0"
                aria-hidden="true"
              />
            </Link>
          </Button>
        ))}
      </div>
    </section>


    <Suspense fallback={<FeaturedEquipmentSkeleton />}>
      <FeaturedEquipmentSection />
    </Suspense>


    <section className="home-section">
      <Heading label="BUILT FOR YOUR NEXT PROJECT" title="Why rent with GearGrid?" />
      <div className="info-grid">
        {benefits.map(([Icon, title, copy]) => <Card className="glass info-card" key={title}>
          <span className="icon-tile"><Icon size={20} className="shrink-0" aria-hidden="true" /></span>
          <h3>{title}</h3>
          <p className="muted">{copy}</p></Card>)}
      </div>
    </section>


    <section className="home-section">
      <Heading label="CUSTOMER REVIEWS" title="Trusted by people who get things done" />
      <div className="info-grid">{reviews.map(([name, job, quote]) => <Card className="glass info-card" key={name}>
        <div className="stars flex gap-1" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <FaStar key={i} size={14} className="shrink-0" aria-hidden="true" />)}
        </div>
        <p className="review">“{quote}”</p>
        <h3>{name}</h3>
        <p className="muted">{job}</p></Card>)}
      </div>
    </section>
  </main>
}
