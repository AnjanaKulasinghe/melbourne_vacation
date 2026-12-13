import { useEffect, useMemo, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, CalendarDays, CarFront, Check, ChevronDown, ChevronUp, Clock3, Copy, ExternalLink, MapPin, Moon, Sparkles, Sun, WalletCards, X } from 'lucide-react'
import { itinerary } from './data/itinerary'
import { tripConfig } from './data/tripConfig'
import type { BookingStatus, CostRange, ItineraryDay } from './types/itinerary'
import { dayBudgetTotal, destinationCount, durationDays, formatCountdown, formatDate, mapsUrl, melbourneDate, money, nightCount, tripEnd, tripStart, weekday } from './utils/itinerary'

const statusLabel: Record<BookingStatus, string> = {
  confirmed: 'Confirmed', 'booking-required': 'Booking required', pending: 'Pending confirmation', optional: 'Optional', free: 'Free admission',
}
const categoryLabel: Record<string, string> = {
  arrival: 'Arrival', celebration: 'Celebration', wildlife: 'Wildlife', city: 'City day', shopping: 'Shopping', dining: 'Dining',
  fireworks: 'New Year’s Eve', aquarium: 'Aquarium', coast: 'By the bay', relaxation: 'Slow day', railway: 'Railway', science: 'Discovery', departure: 'Departure',
}
const imagePath = (image?: string) => `${import.meta.env.BASE_URL}images/${image || 'melbourne-hero.webp'}`
const tripDateRange = (options: Intl.DateTimeFormatOptions) => `${formatDate(tripConfig.startDate, options)} - ${formatDate(tripConfig.endDate, options)}`
const tripSeason = `${tripConfig.startDate.slice(0, 4)}/${tripConfig.endDate.slice(2, 4)}`

function getCurrentDay() {
  const today = melbourneDate()
  return itinerary.find(day => day.date === today)?.id
}

function Hero() {
  const [now, setNow] = useState(new Date())
  const titleWords = tripConfig.title.trim().split(/\s+/)
  const titleAccent = titleWords.pop()
  const titleLead = titleWords.join(' ')
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 60_000); return () => clearInterval(timer) }, [])
  const remaining = tripStart.getTime() - now.getTime()
  const elapsed = now.getTime() - tripStart.getTime()
  const countdown = formatCountdown(remaining)
  const progress = Math.max(0, Math.min(100, elapsed / (tripEnd.getTime() - tripStart.getTime()) * 100))
  const phase = now < tripStart ? 'until we set off' : now <= tripEnd ? 'of our adventure' : 'since we said goodbye'
  return <header className="hero" id="top">
    <div className="hero-image" />
    <div className="hero-grain" />
    <nav className="topbar wrap" aria-label="Main navigation">
      <a className="wordmark" href="#top" aria-label={`${tripConfig.title} home`}><span className="wordmark-mark">M</span><span>THE SUMMER JOURNAL<small>MELBOURNE · {tripSeason}</small></span></a>
      <div className="navlinks"><a href="#journey">The journey</a><a href="#details">The details</a></div>
      <a className="nav-date" href="#journey"><CalendarDays size={15} /> {tripDateRange({ day: 'numeric', month: 'short' })}</a>
    </nav>
    <div className="hero-copy wrap">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
        <div className="eyebrow light"><span /> A FAMILY HOLIDAY · VICTORIA, AUSTRALIA</div>
        <h1>{titleLead}<br /><em>{titleAccent}</em></h1>
        <p className="hero-subtitle">{tripConfig.subtitle}</p>
        <p className="hero-date">{tripDateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <a className="hero-cta" href="#journey">Explore the journey <ArrowDownRight size={17} /></a>
      </motion.div>
      <div className="hero-stats" aria-label="Trip overview">
        <div><strong>{durationDays}</strong><span>days</span></div><div><strong>{nightCount}</strong><span>nights</span></div>
        <div><strong>{tripConfig.travellers}</strong><span>travellers</span></div><div><strong>{destinationCount}</strong><span>stops*</span></div>
        <div className="countdown"><strong>{remaining > 0 ? `${countdown.days}d ${countdown.hours}h` : `${Math.round(progress)}%`}</strong><span>{phase}</span></div>
      </div>
    </div>
    <div className="hero-bottom wrap"><span>01 - 13</span><span className="scroll-cue">SCROLL TO WANDER <ArrowDown size={14} /></span><span>AUSTRALIA / VIC</span></div>
  </header>
}

