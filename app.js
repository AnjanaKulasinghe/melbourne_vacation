(() => {
  const trip = {
    title: 'Our Melbourne Adventure',
    subtitle: 'Summer memories. Family moments. Unforgettable experiences.',
    startDate: '2026-12-25',
    endDate: '2027-01-06',
    travellers: 5,
    adults: 3,
    children: 2,
    homeBase: 'Bundoora, Victoria, Australia',
    timezone: 'Australia/Melbourne',
  }
  const days = window.itinerary || []
  const root = document.querySelector('#root')
  const openDays = new Set(['arrival', 'open-day'])
  const categories = {
    arrival: 'Arrival and travel', celebration: 'Family and celebrations', wildlife: 'Wildlife and island', city: 'City exploration',
    shopping: 'Shopping', dining: 'Dining', fireworks: 'New Year’s Eve', aquarium: 'Aquarium',
    coast: 'Beach and wildlife', relaxation: 'Relaxation', railway: 'Nature and railway', science: 'Education and family', departure: 'Departure',
  }
  const statuses = {
    planned: 'Planned', 'booking-required': 'Booking required', 'awaiting-confirmation': 'Awaiting confirmation',
    optional: 'Optional', flexible: 'Flexible', confirmed: 'Confirmed', free: 'Free admission',
  }
  const iconPaths = {
    down: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    car: '<path d="m5 11 1.5-5h11l1.5 5M3 11h18v7H3zM6 18v2m12-2v2M6 14h.01M18 14h.01"/>',
    external: '<path d="M14 3h7v7m-1-6-9 9"/><path d="M19 13v7H4V5h7"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.8 13A8.8 8.8 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z"/>',
    bed: '<path d="M2 4v16M22 4v16M2 12h20M2 8h7a4 4 0 0 1 4 4m0 0V8h4a5 5 0 0 1 5 5"/>',
    wallet: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-5 5h2"/>',
  }
  const icon = (name, size = 15, extra = '') => `<svg class="${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
  const dateAtNoon = date => new Date(`${date}T12:00:00Z`)
  const formatDate = (date, options = { day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('en-AU', { ...options, timeZone: trip.timezone }).format(dateAtNoon(date))
  const weekday = date => new Intl.DateTimeFormat('en-AU', { weekday: 'long', timeZone: trip.timezone }).format(dateAtNoon(date))
  const localCalendarTime = (date, time) => new Date(`${date}T${time}:00+11:00`)
  const tripStart = localCalendarTime(trip.startDate, '00:00')
  const tripEnd = localCalendarTime(trip.endDate, '23:59')
  const dayCount = Math.round((dateAtNoon(trip.endDate) - dateAtNoon(trip.startDate)) / 86400000) + 1
  const nightCount = dayCount - 1
  const season = `${trip.startDate.slice(0, 4)}/${trip.endDate.slice(2, 4)}`
  const dateRange = options => `${formatDate(trip.startDate, options)} - ${formatDate(trip.endDate, options)}`
  const uniqueStops = new Set(days.flatMap(day => [...day.activities, ...(day.optionalActivities || [])].map(activity => activity.destination).filter(place => !['Melbourne', 'Bundoora, Victoria', 'Melbourne CBD'].includes(place))))
  const mapLink = (day) => {
    if (day.fullDayMapUrl) return day.fullDayMapUrl
    const places = [day.mapStart || trip.homeBase, ...(day.mapWaypoints || []), day.mapEnd || day.mapStart || trip.homeBase]
    const params = new URLSearchParams({ api: '1', origin: places[0], destination: places[places.length - 1], travelmode: day.mapMode || 'driving' })
    if (places.length > 2) params.set('waypoints', places.slice(1, -1).join('|'))
    return `https://www.google.com/maps/dir/?${params}`
  }
  const money = amount => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', currencyDisplay: 'code', maximumFractionDigits: 0 }).format(amount)
  const costText = cost => cost.min === cost.max ? money(cost.min) : `${money(cost.min)} to ${money(cost.max)}`
  const activityHtml = activity => `<div class="activity">
    <div class="activity-time">${escapeHtml(activity.time)}</div>
    <div class="activity-line"><span></span></div>
    <div class="activity-main">
      <div class="activity-title">${escapeHtml(activity.title)}</div>
      ${activity.description ? `<p>${escapeHtml(activity.description)}</p>` : ''}
      <div class="activity-meta"><span>${icon('pin', 12)}${escapeHtml(activity.destination)}</span><span class="status status-${escapeHtml(activity.bookingStatus)}">${statuses[activity.bookingStatus] || 'Planned'}</span></div>
      ${activity.cost ? `<p class="activity-cost">${activity.cost.estimate ? 'Estimated' : 'Cost'}: ${costText(activity.cost)}${activity.cost.note ? ` (${escapeHtml(activity.cost.note)})` : ''}</p>` : ''}
      ${activity.costPending ? '<p class="activity-cost">Price not provided. Estimate pending.</p>' : ''}
      ${(activity.officialUrl || activity.bookingUrl) ? `<a class="official-link" href="${escapeHtml(activity.officialUrl || activity.bookingUrl)}" target="_blank" rel="noreferrer">Official site ${icon('external', 12)}</a>` : ''}
      ${activity.mapUrl ? `<a class="official-link" href="${escapeHtml(activity.mapUrl)}" target="_blank" rel="noreferrer">Directions ${icon('car', 12)}</a>` : ''}
    </div>
  </div>`
  const dayHtml = (day, index) => {
    const image = `./images/${escapeHtml(day.image || 'melbourne-hero.webp')}`
    const expanded = openDays.has(day.id)
    const hasRoute = Boolean(day.mapStart || day.mapWaypoints?.length || day.mapEnd)
    const showDirections = Boolean(day.mapWaypoints?.length || (day.mapStart && day.mapEnd && day.mapStart !== day.mapEnd))
    const sparkle = day.category === 'fireworks' ? `<div class="fireworks-art" aria-hidden="true">${icon('sparkle', 58, 'sparkle-one')}${icon('sparkle', 34, 'sparkle-two')}</div>` : ''
    const flexibleClass = day.flexible ? 'flexible-day' : ''
    const optionalMarkup = day.optionalActivities?.length ? `<div class="optional-block"><button class="optional-toggle" type="button" data-optional-toggle="${escapeHtml(day.id)}" aria-expanded="false" aria-controls="optional-${escapeHtml(day.id)}"><span>Optional ideas</span><small>${day.optionalActivities.length} ${day.optionalActivities.length === 1 ? 'option' : 'options'}</small>${icon('down', 15)}</button><div class="optional-panel" id="optional-${escapeHtml(day.id)}" hidden>${day.optionalActivities.map(activityHtml).join('')}</div></div>` : ''
    const routeLabel = `${day.mapStart || trip.homeBase} to ${day.mapEnd || day.mapStart || trip.homeBase}`
    return `<article id="day-${escapeHtml(day.id)}" class="day-row ${index % 2 ? 'right' : 'left'} theme-${escapeHtml(day.category)} ${day.category === 'fireworks' ? 'fireworks' : ''} ${flexibleClass}">
      <div class="day-marker"><span>${String(index + 1).padStart(2, '0')}</span></div>
      <div class="day-card">
        <div class="card-image-wrap" role="button" tabindex="0" data-photo="${image}" aria-label="View larger photograph for ${escapeHtml(day.title)}">
          <img src="${image}" alt="${escapeHtml(day.title)} in Victoria" loading="lazy" />
          ${sparkle}
          <span class="image-index">MELBOURNE JOURNAL&nbsp; / &nbsp;${String(index + 1).padStart(2, '0')}</span>
          <span class="category-pill">${categories[day.category]}</span>
          ${day.category === 'fireworks' ? '<span class="year-transition">2026 to 2027</span>' : ''}
        </div>
        <div class="card-content">
          <div class="card-date"><span>${weekday(day.date)}</span><i></i>${formatDate(day.date, { day: 'numeric', month: 'long', year: 'numeric' })}</div>
          <div class="day-meta"><span class="intensity-tag intensity-${escapeHtml(day.intensity.toLowerCase().replace(/[^a-z]+/g, '-'))}">${escapeHtml(day.intensity)} day</span><span class="overnight-tag">${icon('bed', 13)} ${day.overnight === 'Return flight' ? 'Return flight overnight' : `Overnight in ${escapeHtml(day.overnight)}`}</span></div>
          <h3>${escapeHtml(day.title)}</h3>
          <p class="day-description">${escapeHtml(day.description)}</p>
          <div class="highlights">${day.highlights.map(item => `<span>${escapeHtml(item)}</span>`).join('')}</div>
          <button class="schedule-toggle" type="button" data-toggle="${escapeHtml(day.id)}" aria-expanded="${expanded}" aria-controls="schedule-${escapeHtml(day.id)}">
            <span><span class="toggle-label">${expanded ? 'Hide the day' : 'See the day'}</span> <small>${day.activities.length} moments</small></span>
            ${icon(expanded ? 'up' : 'down', 17)}
          </button>
          <div class="schedule" id="schedule-${escapeHtml(day.id)}" ${expanded ? '' : 'hidden'}>
            ${day.activities.map(activityHtml).join('')}
            ${day.travel ? `<p class="travel-note"><span>GETTING AROUND</span>${escapeHtml(day.travel)}</p>` : ''}
            ${day.travelNote ? `<p class="travel-note"><span>GOOD TO KNOW</span>${escapeHtml(day.travelNote)}</p>` : ''}
            ${optionalMarkup}
            ${hasRoute ? `<div class="card-footer"><span class="route-label">${icon('pin', 13)} ${escapeHtml(routeLabel)}</span>${showDirections ? `<a href="${escapeHtml(mapLink(day))}" target="_blank" rel="noreferrer">${icon('car', 15)} ${day.fullDayMapUrl ? 'Full day Google Maps route' : 'Directions'} ${icon('arrow', 13)}</a>` : ''}${day.mapReturn ? `<a href="${escapeHtml(day.mapReturn)}" target="_blank" rel="noreferrer">Return route ${icon('arrow', 13)}</a>` : ''}</div>` : ''}
          </div>
        </div>
      </div>
    </article>`
  }
  const allActivities = days.flatMap(day => [...day.activities, ...(day.optionalActivities || [])])
  const statusCounts = Object.fromEntries(Object.keys(statuses).map(status => [status, allActivities.filter(activity => activity.bookingStatus === status).length]))
  const costItems = new Map()
  allActivities.forEach(activity => { if (activity.cost) costItems.set(activity.cost.key || activity.id, activity.cost) })
  const costCategories = [
    ['plannedAttractions', 'Planned attractions'],
    ['optionalAttractions', 'Optional attractions'],
    ['optionalDining', 'Optional luxury dining'],
  ]
  const costTotals = Object.fromEntries(costCategories.map(([key]) => [key, [...costItems.values()].filter(cost => cost.category === key).reduce((total, cost) => ({ min: total.min + cost.min, max: total.max + cost.max }), { min: 0, max: 0 })]))
  const pendingCostCounts = Object.fromEntries([...costCategories.map(([key]) => key), 'foodDrinks', 'transportParking'].map(key => [key, allActivities.filter(activity => activity.costPending && (activity.costCategory || 'plannedAttractions') === key).length]))
  pendingCostCounts.foodDrinks = 1
  pendingCostCounts.transportParking = 1
  const plannedPriced = costTotals.plannedAttractions
  const potentialPriced = [...Object.values(costTotals)].reduce((total, cost) => ({ min: total.min + cost.min, max: total.max + cost.max }), { min: 0, max: 0 })
  const amountLabel = range => range.min === range.max ? money(range.min) : `${money(range.min)} to ${money(range.max)}`
  const budgetRow = (label, value, pending = 0) => `<div class="budget-line"><span>${label}${pending ? `<small>${pending} estimate${pending === 1 ? '' : 's'} pending</small>` : ''}</span><strong>${value}</strong></div>`
  const budgetMarkup = `<section class="budget-card"><div class="detail-kicker">${icon('wallet', 16)} AUD TRIP COST GUIDE</div><p class="booking-intro">Known prices from the plan, kept separate from optional extras.</p><div class="budget-total">${amountLabel(plannedPriced)}<span> priced planned attractions</span></div><div class="budget-breakdown">${budgetRow('Planned attraction estimates', amountLabel(costTotals.plannedAttractions), pendingCostCounts.plannedAttractions)}${budgetRow('Optional attractions', amountLabel(costTotals.optionalAttractions), pendingCostCounts.optionalAttractions)}${budgetRow('Optional luxury dining', amountLabel(costTotals.optionalDining))}${budgetRow('Food and drinks', 'Estimate pending')}${budgetRow('Transport and parking', 'Estimate pending')}</div><div class="budget-total potential-total">${amountLabel(potentialPriced)}<span> potential priced total</span></div><p class="estimate-note">Potential total includes optional aquarium admission and Eureka 89. Totals update from the itinerary data and exclude unpriced items still marked pending.</p></section>`
  const overview = `
    <header class="hero" id="top">
      <div class="hero-image"></div><div class="hero-grain"></div>
      <nav class="topbar wrap" aria-label="Main navigation">
        <a class="wordmark" href="#top" aria-label="${trip.title} home"><span class="wordmark-mark">M</span><span>THE SUMMER JOURNAL<small>MELBOURNE · ${season}</small></span></a>
        <div class="navlinks"><a href="#journey">The journey</a><a href="#details">The details</a></div>
        <a class="nav-date" href="#journey">${icon('pin')} ${dateRange({ day: 'numeric', month: 'short' })}</a>
      </nav>
      <div class="hero-copy wrap">
        <div><div class="eyebrow light"><span></span> A FAMILY HOLIDAY · VICTORIA, AUSTRALIA</div>
          <h1>Our Melbourne<br /><em>Adventure</em></h1>
          <p class="hero-subtitle">${trip.subtitle}</p>
          <p class="hero-date">${dateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <a class="hero-cta" href="#journey">Explore the journey ${icon('arrow', 17)}</a>
        </div>
        <div class="hero-stats" aria-label="Trip overview">
          <div><strong>${dayCount}</strong><span>days</span></div><div><strong>${nightCount}</strong><span>nights</span></div>
          <div><strong>${trip.travellers}</strong><span>${trip.adults} adults · ${trip.children} children</span></div><div><strong>${uniqueStops.size}</strong><span>stops*</span></div>
          <div class="countdown"><strong id="countdown-value">${dayCount}d</strong><span id="countdown-label">until our travel day</span></div>
        </div>
      </div>
      <div class="hero-bottom wrap"><span>01 - ${String(dayCount).padStart(2, '0')}</span><span class="scroll-cue">SCROLL TO WANDER ${icon('down', 14)}</span><span>AUSTRALIA / VIC</span></div>
    </header>
    <main>
      <section id="journey" class="journey-section">
        <div class="journey-intro wrap"><div><div class="eyebrow"><span></span> THE SUMMER, DAY BY DAY</div><h2>${dayCount} days.<br /><em>A lifetime of stories.</em></h2></div><p>From city lights to fern-filled forests, the best parts of a family holiday are the moments we share along the way.</p></div>
        <div class="journey-sticky"><div class="date-rail" aria-label="Jump to a date">${days.map((day, index) => `<a href="#day-${escapeHtml(day.id)}" data-day-link="${escapeHtml(day.id)}" aria-label="Day ${index + 1}: ${formatDate(day.date, { day: 'numeric', month: 'short' })}"><span>${String(index + 1).padStart(2, '0')}</span><b>${formatDate(day.date, { day: 'numeric', month: 'short' })}</b></a>`).join('')}</div>
          <div class="journey-tools"><a class="tool-link today-link" id="today-link" href="#journey">${icon('pin')} Trip overview</a><button class="tool-link" id="expand-all" type="button">${icon('down')}<span>Expand all</span></button><button class="tool-icon" id="share-trip" type="button" aria-label="Copy or share this trip"><span class="desktop-only">Share</span>${icon('arrow', 15)}</button><button class="tool-icon" id="theme-toggle" type="button" aria-label="Switch theme">${icon('moon', 16)}</button><button class="tool-icon print-action" id="print-trip" type="button">Print</button></div>
        </div>
        <div class="journey-tree wrap"><div class="route-line" aria-hidden="true"><span></span></div>
          <div class="journey-label">OUR ROUTE THROUGH THE CITY & BEYOND<span>${dayCount} DAYS · ${trip.adults} ADULTS · ${trip.children} CHILDREN</span></div>
          ${days.map(dayHtml).join('')}
          <div class="journey-end"><span>${formatDate(trip.endDate, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span><i></i><strong>Until our next adventure.</strong></div>
        </div>
      </section>
      <section class="details-section" id="details"><div class="section-heading"><div><div class="eyebrow"><span></span> THE PRACTICAL MAGIC</div><h2>A few useful <em>details.</em></h2></div><p>Plans can shift. Here’s the lovely part: we have time to make this trip our own.</p></div>
        <div class="details-grid">${budgetMarkup}<div class="booking-card"><div class="detail-kicker">${icon('pin', 16)} THE BOOKING BOARD</div><p class="booking-intro">A gentle nudge for anything that needs a little planning.</p><div class="booking-counts">${Object.entries(statuses).map(([status, label]) => `<div class="booking-count"><b>${statusCounts[status]}</b><span class="status status-${status}">${label}</span></div>`).join('')}</div><p class="booking-note">Attractions and reservations stay unconfirmed until they are actually booked.</p></div></div>
      </section>
      <section class="closing-section"><div class="closing-image"></div><div class="closing-copy"><div class="eyebrow light"><span></span> UNTIL THEN, MELBOURNE</div><h2>Good things<br />are <em>on the way.</em></h2><p>${dateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p><a href="#top">Back to the beginning ${icon('arrow', 15)}</a></div><div class="closing-caption">YARRA RIVER · MELBOURNE, VICTORIA</div></section>
    </main>
    <footer class="footer"><span>MADE FOR THE MOMENTS BETWEEN.</span><span>${trip.title.toUpperCase()} · ${season}</span><a href="#top">BACK TO TOP ${icon('arrow', 13)}</a></footer>
    <p class="site-note">*Stops count is derived from named itinerary destinations. Photography includes AI-generated illustrations created for this journal; illustrative imagery does not guarantee the exact venue or conditions.</p>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" hidden><button id="close-lightbox" type="button" aria-label="Close photograph">${icon('close', 20)}</button><img id="lightbox-image" src="" alt="Melbourne holiday destination" /></div>
    <div class="toast" id="toast" role="status" hidden></div>`
  root.innerHTML = `<div class="site-shell">${overview}</div>`
  document.title = `${trip.title} - ${season}`

  const updateCountdown = () => {
    const now = new Date()
    const remaining = tripStart - now
    const duration = tripEnd - tripStart
    const elapsed = now - tripStart
    const progress = Math.max(0, Math.min(100, Math.round(elapsed / duration * 100)))
    const label = document.querySelector('#countdown-label')
    const value = document.querySelector('#countdown-value')
    if (remaining > 0) {
      const hours = Math.floor(remaining / 3600000)
      value.textContent = `${Math.floor(hours / 24)}d ${hours % 24}h`
      label.textContent = 'until our travel day'
    } else if (now <= tripEnd) {
      value.textContent = `${progress}%`
      label.textContent = 'of our adventure'
    } else {
      value.textContent = '100%'
      label.textContent = 'since we said goodbye'
    }
  }
  updateCountdown()
  window.setInterval(updateCountdown, 60000)

  const toggleDay = (id, force) => {
    const schedule = document.querySelector(`#schedule-${CSS.escape(id)}`)
    const button = document.querySelector(`[data-toggle="${CSS.escape(id)}"]`)
    const shouldOpen = force ?? schedule.hidden
    schedule.hidden = !shouldOpen
    button.setAttribute('aria-expanded', String(shouldOpen))
    button.querySelector('.toggle-label').textContent = shouldOpen ? 'Hide the day' : 'See the day'
    button.querySelector('svg').outerHTML = icon(shouldOpen ? 'up' : 'down', 17)
    if (shouldOpen) openDays.add(id)
    else openDays.delete(id)
  }
  document.querySelectorAll('[data-toggle]').forEach(button => button.addEventListener('click', () => toggleDay(button.dataset.toggle)))
  document.querySelectorAll('[data-optional-toggle]').forEach(button => button.addEventListener('click', () => {
    const panel = document.querySelector(`#optional-${CSS.escape(button.dataset.optionalToggle)}`)
    const expanded = panel.hidden
    panel.hidden = !expanded
    button.setAttribute('aria-expanded', String(expanded))
    button.querySelector('svg').outerHTML = icon(expanded ? 'up' : 'down', 15)
  }))
  document.querySelector('#expand-all').addEventListener('click', event => {
    const expand = openDays.size !== days.length
    days.forEach(day => toggleDay(day.id, expand))
    event.currentTarget.querySelector('span').textContent = expand ? 'Collapse all' : 'Expand all'
    event.currentTarget.querySelector('svg').outerHTML = icon(expand ? 'up' : 'down')
  })
  document.querySelector('#theme-toggle').addEventListener('click', event => {
    const shell = document.querySelector('.site-shell')
    shell.classList.toggle('night-mode')
    const dark = shell.classList.contains('night-mode')
    event.currentTarget.innerHTML = icon(dark ? 'sun' : 'moon', 16)
    event.currentTarget.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`)
  })
  document.querySelector('#print-trip').addEventListener('click', () => window.print())
  let toastTimer
  document.querySelector('#share-trip').addEventListener('click', async () => {
    const toast = document.querySelector('#toast')
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.textContent = 'Trip link copied'
    } catch {
      toast.textContent = window.location.href
    }
    toast.hidden = false
    window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => { toast.hidden = true }, 2600)
  })

  const lightbox = document.querySelector('#lightbox')
  const lightboxImage = document.querySelector('#lightbox-image')
  const closePhoto = () => { lightbox.hidden = true; lightboxImage.src = '' }
  document.querySelectorAll('[data-photo]').forEach(image => {
    const showPhoto = () => { lightboxImage.src = image.dataset.photo; lightbox.hidden = false }
    image.addEventListener('click', showPhoto)
    image.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showPhoto() } })
  })
  document.querySelector('#close-lightbox').addEventListener('click', closePhoto)
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closePhoto() })
  window.addEventListener('keydown', event => { if (event.key === 'Escape') closePhoto() })

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: trip.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const current = days.find(day => day.date === today)
  const todayLink = document.querySelector('#today-link')
  if (current) {
    todayLink.href = `#day-${current.id}`
    todayLink.innerHTML = `${icon('pin')} Jump to today`
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      document.querySelectorAll('[data-day-link]').forEach(link => link.classList.toggle('selected', link.dataset.dayLink === entry.target.id.replace('day-', '')))
    }), { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('.day-row').forEach(day => observer.observe(day))
  }
  window.addEventListener('beforeprint', () => {
    days.forEach(day => toggleDay(day.id, true))
    document.querySelectorAll('.optional-panel').forEach(panel => { panel.hidden = false })
  })
})()
