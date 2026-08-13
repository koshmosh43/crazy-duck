import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import * as R from 'remeda'
import { GooseRig } from './GooseRig'

gsap.registerPlugin(useGSAP)

const feathers = R.map(R.range(0, 24), (id) => ({
  id,
  angle: -150 + ((id * 67) % 300),
  distance: 120 + ((id * 53) % 280),
  scale: 0.55 + ((id * 17) % 55) / 100,
}))

const speedLines = R.range(0, 7)

export function App() {
  const scene = useRef<HTMLElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)
  const setPhase = (text: string) => {
    const node = scene.current?.querySelector<HTMLElement>('.phase')
    if (node) node.textContent = text
  }

  useGSAP(
    () => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const goose = '.goose'
      const wingLeft = '.wing-left'
      const wingRight = '.wing-right'

      gsap.set(goose, { xPercent: 125, y: 40, rotation: 8, autoAlpha: 0 })
      gsap.set([wingLeft, wingRight], { scale: 0.32 })
      gsap.set(wingLeft, { rotation: 38 })
      gsap.set(wingRight, { rotation: -38 })
      gsap.set(['.feather', '.impact', '.speed-line'], { autoAlpha: 0 })
      gsap.set('.hiss', { opacity: 0, visibility: 'visible' })

      if (reduced) {
        gsap.set(goose, { xPercent: 0, y: 0, rotation: 0, autoAlpha: 1 })
        gsap.set([wingLeft, wingRight], { scale: 1, rotation: 0 })
        return
      }

      const walk = gsap.timeline({ repeat: 3 })
        .to('.leg-front', { rotation: 22, duration: 0.16, ease: 'power2.inOut' })
        .to('.leg-back', { rotation: -20, duration: 0.16, ease: 'power2.inOut' }, '<')
        .to('.leg-front', { rotation: -18, duration: 0.16, ease: 'power2.inOut' })
        .to('.leg-back', { rotation: 18, duration: 0.16, ease: 'power2.inOut' }, '<')

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      timeline.current = tl

      tl.addLabel('arrival')
        .call(() => setPhase('INCOMING'))
        .to('.speed-line', { autoAlpha: 0.8, x: -260, duration: 0.5, stagger: 0.025 }, 'arrival')
        .to(goose, { autoAlpha: 1, xPercent: 35, y: -8, rotation: -5, duration: 0.6, ease: 'expo.out' }, 'arrival+=.08')
        .to(goose, { xPercent: 0, y: 0, rotation: 0, duration: 0.75, ease: 'back.out(1.8)' })
        .add(walk, '<-.55')
        .to('.body-bone', { y: -12, duration: 0.15, repeat: 5, yoyo: true, ease: 'sine.inOut' }, '<')
        .to('.goose-shadow', { scaleX: 0.82, duration: 0.15, repeat: 5, yoyo: true }, '<')
        .to('.speed-line', { autoAlpha: 0, duration: 0.2 }, '<.2')

        .addLabel('threat', '+=.15')
        .call(() => setPhase('THREAT LEVEL: MAX'))
        .to('.impact', { autoAlpha: 0.75, scale: 1.25, duration: 0.25, ease: 'expo.out' }, 'threat')
        .to(wingLeft, { scale: 1, rotation: -8, duration: 0.52, ease: 'back.out(2.4)' }, 'threat')
        .to(wingRight, { scale: 1, rotation: 8, duration: 0.52, ease: 'back.out(2.4)' }, 'threat')
        .to('.body-bone', { scaleX: 1.08, scaleY: 0.94, duration: 0.23, yoyo: true, repeat: 1 }, 'threat')
        .to('.feather', {
          autoAlpha: 1,
          x: (_, el: HTMLElement) => Number(el.dataset.x),
          y: (_, el: HTMLElement) => Number(el.dataset.y),
          rotation: (_, el: HTMLElement) => Number(el.dataset.rotation),
          scale: (_, el: HTMLElement) => Number(el.dataset.scale),
          duration: 0.85,
          stagger: 0.018,
          ease: 'power3.out',
        }, 'threat+=.08')
        .to('.feather', { y: '+=80', autoAlpha: 0, duration: 0.55, stagger: 0.012, ease: 'power2.in' }, 'threat+=.62')

        .addLabel('hiss', 'threat+=.58')
        .call(() => setPhase('DO NOT APPROACH'))
        .to('.neck-bone', { rotation: -9, x: 28, duration: 0.24, ease: 'back.out(2)' }, 'hiss')
        .to('.head-bone', { x: 34, rotation: -8, duration: 0.22 }, 'hiss')
        .to('.beak-bottom', { rotation: 22, duration: 0.12, repeat: 5, yoyo: true, ease: 'power1.inOut' }, 'hiss')
        .to('.pupil', { x: 9, duration: 0.12, repeat: 3, yoyo: true }, 'hiss')
        .set('.hiss', { opacity: 1 }, 'hiss+=.08')
        .fromTo(
          '.hiss',
          { scale: 0.2, x: -45, rotation: -12 },
          { scale: 1, x: 0, rotation: -5, duration: 0.24, ease: 'back.out(3)', immediateRender: false },
          'hiss+=.08',
        )
        .to('.hiss-ring', { scale: 1.8, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 'hiss+=.1')
        .to('.head-bone', { x: '+=10', rotation: 5, duration: 0.07, repeat: 7, yoyo: true }, 'hiss+=.18')
        .to('.hiss', { scale: 1.08, duration: 0.12, repeat: 3, yoyo: true }, 'hiss+=.25')
        .to('.hiss', { opacity: 0, y: -30, duration: 0.32 }, 'hiss+=1.45')

        .addLabel('exit', '+=.2')
        .call(() => setPhase('OUT. ICONIC.'))
        .to([wingLeft, wingRight], { scale: 0.35, rotation: 0, duration: 0.28, ease: 'power2.in' }, 'exit')
        .to('.neck-bone', { rotation: 13, x: -12, duration: 0.22 }, 'exit')
        .to(goose, { xPercent: -145, y: -80, rotation: -13, duration: 0.72, ease: 'expo.in' }, 'exit+=.1')
        .to('.speed-line', { autoAlpha: 0.8, x: 260, duration: 0.35, stagger: 0.02 }, 'exit+=.25')
        .to('.speed-line', { autoAlpha: 0, duration: 0.18 })
        .call(() => setPhase('REPLAY THE CHAOS'))
        .to('.replay', { autoAlpha: 1, y: 0, duration: 0.35 })

      return () => {
        timeline.current = null
      }
    },
    { scope: scene },
  )

  const replay = () => {
    gsap.set('.replay', { autoAlpha: 0, y: 10 })
    timeline.current?.restart()
  }

  return (
    <main ref={scene} className="scene">
      <header>
        <p className="eyebrow">CANADA’S MOST WANTED · 001</p>
        <p className="phase" aria-live="polite">STAND BY</p>
      </header>

      <div className="sun" />
      <div className="grain" />
      <div className="ground-lines" />

      <div className="speed-lines" aria-hidden="true">
        {speedLines.map((line) => <i className="speed-line" key={line} />)}
      </div>

      <div className="impact" aria-hidden="true">
        {R.range(0, 20).map((ray) => <i key={ray} style={{ rotate: `${ray * 18}deg` }} />)}
      </div>

      <div className="goose">
        <GooseRig />
        <div className="feathers" aria-hidden="true">
          {feathers.map(({ id, angle, distance, scale }) => {
            const radians = angle * Math.PI / 180
            return (
              <i
                className="feather"
                key={id}
                data-x={Math.cos(radians) * distance}
                data-y={Math.sin(radians) * distance}
                data-rotation={angle + 90 + (id % 3) * 45}
                data-scale={scale}
              />
            )
          })}
        </div>
      </div>

      <div className="hiss" aria-hidden="true">
        <span>HSSSS!</span>
        <i className="hiss-ring ring-a" />
        <i className="hiss-ring ring-b" />
      </div>

      <button className="replay" onClick={replay} type="button">
        Run it again <span>↗</span>
      </button>

      <footer>
        <span>BAD GOOSE ENERGY™</span>
        <span>NO BREAD. NO MERCY.</span>
      </footer>
    </main>
  )
}
