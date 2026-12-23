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
  const openDays = new Set()
  const categories = {
    arrival: 'Arrival and travel', celebration: 'Family and celebrations', wildlife: 'Wildlife and island', city: 'City exploration',
    shopping: 'Shopping', dining: 'Dining', fireworks: 'New Year’s Eve', aquarium: 'Aquarium',
    coast: 'Beach and wildlife', relaxation: 'Relaxation', railway: 'Nature and railway', science: 'Education and family', departure: 'Departure',
  }
  const stickerArt = {
    arrival: '<path d="M7 26 48 8 38 47l-9-14-12 8 4-16Z" fill="#76c5cb"/><path d="m29 33 19-25-10 39-9-14Z" fill="#ff805e"/>',
    departure: '<path d="M7 26 48 8 38 47l-9-14-12 8 4-16Z" fill="#76c5cb"/><path d="m29 33 19-25-10 39-9-14Z" fill="#ff805e"/>',
    celebration: '<path d="M8 26h40v22H8zM5 24h46v7H5z" fill="#ff8d73"/><path d="M16 18v-9m12 9V6m12 12V9"/><path d="M16 7c-4-3 3-4 0-7m12 4c-4-3 3-4 0-7m12 9c-4-3 3-4 0-7" fill="none" stroke="#ffb633"/>',
    wildlife: '<circle cx="12" cy="16" r="11" fill="#9dcfc0"/><circle cx="44" cy="16" r="11" fill="#9dcfc0"/><path d="M14 18c0-18 28-18 28 0v17c0 17-28 17-28 0Z" fill="#b6c4be"/><ellipse cx="28" cy="30" rx="6" ry="9" fill="#39434a"/><circle cx="21" cy="22" r="2"/><circle cx="35" cy="22" r="2"/>',
    city: '<path d="M5 17q0-7 8-7h28q8 0 8 7v24H5z" fill="#ff745f"/><path d="M11 16h11v11H11zm16 0h15v11H27z" fill="#c9f0e9"/><circle cx="15" cy="43" r="5" fill="#34313a"/><circle cx="39" cy="43" r="5" fill="#34313a"/><path d="M25 10V4m0 0 10-3"/>',
    fireworks: '<path d="M28 2v12m0 28v12M2 28h12m28 0h12M9 9l9 9m20 20 9 9m0-38-9 9M18 38l-9 9"/><circle cx="28" cy="28" r="8" fill="#ffd667"/>',
    coast: '<path d="M11 34c0-20 6-29 17-29s17 9 17 29c0 12-7 18-17 18S11 46 11 34Z" fill="#495b70"/><ellipse cx="28" cy="34" rx="10" ry="14" fill="#fff8dc"/><path d="m24 19 4 4 4-4" fill="#ffac45"/><circle cx="24" cy="16" r="1.5"/><circle cx="32" cy="16" r="1.5"/>',
    aquarium: '<path d="M7 13q21-12 42 0v27q-21 12-42 0Z" fill="#98dbe2"/><path d="M13 28q8-9 16 0-8 9-16 0m16 7q7-8 14 0-7 8-14 0" fill="#ff9a68"/><circle cx="18" cy="27" r="1.5"/><circle cx="37" cy="34" r="1.5"/>',
    relaxation: '<circle cx="28" cy="28" r="13" fill="#ffd667"/><path d="M28 2v8m0 36v8M2 28h8m36 0h8M9 9l6 6m26 26 6 6m0-38-6 6M15 41l-6 6"/>',
    railway: '<path d="M8 26h40v20H8zm8-13h22l10 13H12z" fill="#f4ab45"/><path d="M16 30h11v9H16zm15 0h11v9H31z" fill="#c9f0e9"/><circle cx="18" cy="48" r="5" fill="#34313a"/><circle cx="39" cy="48" r="5" fill="#34313a"/><path d="M25 9V4h8v9"/>',
    science: '<path d="M21 6h14m-10 0v17L12 44q-3 6 5 6h22q8 0 5-6L31 23V6" fill="#95d6c3"/><path d="M17 38h24"/><circle cx="23" cy="32" r="2" fill="#ff805e"/><circle cx="34" cy="42" r="2" fill="#ff805e"/>',
    shopping: '<path d="M11 20h34l-3 30H14z" fill="#ffd667"/><path d="M20 21v-6q0-9 8-9t8 9v6" fill="none"/><path d="M21 31h14"/>',
    dining: '<circle cx="28" cy="28" r="20" fill="#fff8dc"/><circle cx="28" cy="28" r="12" fill="#ffb25b"/><path d="M7 8v20m-5-20v10m10-10v10m-5 10v28m43-48v48m0-48q-8 8-8 18h8" fill="none"/>',
  }
  const statuses = {
    planned: 'Planned', 'booking-required': 'Booking required', 'awaiting-confirmation': 'Awaiting confirmation',
    optional: 'Optional', flexible: 'Flexible', confirmed: 'Confirmed', missed: 'Missed booking', free: 'Free admission',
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
  }
  const icon = (name, size = 15, extra = '') => `<svg class="${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`
  const sticker = day => `<span class="photo-sticker sticker-${escapeHtml(day.category)}" aria-hidden="true"><svg viewBox="0 0 56 56">${stickerArt[day.category] || stickerArt.relaxation}</svg></span>`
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
  const activityHtml = activity => `<div class="activity">
    <div class="activity-time">${escapeHtml(activity.time)}</div>
    <div class="activity-line"><span></span></div>
    <div class="activity-main">
      <div class="activity-title">${escapeHtml(activity.title)}</div>
      ${activity.description ? `<p>${escapeHtml(activity.description)}</p>` : ''}
      <div class="activity-meta"><span>${icon('pin', 12)}${escapeHtml(activity.destination)}</span><span class="status status-${escapeHtml(activity.bookingStatus)}">${statuses[activity.bookingStatus] || 'Planned'}</span></div>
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
    const routePath = index % 2 ? 'M145 0 C145 18 10 18 10 36 S170 54 170 72 S35 86 35 100' : 'M35 0 C35 18 170 18 170 36 S10 54 10 72 S145 86 145 100'
    const routeSegment = index < days.length - 1
      ? `<svg class="route-segment" viewBox="0 0 180 100" preserveAspectRatio="none" aria-hidden="true"><path class="route-stroke" d="${routePath}" /></svg>`
      : `<svg class="route-segment route-finale" viewBox="0 0 180 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="route-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff594e" stop-opacity="1"/><stop offset="100%" stop-color="#ff594e" stop-opacity="0"/></linearGradient></defs><path class="route-stroke" d="M35 0 C35 18 150 20 150 42 S5 68 10 100" /></svg>`
    return `<article id="day-${escapeHtml(day.id)}" class="day-row ${index % 2 ? 'right' : 'left'} theme-${escapeHtml(day.category)} ${day.category === 'fireworks' ? 'fireworks' : ''} ${flexibleClass}">
      ${routeSegment}
      <div class="day-marker"><span>${String(index + 1).padStart(2, '0')}</span></div>
      <div class="day-card">
        <div class="card-image-wrap" role="button" tabindex="0" data-photo="${image}" aria-label="View larger photograph for ${escapeHtml(day.title)}">
          <img src="${image}" alt="${escapeHtml(day.title)} in Victoria" loading="lazy" />
          ${sparkle}
          ${sticker(day)}
          <span class="image-index">DAY&nbsp; ${String(index + 1).padStart(2, '0')}</span>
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
  const overview = `
    <header class="hero" id="top">
      <div class="hero-image"></div><div class="hero-grain"></div>
      <nav class="topbar wrap" aria-label="Main navigation">
        <a class="wordmark" href="#top" aria-label="${trip.title} home"><svg class="header-cartoon-icon" viewBox="0 0 76 58" aria-hidden="true"><path d="M13 20c0-6 5-10 11-10h29c6 0 10 4 10 10v24H13Z" fill="#ff6256" stroke="#34313a" stroke-width="3.5" stroke-linejoin="round"/><path d="M19 19h16v13H19zm21 0h17v13H40z" fill="#bfeee7" stroke="#34313a" stroke-width="2.5"/><path d="M31 10V4m0 0 15-2" fill="none" stroke="#34313a" stroke-width="3.5" stroke-linecap="round"/><path d="M13 37h50v7H13z" fill="#ffd667" stroke="#34313a" stroke-width="3"/><circle cx="25" cy="47" r="6" fill="#34313a"/><circle cx="52" cy="47" r="6" fill="#34313a"/><path d="M8 53h60" stroke="#34313a" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="36" r="2" fill="#fff8e8"/></svg></a>
        <a class="nav-date" href="#journey">${icon('pin')} ${dateRange({ day: 'numeric', month: 'short' })}</a>
      </nav>
      <div class="hero-copy wrap">
        <div class="hero-info">
        <div class="hero-intro"><div class="eyebrow light"><span></span> A FAMILY HOLIDAY · VICTORIA, AUSTRALIA</div>
          <h1>Our Melbourne<br /><em>Adventure!</em></h1>
          <p class="hero-subtitle">${trip.subtitle}</p>
          <p class="hero-date">${dateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
      <div class="hero-map-art" aria-hidden="true"><svg viewBox="0 0 700 460" role="presentation">
        <path class="map-water" d="M42 302C74 270 46 226 94 206c36-16 56-62 112-47 42 11 50 46 89 38 34-7 59-51 99-33 31 15 27 49 68 44 51-7 65-50 112-35 41 13 34 47 76 46 22 0 39 22 29 43-13 25-7 65-45 75-30 8-50 33-90 23-43-11-60 29-103 10-38-17-56 4-92-5-49-12-69 22-111 8-36-11-61 16-103 4-43-12-75-45-93-77Z"/>
        <path class="map-bay" d="M127 277c30-15 48-42 79-38 31 5 34 30 61 36 20 4 33 22 26 41-7 20-36 31-59 26-18-4-29-19-49-17-25 2-39-9-58-20-15-9-16-21 0-28Z"/>
        <path class="route-underlay" d="M77 220c39-3 67-39 105-47 38-8 56 28 92 35 42 8 57 37 91 24 31-11 44-47 81-42 43 5 39 48 77 62 39 14 82-7 101-41 18-32 68-26 71 8 4 36-45 48-65 68-25 24-43 51-81 52-33 1-54 37-91 45-42 10-69-23-107-34-34-10-57 8-91-2-34-11-55-40-91-33-32 6-63 13-86-9-23-21-30-59-6-86Z"/>
        <path class="hero-route" d="M77 220c39-3 67-39 105-47 38-8 56 28 92 35 42 8 57 37 91 24 31-11 44-47 81-42 43 5 39 48 77 62 39 14 82-7 101-41 18-32 68-26 71 8 4 36-45 48-65 68-25 24-43 51-81 52-33 1-54 37-91 45-42 10-69-23-107-34-34-10-57 8-91-2-34-11-55-40-91-33-32 6-63 13-86-9-23-21-30-59-6-86Z"/>
        <g class="route-stop route-start" transform="translate(77 220)"><circle r="14"/><circle r="5"/></g>
        <g class="route-stop" transform="translate(182 173)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(274 208)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(365 232)"><circle r="13"/><circle r="5"/></g>
        <g class="route-stop" transform="translate(446 190)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(523 252)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(609 211)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(528 307)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(437 352)"><circle r="12"/><circle r="4"/></g>
        <g class="route-stop" transform="translate(326 319)"><circle r="12"/><circle r="4"/></g>
        <g class="doodle plane" transform="translate(32 184)"><path d="m2 32 28-8 20-18 7 2-9 18 28-4 5 5-33 10-8 18-6-1 2-15-27 1Z"/></g>
        <g class="doodle home-icon" transform="translate(157 105)"><path d="m2 28 30-25 30 25v36H2Z"/><path d="M24 64V42h17v22M12 31h12v12H12Zm29 0h12v12H41Z"/></g>
        <g class="doodle cake" transform="translate(195 61)"><path d="M8 34h52v27H8zM3 30h62v9H3zM18 30V17m16 13V10m16 20V17"/><path d="M18 13c-5-5 5-6 0-11m16 5c-5-5 5-6 0-11m16 17c-5-5 5-6 0-11"/></g>
        <g class="doodle market-doodle" transform="translate(273 132)"><path d="M4 27h58v35H4zM1 27l8-17h48l8 17Z"/><path d="M9 27v35m16-35v35m17-35v35m17-35v35"/><circle cx="18" cy="20" r="4"/><circle cx="32" cy="18" r="5"/><circle cx="47" cy="20" r="4"/></g>
        <g class="doodle tram" transform="translate(305 218)"><path d="M3 24h62l-4 37H8Z"/><path d="M10 30h13v13H10Zm19 0h13v13H29Zm19 0h13v13H48Z"/><path d="M32 24V10m0 0 14-5"/><circle cx="20" cy="62" r="5"/><circle cx="51" cy="62" r="5"/></g>
        <g class="doodle science-doodle" transform="translate(93 305)"><circle cx="34" cy="31" r="7"/><ellipse cx="34" cy="31" rx="29" ry="12"/><ellipse cx="34" cy="31" rx="29" ry="12" transform="rotate(60 34 31)"/><ellipse cx="34" cy="31" rx="29" ry="12" transform="rotate(120 34 31)"/><circle cx="61" cy="17" r="4"/><circle cx="8" cy="32" r="4"/></g>
        <g class="doodle koala" transform="translate(445 275)"><circle cx="12" cy="11" r="13"/><circle cx="47" cy="11" r="13"/><path d="M14 20c0-18 31-18 31 0v22c0 22-31 22-31 0Z"/><ellipse cx="30" cy="36" rx="7" ry="9"/><circle cx="22" cy="28" r="2"/><circle cx="38" cy="28" r="2"/></g>
        <g class="doodle penguin" transform="translate(555 232)"><path d="M13 44c0-29 8-41 22-41s22 12 22 41c0 15-9 22-22 22S13 59 13 44Z"/><ellipse cx="35" cy="41" rx="12" ry="17"/><path d="m29 24 6 6 6-6M26 66l-7 5m25-5 7 5"/><circle cx="30" cy="20" r="2"/><circle cx="40" cy="20" r="2"/></g>
        <g class="doodle train" transform="translate(536 90)"><path d="M6 40h66v29H6zM16 23h38l12 17H16zM27 10h10v13H27z"/><path d="M18 47h13v11H18Zm23 0h13v11H41Z"/><circle cx="21" cy="73" r="6"/><circle cx="59" cy="73" r="6"/><path d="M34 5c-7-7 6-8 0-14m17 14c-7-7 6-8 0-14"/></g>
        <g class="doodle tower" transform="translate(376 176)"><path d="M28 4h15v13H28zm-8 13h31l7 51H13zM10 68h53M19 33h33M22 48h27M23 64l10-31m19 31L42 33M15 54h48"/><path d="M32 4V-7h7V4"/></g>
        <g class="doodle fireworks-doodle" transform="translate(600 61)"><path d="M25 0v12m0 27v12M0 25h12m27 0h12M7 7l9 9m18 18 9 9m0-36-9 9M16 34 7 43"/><circle cx="25" cy="25" r="7"/></g>
        <g class="gum-leaf" transform="translate(76 91)"><path d="M0 35C8 15 24 5 42 0c0 24-12 41-37 44m3-2L27 16"/><path d="M39 47c10-16 27-23 47-23-5 24-20 37-46 35m0-3 27-20"/></g>
      </svg><span class="map-caption caption-home">BUNDOORA HOME BASE</span><span class="map-caption caption-city">MELBOURNE CBD + SCIENCEWORKS</span><span class="map-caption caption-wildlife">CLYDE NORTH + MOONLIT</span><span class="map-caption caption-coast">BRIGHTON + ST KILDA</span><span class="map-caption caption-docklands">DOCKLANDS FIREWORKS</span><span class="map-caption caption-forest">PUFFING BILLY</span><span class="map-caption caption-skydeck">SKYDECK + EUREKA 89</span></div>
          <a class="hero-cta" href="#journey">Explore the journey ${icon('arrow', 17)}</a>
        <div class="hero-stats" aria-label="Trip overview">
          <div><strong>${dayCount}</strong><span>days</span></div><div><strong>${nightCount}</strong><span>nights</span></div>
          <div><strong>${trip.travellers}</strong><span>${trip.adults} adults · ${trip.children} children</span></div><div><strong>${uniqueStops.size}</strong><span>stops*</span></div>
          <div class="countdown"><strong id="countdown-value">${dayCount}d</strong><span id="countdown-label">until our travel day</span></div>
        </div>
        </div>
      </div>
      <div class="hero-bottom wrap"><span>01 - ${String(dayCount).padStart(2, '0')}</span><span class="scroll-cue">SCROLL TO WANDER ${icon('down', 14)}</span><span>AUSTRALIA / VIC</span></div>
    </header>
    <main>
      <section id="journey" class="journey-section">
        <div class="journey-intro wrap"><div><div class="eyebrow"><span></span> THE SUMMER, DAY BY DAY</div><h2>${dayCount} days.<br /><em>Let’s go exploring!</em></h2></div><p>Pack the sunscreen, grab a snack and follow our hand-drawn route through Melbourne and beyond.</p></div>
        <div class="journey-sticky"><div class="date-rail" aria-label="Jump to a date">${days.map((day, index) => `<a href="#day-${escapeHtml(day.id)}" data-day-link="${escapeHtml(day.id)}" aria-label="Day ${index + 1}: ${formatDate(day.date, { day: 'numeric', month: 'short' })}"><span>${String(index + 1).padStart(2, '0')}</span><b>${formatDate(day.date, { day: 'numeric', month: 'short' })}</b></a>`).join('')}</div>
          <div class="journey-tools"><button class="tool-link" id="expand-all" type="button">${icon('down')}<span>Expand all</span></button><button class="tool-icon" id="theme-toggle" type="button" aria-label="Switch theme">${icon('moon', 16)}</button></div>
        </div>
        <div class="journey-tree wrap">
          <div class="journey-label">OUR ROUTE THROUGH THE CITY & BEYOND<span>${dayCount} DAYS · ${trip.adults} ADULTS · ${trip.children} CHILDREN</span></div>
          ${days.map(dayHtml).join('')}
          <div class="journey-end"><span>${formatDate(trip.endDate, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span><i></i><strong>Until our next adventure.</strong></div>
        </div>
      </section>
      <section class="details-section" id="details"><div class="section-heading"><div><div class="eyebrow"><span></span> THE PRACTICAL MAGIC</div><h2>A few useful <em>details.</em></h2></div><p>Plans can shift. Here’s the lovely part: we have time to make this trip our own.</p></div>
        <div class="details-grid"><div class="booking-card"><div class="detail-kicker">${icon('pin', 16)} THE BOOKING BOARD</div><p class="booking-intro">A gentle nudge for anything that needs a little planning.</p><div class="booking-counts">${Object.entries(statuses).map(([status, label]) => `<div class="booking-count"><b>${statusCounts[status]}</b><span class="status status-${status}">${label}</span></div>`).join('')}</div><p class="booking-note">Check the board for confirmed bookings and anything that still needs attention.</p></div></div>
      </section>
      <section class="closing-section"><div class="closing-image"></div><div class="closing-copy"><div class="eyebrow light"><span></span> UNTIL THEN, MELBOURNE</div><h2>Good things<br />are <em>on the way.</em></h2><p>${dateRange({ day: 'numeric', month: 'long', year: 'numeric' })}</p><a href="#top">Back to the beginning ${icon('arrow', 15)}</a></div><div class="closing-caption">YARRA RIVER · MELBOURNE, VICTORIA</div></section>
    </main>
    <footer class="footer"><span>MADE FOR THE MOMENTS BETWEEN.</span><span>${trip.title.toUpperCase()} · ${season}</span><a href="#top">BACK TO TOP ${icon('arrow', 13)}</a></footer>
    <p class="site-note">*Stops count is derived from named itinerary destinations. Photography includes AI-generated illustrations created for this journal; illustrative imagery does not guarantee the exact venue or conditions.</p>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" hidden><button id="close-lightbox" type="button" aria-label="Close photograph">${icon('close', 20)}</button><img id="lightbox-image" src="" alt="Melbourne holiday destination" /></div>
    `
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

  const dateLinks = [...document.querySelectorAll('[data-day-link]')]
  dateLinks.forEach(link => link.addEventListener('click', () => {
    dateLinks.forEach(item => item.classList.toggle('selected', item === link))
  }))
  window.addEventListener('beforeprint', () => {
    days.forEach(day => toggleDay(day.id, true))
    document.querySelectorAll('.optional-panel').forEach(panel => { panel.hidden = false })
  })
})()
