import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function PlanetScene({ onFallback }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const mobile = window.matchMedia('(max-width: 767px)').matches
    if (reduceMotion) {
      onFallback?.()
      return
    }

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' })
    } catch {
      onFallback?.()
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 5.2)

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 64, 64),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FF2E88'),
        clearcoat: 1,
        clearcoatRoughness: 0.18,
        roughness: 0.38,
        metalness: 0.05,
      }),
    )
    scene.add(planet)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.045, 16, 128),
      new THREE.MeshStandardMaterial({ color: new THREE.Color('#00E5CC'), emissive: new THREE.Color('#00E5CC'), emissiveIntensity: 0.45 }),
    )
    ring.rotation.x = Math.PI * 0.58
    ring.rotation.z = -Math.PI * 0.08
    scene.add(ring)

    scene.add(new THREE.PointLight(new THREE.Color('#FFD60A'), 12, 12))

    let visible = true
    let pageVisible = !document.hidden
    let targetX = 0
    let targetY = 0
    let frame = 0
    const clock = new THREE.Clock()

    const render = () => {
      frame = window.requestAnimationFrame(render)
      if (!visible || !pageVisible) return
      const elapsed = clock.getElapsedTime()
      planet.rotation.y += 0.002
      ring.rotation.z += reduceMotion ? 0 : 0.001
      if (finePointer) {
        planet.rotation.x += (targetY - planet.rotation.x) * 0.025
        planet.rotation.y += (targetX - planet.rotation.y) * 0.012
      } else {
        planet.position.y = Math.sin(elapsed * 0.65) * 0.08
      }
      renderer.render(scene, camera)
    }

    const pointerMove = (event) => {
      if (!finePointer) return
      const rect = mount.getBoundingClientRect()
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.105
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.105
    }
    mount.addEventListener('pointermove', pointerMove)

    const observer = new window.IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { threshold: 0.05 })
    observer.observe(mount)
    const visibilityChange = () => { pageVisible = !document.hidden }
    document.addEventListener('visibilitychange', visibilityChange)
    const contextLost = (event) => {
      event.preventDefault()
      onFallback?.()
    }
    renderer.domElement.addEventListener('webglcontextlost', contextLost)

    render()

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibilityChange)
      mount.removeEventListener('pointermove', pointerMove)
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      planet.geometry.dispose()
      planet.material.dispose()
      ring.geometry.dispose()
      ring.material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onFallback])

  return <div ref={mountRef} className="hero-planet-canvas" />
}