function TopControls({ onTheme, dark, onExpand, expanded, onShare, onPrint, currentDay }: { onTheme: () => void; dark: boolean; onExpand: () => void; expanded: boolean; onShare: () => void; onPrint: () => void; currentDay?: string }) {
  return <div className="journey-tools">
    <a className="tool-link today-link" href={currentDay ? `#day-${currentDay}` : '#journey'}><MapPin size={15} /> {currentDay ? 'Jump to today' : 'Trip overview'}</a>
    <button className="tool-link" onClick={onExpand}>{expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}{expanded ? 'Collapse all' : 'Expand all'}</button>
    <button className="tool-icon" onClick={onShare} aria-label="Copy or share this trip"><span className="desktop-only">Share</span><Copy size={15} /></button>
    <button className="tool-icon" onClick={onTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
    <button className="tool-icon print-action" onClick={onPrint} aria-label="Print itinerary">Print</button>
  </div>
}

function DateRail({ selected, onSelect }: { selected?: string; onSelect: (id: string) => void }) {
  return <div className="date-rail" aria-label="Jump to a date">{itinerary.map((day, index) => <a className={selected === day.id ? 'selected' : ''} href={`#day-${day.id}`} key={day.id} onClick={() => onSelect(day.id)} aria-label={`Day ${index + 1}: ${formatDate(day.date, { day: 'numeric', month: 'short' })}`}><span>{String(index + 1).padStart(2, '0')}</span><b>{formatDate(day.date, { day: 'numeric', month: 'short' })}</b></a>)}</div>
}

function JourneyCard({ day, index, expanded, onToggle, onPhoto }: { day: ItineraryDay; index: number; expanded: boolean; onToggle: () => void; onPhoto: (image: string) => void }) {
  const image = imagePath(day.image)
  const hasImage = Boolean(day.image)
  return <motion.article id={`day-${day.id}`} className={`day-row ${index % 2 ? 'right' : 'left'} theme-${day.category} ${day.category === 'fireworks' ? 'fireworks' : ''}`} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, ease: 'easeOut' }}>
    <div className="day-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
    <div className="day-card">
      <div className="card-image-wrap" role={hasImage ? 'button' : undefined} tabIndex={hasImage ? 0 : undefined} onClick={() => hasImage && onPhoto(image)} onKeyDown={event => { if (hasImage && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onPhoto(image) } }} aria-label={hasImage ? `View larger photograph for ${day.title}` : undefined}>
        <img src={image} alt={day.image ? `${day.title} in Victoria` : 'Melbourne city and the Yarra River at sunset'} loading="lazy" />
        {day.category === 'fireworks' && <div className="fireworks-art" aria-hidden="true"><Sparkles className="sparkle-one" /><Sparkles className="sparkle-two" /></div>}
        <span className="image-index">MELBOURNE JOURNAL&nbsp; / &nbsp;{String(index + 1).padStart(2, '0')}</span>
        <span className="category-pill">{categoryLabel[day.category]}</span>
      </div>
      <div className="card-content">
        <div className="card-date"><span>{weekday(day.date)}</span><i />{formatDate(day.date, { day: 'numeric', month: 'long', year: 'numeric' })}</div>
        <h3>{day.title}</h3><p className="day-description">{day.description}</p>
        <div className="highlights">{day.highlights.map(item => <span key={item}>{item}</span>)}</div>
        <button className="schedule-toggle" onClick={onToggle} aria-expanded={expanded} aria-controls={`schedule-${day.id}`}><span>{expanded ? 'Hide the day' : 'See the day'} <small>{day.activities.length} moments</small></span>{expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}</button>
        {expanded && <div className="schedule" id={`schedule-${day.id}`}>
          {day.activities.map((activity, activityIndex) => <div className="activity" key={activity.id}>
            <div className="activity-time">{activity.time}</div><div className="activity-line"><span className={activityIndex === day.activities.length - 1 ? 'last' : ''} /></div>
            <div className="activity-main"><div className="activity-title">{activity.title}{activity.optional && <em>Optional</em>}</div>{activity.description && <p>{activity.description}</p>}<div className="activity-meta"><span><MapPin size={12} />{activity.destination}</span><span className={`status status-${activity.bookingStatus}`}>{statusLabel[activity.bookingStatus]}</span></div>
              {(activity.officialUrl || activity.bookingUrl) && <a className="official-link" href={activity.officialUrl || activity.bookingUrl} target="_blank" rel="noreferrer">Official site <ExternalLink size={12} /></a>}
            </div>
          </div>)}
          {day.travelNote && <p className="travel-note"><span>GOOD TO KNOW</span>{day.travelNote}</p>}
          <div className="card-footer"><span><WalletCards size={14} /> {money(dayBudgetTotal(day).min)} - {money(dayBudgetTotal(day).max)} <small>estimated family spend</small></span>{(day.mapWaypoints.length > 0 || day.mapEnd) && <a href={mapsUrl(day.mapWaypoints, day.mapEnd, day.mapMode)} target="_blank" rel="noreferrer"><CarFront size={15} /> Directions <ArrowUpRight size={13} /></a>}</div>
        </div>}
      </div>
    </div>
  </motion.article>
}

