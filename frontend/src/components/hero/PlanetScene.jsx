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

    const textureCanvas = document.createElement('canvas')
    textureCanvas.width = mobile ? 512 : 1024
    textureCanvas.height = mobile ? 256 : 512
    const context = textureCanvas.getContext('2d')
    if (!context) {
      renderer.dispose()
      renderer.domElement.remove()
      onFallback?.()
      return
    }

    context.fillStyle = '#FF2E88'
    context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)

    const stripes = [
      [0.500, 0.014], [0.531, 0.018], [0.567, 0.023], [0.608, 0.029],
      [0.653, 0.036], [0.703, 0.045], [0.759, 0.055], [0.822, 0.068],
      [0.898, 0.085],
    ]
    context.fillStyle = '#0E0720'
    stripes.forEach(([start, thickness]) => {
      context.fillRect(0, textureCanvas.height * start, textureCanvas.width, textureCanvas.height * thickness)
    })

    const highlight = context.createRadialGradient(
      textureCanvas.width * 0.24,
      textureCanvas.height * 0.22,
      0,
      textureCanvas.width * 0.24,
      textureCanvas.height * 0.22,
      textureCanvas.width * 0.42,
    )
    highlight.addColorStop(0, 'rgba(255, 214, 10, 0.24)')
    highlight.addColorStop(1, 'rgba(255, 214, 10, 0)')
    context.fillStyle = highlight
    context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)

    const planetTexture = new THREE.CanvasTexture(textureCanvas)
    planetTexture.colorSpace = THREE.SRGBColorSpace

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 48, 48),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#FF2E88'),
        transparent: true,
        opacity: 0.135,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    )
    scene.add(halo)

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 64, 64),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFF7FB'),
        map: planetTexture,
        emissive: new THREE.Color('#FFF7FB'),
        emissiveMap: planetTexture,
        emissiveIntensity: 0.25,
        clearcoat: 0.6,
        roughness: 0.45,
        metalness: 0,
      }),
    )
    scene.add(planet)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.045, 16, 128),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#00E5CC'),
        emissive: new THREE.Color('#00E5CC'),
        emissiveIntensity: 1,
        roughness: 0.35,
      }),
    )
    ring.rotation.x = Math.PI * 0.58
    ring.rotation.z = -Math.PI * 0.08
    scene.add(ring)

    const keyLight = new THREE.DirectionalLight(new THREE.Color('#FF2E88'), 1.2)
    keyLight.position.set(-3.5, 3.8, 4.5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(new THREE.Color('#00E5CC'), 0.8)
    rimLight.position.set(4, 1, -3)
    scene.add(rimLight)

    scene.add(new THREE.HemisphereLight(new THREE.Color('#FFF7FB'), new THREE.Color('#0E0720'), 0.35))

    let visible = true
    let pageVisible = !document.hidden
    let targetX = 0
    let targetY = 0
    let frame = 0
    let hasRenderedStaticFrame = false
    const clock = new THREE.Clock()

    const renderFrame = () => {
      frame = 0
      if (!visible || !pageVisible) return

      const delta = Math.min(clock.getDelta(), 0.1)
      const elapsed = clock.elapsedTime
      planet.rotation.y += delta * 0.05
      if (finePointer) {
        planet.rotation.x += (targetY - planet.rotation.x) * Math.min(delta * 1.5, 1)
        planet.rotation.y += targetX * delta
      } else {
        planet.position.y = Math.sin(elapsed * 0.65) * 0.08
      }
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(renderFrame)
    }

    const stopRendering = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }
    const updateRendering = () => {
      if (reduceMotion) {
        if (!hasRenderedStaticFrame) {
          renderer.render(scene, camera)
          hasRenderedStaticFrame = true
        }
        return
      }
      if (visible && pageVisible && !frame) frame = window.requestAnimationFrame(renderFrame)
      else if (!visible || !pageVisible) stopRendering()
    }

    const pointerMove = (event) => {
      if (!finePointer) return
      const rect = mount.getBoundingClientRect()
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.105
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.105
    }
    mount.addEventListener('pointermove', pointerMove)

    const observer = new window.IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updateRendering()
    }, { threshold: 0.05 })
    observer.observe(mount)
    const visibilityChange = () => {
      pageVisible = !document.hidden
      updateRendering()
    }
    document.addEventListener('visibilitychange', visibilityChange)
    const contextLost = (event) => {
      event.preventDefault()
      onFallback?.()
    }
    renderer.domElement.addEventListener('webglcontextlost', contextLost)

    updateRendering()

    return () => {
      stopRendering()
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibilityChange)
      mount.removeEventListener('pointermove', pointerMove)
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      planet.geometry.dispose()
      planet.material.dispose()
      halo.geometry.dispose()
      halo.material.dispose()
      ring.geometry.dispose()
      ring.material.dispose()
      planetTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onFallback])

  return <div ref={mountRef} className="hero-planet-canvas" />
}
