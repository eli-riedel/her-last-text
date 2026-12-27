// Use the public fallback while the site is still on GitHub Pages.
if (['unanswered.app', 'www.unanswered.app'].includes(location.hostname)) {
  document.querySelectorAll('[data-inbox]').forEach(node => { node.hidden = false })
  document.querySelectorAll('[data-fallback]').forEach(node => { node.hidden = true })
}

const preview = document.querySelector('#preview')
if (preview) {
  const slides = [
    ['opening', 'Opening scene', ''],
    ['lock', 'The lock screen', 'Messages from Mom and Theo on the lock screen.'],
    ['home', 'Dani’s apps', 'A fictional home screen with photos, messages, payments and a dating app.'],
    ['chat', 'Unanswered texts', 'Theo sends a string of messages asking Dani to come outside.'],
    ['last', 'One last reply', 'Dani tells Mia she is home. The next morning Mia tries to reach her.'],
    ['photo', 'The back stairs', 'A person on the stairs in a dark hallway.'],
    ['ask', 'Send your proof', 'Mia asks for three pieces of evidence.']
  ]
  const video = preview.querySelector('video')
  const picture = preview.querySelector('img')
  const label = preview.querySelector('.controls p')
  const screen = preview.querySelector('.screen')
  let index = 0
  const show = requested => {
    index = (requested + slides.length) % slides.length
    const [file, name, alt] = slides[index]
    video.pause()
    picture.hidden = index === 0
    video.hidden = index !== 0
    if (index === 0) {
      video.currentTime = 0
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {})
    } else {
      picture.alt = alt
      picture.src = 'assets/' + file + '.webp'
    }
    label.textContent = (index + 1) + ' / ' + slides.length + ' · ' + name
  }
  document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
    preview.showModal()
    show(Number(button.dataset.preview))
  }))
  preview.querySelector('.close').onclick = () => preview.close()
  preview.addEventListener('close', () => video.pause())
  preview.addEventListener('click', event => { if (event.target === preview) preview.close() })
  preview.querySelector('.controls button:first-child').onclick = () => show(index - 1)
  preview.querySelector('.controls button:last-child').onclick = () => show(index + 1)
  preview.addEventListener('keydown', event => {
    if (event.target === video) return
    if (event.key === 'ArrowRight') show(index + 1)
    if (event.key === 'ArrowLeft') show(index - 1)
  })
  let touchX
  screen.addEventListener('touchstart', event => { touchX = event.touches[0].clientX }, {passive:true})
  screen.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - touchX
    if (Math.abs(dx) > 60 && event.target !== video) show(index + (dx < 0 ? 1 : -1))
  })
  const sample = document.querySelector('.sample')
  const steps = document.querySelectorAll('[data-step]')
  steps.forEach(step => step.addEventListener('click', () => {
    steps.forEach(other => other.setAttribute('aria-pressed', String(other === step)))
    const slide = [3, 5, 6][Number(step.dataset.step)]
    sample.dataset.preview = String(slide)
    sample.querySelector('img').src = 'assets/' + slides[slide][0] + '.webp'
    sample.querySelector('img').alt = slides[slide][2]
  }))
}