function BudgetSection() {
  const categories: { key: keyof ItineraryDay['budget']; label: string }[] = [
    { key: 'attractions', label: 'Attractions & tickets' }, { key: 'dining', label: 'Dining & gatherings' },
    { key: 'transportation', label: 'Transportation' }, { key: 'optional', label: 'Optional spending' },
  ]
  const totals = categories.reduce((result, { key }) => ({ ...result, [key]: itinerary.reduce((sum, day) => ({ min: sum.min + day.budget[key].min, max: sum.max + day.budget[key].max }), { min: 0, max: 0 }) }), {} as Record<keyof ItineraryDay['budget'], CostRange>)
  const totalMin = categories.reduce((sum, { key }) => sum + totals[key].min, 0)
  const totalMax = categories.reduce((sum, { key }) => sum + totals[key].max, 0)
  const bookings = itinerary.flatMap(day => day.activities)
  const counts = (status: BookingStatus) => bookings.filter(activity => activity.bookingStatus === status).length
  return <section className="details-section" id="details">
    <div className="section-heading"><div><div className="eyebrow"><span /> THE PRACTICAL MAGIC</div><h2>A few useful <em>details.</em></h2></div><p>Plans can shift. Here’s the lovely part: we have time to make this trip our own.</p></div>
    <div className="details-grid">
      <div className="budget-card"><div className="detail-kicker"><WalletCards size={16} /> FAMILY TRIP ESTIMATE</div><div className="budget-total">{money(totalMin)}<span> - {money(totalMax)}</span></div><p>Estimated total for four · AUD</p><div className="budget-breakdown">{categories.map(({ key, label }) => <div className="budget-line" key={key}><span>{label}</span><span>{money(totals[key].min)} - {money(totals[key].max)}</span></div>)}</div><div className="estimate-note">A broad planning range from provisional day estimates across {durationDays} days. Confirm attraction prices, meals and transport as plans take shape.</div></div>
      <div className="booking-card"><div className="detail-kicker"><Clock3 size={16} /> THE BOOKING BOARD</div><p className="booking-intro">A gentle nudge for anything that needs a little planning.</p><div className="booking-counts">{(['booking-required', 'pending', 'free', 'optional'] as BookingStatus[]).map(status => <div className="booking-count" key={status}><b>{counts(status)}</b><span className={`status status-${status}`}>{statusLabel[status]}</span></div>)}</div><div className="estimate-note">Everything is still a plan until a reservation is confirmed. No personal booking details are shown here.</div></div>
    </div>
  </section>
}

