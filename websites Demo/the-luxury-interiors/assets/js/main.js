const SCRIPT_URL = 'REPLACE_WITH_YOUR_SCRIPT_URL'
const WA_NUMBER = '919319346372'
const WA_DEFAULT_MSG = 'Hello The Luxury Interiors, I would like to know more about your premium wallpaper and panel collections.'

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ once: true, duration: 900, easing: 'ease-out-cubic' })
  gsap.from('#heroTitle', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out' })

  const preloader = document.getElementById('preloader')
  window.addEventListener('load', () => {
    if (preloader) {
      preloader.style.transition = 'opacity 400ms'
      preloader.style.opacity = '0'
      setTimeout(() => preloader.remove(), 600)
    }
  })

  const navbar = document.getElementById('navbar')
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('bg-[#0b0b0b]/95', 'backdrop-blur-sm', 'shadow-lg')
    else navbar.classList.remove('bg-[#0b0b0b]/95', 'backdrop-blur-sm', 'shadow-lg')
  })

  const hamburger = document.getElementById('hamburger')
  const mobileMenu = document.getElementById('mobileMenu')
  if (hamburger && mobileMenu) hamburger.addEventListener('click', () => mobileMenu.classList.toggle('hidden'))

  const baRange = document.getElementById('baRange')
  const beforeOverlay = document.getElementById('beforeOverlay')
  if (baRange && beforeOverlay) baRange.addEventListener('input', (e) => beforeOverlay.style.width = e.target.value + '%')

  const imgs = document.querySelectorAll('#masonry img')
  const lightbox = document.getElementById('lightbox')
  const lightboxImg = document.getElementById('lightboxImg')
  imgs.forEach(img => img.addEventListener('click', () => {
    lightboxImg.src = img.src
    lightbox.classList.remove('hidden')
    lightbox.classList.add('flex')
  }))
  if (lightbox) lightbox.addEventListener('click', () => { lightbox.classList.add('hidden'); lightbox.classList.remove('flex'); if (lightboxImg) lightboxImg.src = '' })

  document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter
    document.querySelectorAll('#masonry img').forEach(img => img.style.display = (f === 'all' || img.dataset.cat === f) ? 'block' : 'none')
  }))

  const testSlider = document.getElementById('testSlider')
  if (testSlider) setInterval(() => gsap.fromTo('#testSlider .testimonial', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }), 4000)

  // Floating WhatsApp gentle float
  if (document.getElementById('whatsappFloat')) gsap.to('#whatsappFloat', { y: -6, repeat: -1, yoyo: true, duration: 1.8, ease: 'sine.inOut' })

  // Hover micro-animations for collection cards
  document.querySelectorAll('.group').forEach(card => {
    const img = card.querySelector('img')
    card.addEventListener('mouseenter', () => gsap.to(img, { scale: 1.06, duration: 0.6 }))
    card.addEventListener('mouseleave', () => gsap.to(img, { scale: 1, duration: 0.6 }))
  })

  // Section entrance animations with GSAP as a complement to AOS
  const sections = document.querySelectorAll('section')
  const secObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      const el = entry.target
      const targets = el.querySelectorAll('h2, h3, h1, .card-glass, img, .testimonial')
      if (targets.length) gsap.fromTo(targets, { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power2.out' })
      obs.unobserve(el)
    })
  }, { threshold: 0.12 })
  sections.forEach(s => secObs.observe(s))

  const leadForm = document.getElementById('leadForm')
  const submitBtn = document.getElementById('submitBtn')
  const formStatus = document.getElementById('formStatus')
  if (leadForm) leadForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    submitBtn.disabled = true
    formStatus.textContent = 'Sending…'
    const formData = new FormData(leadForm)
    const payload = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      projectType: formData.get('projectType'),
      budget: formData.get('budget'),
      message: formData.get('message')
    }
    try {
      if (SCRIPT_URL && !SCRIPT_URL.includes('REPLACE')) {
        const res = await fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), mode: 'cors' })
        await res.json()
      }
      formStatus.textContent = 'Thanks — redirecting to WhatsApp…'
      const waMsg = encodeURIComponent(WA_DEFAULT_MSG)
      window.location.href = 'https://wa.me/' + WA_NUMBER + '?text=' + waMsg
    } catch (err) {
      formStatus.textContent = 'Could not send. Please try WhatsApp directly.'
      submitBtn.disabled = false
    }
  })

  const counters = document.querySelectorAll('.counter')
  if ('IntersectionObserver' in window && counters.length) {
    const obs = new IntersectionObserver((entries, o) => { entries.forEach(ent => { if (ent.isIntersecting) { const el = ent.target; const target = +el.dataset.target; gsap.to(el, { innerText: target, duration: 1.5, snap: { innerText: 1 }, ease: 'power1.out' }); o.unobserve(el); } }) }, { threshold: 0.6 })
    counters.forEach(c => obs.observe(c))
  }
})
