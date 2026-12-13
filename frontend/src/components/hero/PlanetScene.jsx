import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const PLANET_RADIUS = 1.55
const ICON_NAMES = ['robot', 'controller', 'code', 'trophy', 'rocket', 'microphone', 'music']
const COLORS = {
  deep: '#0A1030',
  blue: '#258BFF',
  cyan: '#28D7FF',
  violet: '#8B5CF6',
  magenta: '#D946EF',
  white: '#F2FAFF',
}

function drawRoundedRect(context, x, y, width, height, radius) {
  context.beginPath()
  context.moveTo(x + radius, y)
  context.lineTo(x + width - radius, y)
  context.quadraticCurveTo(x + width, y, x + width, y + radius)
  context.lineTo(x + width, y + height - radius)
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  context.lineTo(x + radius, y + height)
  context.quadraticCurveTo(x, y + height, x, y + height - radius)
  context.lineTo(x, y + radius)
  context.quadraticCurveTo(x, y, x + radius, y)
  context.closePath()
}

function drawAtlasIcon(context, name) {
  context.lineWidth = 8
  context.lineCap = 'round'
  context.lineJoin = 'round'

  if (name === 'robot') {
    context.fillStyle = COLORS.deep
    context.strokeStyle = COLORS.cyan
    drawRoundedRect(context, -38, -28, 76, 58, 12)
    context.fill()
    context.stroke()
    context.strokeStyle = COLORS.violet
    context.beginPath()
    context.moveTo(0, -30)
    context.lineTo(0, -46)
    context.stroke()
    context.fillStyle = COLORS.violet
    context.beginPath()
    context.arc(0, -52, 6, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = COLORS.magenta
    context.beginPath()
    context.arc(-17, -4, 6, 0, Math.PI * 2)
    context.arc(17, -4, 6, 0, Math.PI * 2)
    context.fill()
    context.strokeStyle = COLORS.white
    context.lineWidth = 5
    context.beginPath()
    context.moveTo(-16, 15)
    context.lineTo(16, 15)
    context.stroke()
    return
  }

  if (name === 'controller') {
    context.fillStyle = COLORS.deep
    context.strokeStyle = COLORS.blue
    context.beginPath()
    context.moveTo(-42, -20)
    context.quadraticCurveTo(-54, -20, -58, 4)
    context.lineTo(-64, 34)
    context.quadraticCurveTo(-67, 48, -53, 48)
    context.lineTo(-32, 24)
    context.lineTo(32, 24)
    context.lineTo(53, 48)
    context.quadraticCurveTo(67, 48, 64, 34)
    context.lineTo(58, 4)
    context.quadraticCurveTo(54, -20, 42, -20)
    context.closePath()
    context.fill()
    context.stroke()
    context.strokeStyle = COLORS.cyan
    context.beginPath()
    context.moveTo(-34, -4)
    context.lineTo(-10, -4)
    context.moveTo(-22, -16)
    context.lineTo(-22, 8)
    context.stroke()
    context.fillStyle = COLORS.violet
    context.beginPath()
    context.arc(30, -7, 7, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = COLORS.cyan
    context.beginPath()
    context.arc(46, 8, 7, 0, Math.PI * 2)
    context.fill()
    return
  }

  if (name === 'code') {
    context.strokeStyle = COLORS.cyan
    context.beginPath()
    context.moveTo(-25, -36)
    context.lineTo(-53, 0)
    context.lineTo(-25, 36)
    context.stroke()
    context.strokeStyle = COLORS.violet
    context.beginPath()
    context.moveTo(25, -36)
    context.lineTo(53, 0)
    context.lineTo(25, 36)
    context.stroke()
    context.strokeStyle = COLORS.blue
    context.beginPath()
    context.moveTo(12, -42)
    context.lineTo(-12, 42)
    context.stroke()
    return
  }

  if (name === 'trophy') {
    context.fillStyle = COLORS.blue
    context.strokeStyle = COLORS.white
    context.beginPath()
    context.moveTo(-34, -42)
    context.lineTo(34, -42)
    context.lineTo(28, 4)
    context.quadraticCurveTo(0, 34, -28, 4)
    context.closePath()
    context.fill()
    context.stroke()
    context.beginPath()
    context.moveTo(-34, -30)
    context.lineTo(-48, -30)
    context.lineTo(-44, -8)
    context.lineTo(-26, 2)
    context.moveTo(34, -30)
    context.lineTo(48, -30)
    context.lineTo(44, -8)
    context.lineTo(26, 2)
    context.stroke()
    context.strokeStyle = COLORS.cyan
    context.beginPath()
    context.moveTo(0, 28)
    context.lineTo(0, 46)
    context.moveTo(-22, 48)
    context.lineTo(22, 48)
    context.stroke()
    return
  }

  if (name === 'rocket') {
    context.save()
    context.rotate(-Math.PI / 4)
    context.fillStyle = COLORS.violet
    context.strokeStyle = COLORS.white
    drawRoundedRect(context, -19, -46, 38, 78, 18)
    context.fill()
    context.stroke()
    context.fillStyle = COLORS.cyan
    context.beginPath()
    context.arc(0, -15, 9, 0, Math.PI * 2)
    context.fill()
    context.strokeStyle = COLORS.blue
    context.beginPath()
    context.moveTo(-18, 12)
    context.lineTo(-36, 34)
    context.lineTo(-16, 30)
    context.moveTo(18, 12)
    context.lineTo(36, 34)
    context.lineTo(16, 30)
    context.moveTo(-8, 34)
    context.lineTo(0, 50)
    context.lineTo(8, 34)
    context.stroke()
    context.restore()
    return
  }

  if (name === 'microphone') {
    context.fillStyle = COLORS.violet
    context.strokeStyle = COLORS.white
    drawRoundedRect(context, -18, -46, 36, 66, 18)
    context.fill()
    context.stroke()
    context.strokeStyle = COLORS.cyan
    context.beginPath()
    context.arc(0, 4, 34, 0, Math.PI)
    context.moveTo(0, 38)
    context.lineTo(0, 52)
    context.moveTo(-22, 52)
    context.lineTo(22, 52)
    context.stroke()
    return
  }

  context.strokeStyle = COLORS.magenta
  context.beginPath()
  context.moveTo(16, -42)
  context.lineTo(16, 24)
  context.quadraticCurveTo(8, 14, -4, 18)
  context.quadraticCurveTo(-24, 24, -23, 40)
  context.quadraticCurveTo(-21, 54, -4, 50)
  context.quadraticCurveTo(15, 46, 16, 30)
  context.lineTo(16, -16)
  context.lineTo(42, -8)
  context.lineTo(42, -28)
  context.lineTo(16, -42)
  context.stroke()
  context.fillStyle = COLORS.cyan
  context.beginPath()
  context.arc(-8, 38, 11, 0, Math.PI * 2)
  context.fill()
}

function drawIconAtlas(context, columns, rows, icons) {
  const cellSize = context.canvas.height / rows
  icons.forEach((name, index) => {
    context.save()
    context.translate((index % columns + 0.5) * cellSize, (Math.floor(index / columns) + 0.5) * cellSize)
    context.scale(cellSize / 128, cellSize / 128)
    drawAtlasIcon(context, name)
    context.restore()
  })
}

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

    const surface = context.createLinearGradient(0, 0, textureCanvas.width, textureCanvas.height)
    surface.addColorStop(0, '#11194A')
    surface.addColorStop(0.52, '#10143A')
    surface.addColorStop(1, '#080B28')
    context.fillStyle = surface
    context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)

    const glow = context.createRadialGradient(
      textureCanvas.width * 0.28,
      textureCanvas.height * 0.24,
      0,
      textureCanvas.width * 0.28,
      textureCanvas.height * 0.24,
      textureCanvas.width * 0.62,
    )
    glow.addColorStop(0, 'rgba(35, 162, 255, 0.42)')
    glow.addColorStop(0.48, 'rgba(91, 73, 255, 0.16)')
    glow.addColorStop(1, 'rgba(91, 73, 255, 0)')
    context.fillStyle = glow
    context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)

    const latitudes = [0.08, 0.18, 0.3, 0.42, 0.5, 0.58, 0.7, 0.82, 0.92]
    const meridians = 16
    context.lineWidth = Math.max(1, textureCanvas.width / 900)
    latitudes.forEach((latitude, index) => {
      context.strokeStyle = index % 2 === 0 ? 'rgba(40, 215, 255, 0.62)' : 'rgba(37, 139, 255, 0.5)'
      context.beginPath()
      context.moveTo(0, textureCanvas.height * latitude)
      context.lineTo(textureCanvas.width, textureCanvas.height * latitude)
      context.stroke()
    })
    for (let index = 0; index <= meridians; index += 1) {
      const x = textureCanvas.width * index / meridians
      context.strokeStyle = index % 4 === 0 ? 'rgba(40, 215, 255, 0.58)' : 'rgba(37, 139, 255, 0.38)'
      context.beginPath()
      context.moveTo(x, 0)
      context.lineTo(x, textureCanvas.height)
      context.stroke()
    }

    context.fillStyle = 'rgba(210, 249, 255, 0.85)'
    for (let x = 0; x <= meridians; x += 2) {
      latitudes.forEach((latitude, index) => {
        if (index % 2 === 0) {
          context.beginPath()
          context.arc(textureCanvas.width * x / meridians, textureCanvas.height * latitude, 2, 0, Math.PI * 2)
          context.fill()
        }
      })
    }

    const planetTexture = new THREE.CanvasTexture(textureCanvas)
    planetTexture.colorSpace = THREE.SRGBColorSpace

    const iconNames = mobile ? ICON_NAMES.slice(0, 4) : ICON_NAMES
    const atlasColumns = mobile ? 2 : 4
    const atlasRows = mobile ? 2 : 4
    const atlasCanvas = document.createElement('canvas')
    atlasCanvas.width = mobile ? 512 : 1024
    atlasCanvas.height = mobile ? 512 : 1024
    const atlasContext = atlasCanvas.getContext('2d')
    if (!atlasContext) {
      planetTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      onFallback?.()
      return
    }
    drawIconAtlas(atlasContext, atlasColumns, atlasRows, iconNames)
    const iconAtlasTexture = new THREE.CanvasTexture(atlasCanvas)
    iconAtlasTexture.colorSpace = THREE.SRGBColorSpace
    const iconMaterial = new THREE.SpriteMaterial({
      map: iconAtlasTexture,
      color: new THREE.Color(COLORS.white),
      transparent: true,
      opacity: 0.85,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    })

    const planetSystem = new THREE.Group()
    scene.add(planetSystem)

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 48, 48),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(COLORS.violet),
        transparent: true,
        opacity: 0.135,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    )
    planetSystem.add(halo)

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(PLANET_RADIUS, 64, 64),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFF7FB'),
        map: planetTexture,
        emissive: new THREE.Color('#FFF7FB'),
        emissiveMap: planetTexture,
        emissiveIntensity: 0.25,
        clearcoat: 0.6,
        roughness: 0.45,
        metalness: 0,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
      }),
    )
    planetSystem.add(planet)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.045, 16, 128),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(COLORS.cyan),
        emissive: new THREE.Color(COLORS.blue),
        emissiveIntensity: 1.35,
        roughness: 0.35,
      }),
    )
    ring.rotation.x = Math.PI * 0.58
    ring.rotation.z = -Math.PI * 0.08
    planetSystem.add(ring)

    const orbitSpecs = mobile
      ? [
          { radius: PLANET_RADIUS * 0.62, tilt: [0.55, 0.12, 0], speed: 0.28, phase: Math.PI, icons: [0, 1] },
          { radius: PLANET_RADIUS * 0.76, tilt: [-0.68, -0.22, 0], speed: 0.42, phase: Math.PI, icons: [2] },
          { radius: 2.05, tilt: [ring.rotation.x, 0, ring.rotation.z], speed: 0.22, phase: -Math.PI / 2, icons: [3] },
        ]
      : [
          { radius: PLANET_RADIUS * 0.62, tilt: [0.55, 0.12, 0], speed: 0.28, phase: Math.PI, icons: [0, 3, 6] },
          { radius: PLANET_RADIUS * 0.76, tilt: [-0.68, -0.22, 0], speed: 0.42, phase: Math.PI, icons: [1, 4] },
          { radius: 2.05, tilt: [ring.rotation.x, 0, ring.rotation.z], speed: 0.22, phase: -Math.PI / 2, icons: [2, 5] },
        ]
    const orbitGroups = []
    const iconSprites = []
    orbitSpecs.forEach((orbit) => {
      const group = new THREE.Group()
      group.rotation.set(...orbit.tilt)
      planetSystem.add(group)
      orbitGroups.push({ group, speed: orbit.speed })

      orbit.icons.forEach((iconIndex, slot) => {
        const sprite = new THREE.Sprite(iconMaterial)
        const geometry = sprite.geometry.clone()
        const column = iconIndex % atlasColumns
        const row = Math.floor(iconIndex / atlasColumns)
        const u0 = column / atlasColumns
        const u1 = (column + 1) / atlasColumns
        const vTop = 1 - row / atlasRows
        const vBottom = 1 - (row + 1) / atlasRows
        geometry.setAttribute('uv', new THREE.Float32BufferAttribute([
          u0, vBottom, u1, vBottom, u1, vTop, u0, vTop,
        ], 2))
        sprite.geometry = geometry
        sprite.name = iconNames[iconIndex]
        const angle = (slot / orbit.icons.length) * Math.PI * 2 + orbit.phase
        sprite.position.set(orbit.radius * Math.cos(angle), orbit.radius * Math.sin(angle), 0)
        sprite.scale.setScalar(mobile ? 0.3 : 0.27)
        sprite.renderOrder = 2
        group.add(sprite)
        iconSprites.push(sprite)
      })
    })

    const keyLight = new THREE.DirectionalLight(new THREE.Color(COLORS.violet), 0.75)
    keyLight.position.set(-3.5, 3.8, 4.5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(new THREE.Color(COLORS.cyan), 0.95)
    rimLight.position.set(4, 1, -3)
    scene.add(rimLight)

    scene.add(new THREE.HemisphereLight(new THREE.Color(COLORS.white), new THREE.Color('#080B28'), 0.35))

    let visible = true
    let pageVisible = !document.hidden
    let targetX = 0
    let targetY = 0
    let parallaxX = 0
    let parallaxY = 0
    let frame = 0
    let hasRenderedStaticFrame = false
    const clock = new THREE.Clock()
    const spriteWorldPosition = new THREE.Vector3()

    const renderFrame = () => {
      frame = 0
      if (!visible || !pageVisible) return

      const delta = Math.min(clock.getDelta(), 0.1)
      const elapsed = clock.elapsedTime
      planet.rotation.y += delta * 0.05
      if (finePointer) {
        parallaxX += (targetX - parallaxX) * Math.min(delta * 1.5, 1)
        parallaxY += (targetY - parallaxY) * Math.min(delta * 1.5, 1)
        planetSystem.rotation.set(parallaxY, parallaxX, 0)
      } else {
        planetSystem.position.y = Math.sin(elapsed * 0.65) * 0.08
      }
      orbitGroups.forEach(({ group, speed }) => { group.rotation.z += delta * speed })
      iconMaterial.opacity = 0.85 + 0.15 * Math.sin(elapsed * Math.PI / 2)
      iconSprites.forEach((sprite) => {
        const position = sprite.getWorldPosition(spriteWorldPosition)
        sprite.visible = position.z > 0
      })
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
      if (!finePointer || reduceMotion) return
      const rect = mount.getBoundingClientRect()
      const pointerInside = event.clientX >= rect.left && event.clientX <= rect.right
        && event.clientY >= rect.top && event.clientY <= rect.bottom
      if (!pointerInside) {
        targetX = 0
        targetY = 0
        return
      }
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.21
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.21
    }
    window.addEventListener('pointermove', pointerMove, { passive: true })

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
      window.removeEventListener('pointermove', pointerMove)
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      planet.geometry.dispose()
      planet.material.dispose()
      halo.geometry.dispose()
      halo.material.dispose()
      ring.geometry.dispose()
      ring.material.dispose()
      iconSprites.forEach(sprite => sprite.geometry.dispose())
      iconMaterial.dispose()
      planetTexture.dispose()
      iconAtlasTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onFallback])

  return <div ref={mountRef} className="hero-planet-canvas" />
}