function App() {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['arrival', 'eureka']))
  const [dark, setDark] = useState(false)
  const [photo, setPhoto] = useState<string>()
  const [selected, setSelected] = useState<string>()
  const [currentDay] = useState(getCurrentDay)
  const [toast, setToast] = useState('')
  useEffect(() => { document.title = `${tripConfig.title} - ${tripSeason}` }, [])
  const allExpanded = expanded.size === itinerary.length
  const todayIndex = useMemo(() => itinerary.findIndex(day => day.id === currentDay), [currentDay])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setSelected(entry.target.id.replace('day-', '')) }), { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('.day-row').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const expandForPrint = () => setExpanded(new Set(itinerary.map(day => day.id)))
    window.addEventListener('beforeprint', expandForPrint)
    return () => window.removeEventListener('beforeprint', expandForPrint)
  }, [])
  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setToast('Trip link copied') }
    catch { setToast(window.location.href) }
    window.setTimeout(() => setToast(''), 2600)
  }
  const toggleDay = (id: string) => setExpanded(previous => { const next = new Set(previous); if (next.has(id)) next.delete(id); else next.add(id); return next })
  const expandAll = () => setExpanded(allExpanded ? new Set() : new Set(itinerary.map(day => day.id)))
  return <MotionConfig reducedMotion="user"><div className={`site-shell ${dark ? 'night-mode' : ''}`}>
    <Hero />
    <main>
      <section id="journey" className="journey-section">
        <div className="journey-intro wrap">
          <div><div className="eyebrow"><span /> THE SUMMER, DAY BY DAY</div><h2>{durationDays} days.<br /><em>A lifetime of stories.</em></h2></div>
          <p>From city lights to fern-filled forests, the best parts of a family holiday are the moments we share along the way.</p>
        </div>
        <div className="journey-sticky"><DateRail selected={selected} onSelect={setSelected} /><TopControls onTheme={() => setDark(value => !value)} dark={dark} onExpand={expandAll} expanded={allExpanded} onShare={handleShare} onPrint={() => window.print()} currentDay={currentDay} /></div>
        <div className="journey-tree wrap">
          <div className="route-line" aria-hidden="true"><span /></div>
          <div className="journey-label">{todayIndex >= 0 ? 'RIGHT HERE, RIGHT NOW' : 'OUR ROUTE THROUGH THE CITY & BEYOND'}<span>{todayIndex >= 0 ? `DAY ${todayIndex + 1} OF ${durationDays}` : `${durationDays} DAYS · ${tripConfig.travellers} TRAVELLERS`}</span></div>
          {itinerary.map((day, index) => <JourneyCard key={day.id} day={day} index={index} expanded={expanded.has(day.id)} onToggle={() => toggleDay(day.id)} onPhoto={setPhoto} />)}
          <div className="journey-end"><span>{formatDate(tripConfig.endDate, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span><i /><strong>Until our next adventure.</strong></div>
        </div>
      </section>
      <BudgetSection />
      <section className="closing-section"><div className="closing-image" /><div className="closing-copy"><div className="eyebrow light"><span /> UNTIL THEN, MELBOURNE</div><h2>Good things<br />are <em>on the way.</em></h2><p>{tripDateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p><a href="#top">Back to the beginning <ArrowUpRight size={15} /></a></div><div className="closing-caption">YARRA RIVER · MELBOURNE, VICTORIA</div></section>
    </main>
    <footer className="footer"><span>MADE FOR THE MOMENTS BETWEEN.</span><span>{tripConfig.title.toUpperCase()} · {tripSeason}</span><a href="#top">BACK TO TOP ↑</a></footer>
    <p className="site-note">*Stops count is derived from named itinerary destinations. Photography includes AI-generated illustrations created for this journal; illustrative imagery does not guarantee the exact venue or conditions.</p>
    {photo && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={() => setPhoto(undefined)}><button aria-label="Close photograph" onClick={() => setPhoto(undefined)}><X /></button><img src={photo} alt="Melbourne holiday destination" onClick={event => event.stopPropagation()} /></div>}
    {toast && <div className="toast" role="status"><Check size={15} />{toast}</div>}
  </div></MotionConfig>
}

export default App
