"use client"

import React, { useEffect, useRef } from "react"
import * as THREE from "three"

interface NeuralNetworkCanvasProps {
  domainId?: string
  className?: string
}

// Color palettes tailored to each Tech & AI domain
const DOMAIN_PALETTES: Record<string, { primary: number; secondary: number; bgGlow: string }> = {
  agents: { primary: 0x0073e6, secondary: 0x38bdf8, bgGlow: "rgba(0, 115, 230, 0.15)" },
  aiml: { primary: 0x8b5cf6, secondary: 0xc084fc, bgGlow: "rgba(139, 92, 246, 0.15)" },
  automations: { primary: 0xf59e0b, secondary: 0xfcd34d, bgGlow: "rgba(245, 158, 11, 0.15)" },
  appdev: { primary: 0x10b981, secondary: 0x6ee7b7, bgGlow: "rgba(16, 185, 129, 0.15)" },
  growth: { primary: 0xf43f5e, secondary: 0xfb7185, bgGlow: "rgba(244, 63, 94, 0.15)" },
}

export function NeuralNetworkCanvas({ domainId = "agents", className = "" }: NeuralNetworkCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const animFrameIdRef = useRef<number | null>(null)
  const materialsRef = useRef<{ pointsMaterial?: THREE.PointsMaterial; linesMaterial?: THREE.LineBasicMaterial }>({})

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 600
    const height = container.clientHeight || 400

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 180

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    rendererRef.current = renderer
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    // 2. Generate 3D Particle Cloud & Connecting Graph
    const particleCount = 85
    const maxDistance = 45
    const positions = new Float32Array(particleCount * 3)
    const velocities: { x: number; y: number; z: number }[] = []

    const range = 130
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * range * 1.5
      positions[i * 3 + 1] = (Math.random() - 0.5) * range
      positions[i * 3 + 2] = (Math.random() - 0.5) * range * 0.8

      velocities.push({
        x: (Math.random() - 0.5) * 0.28,
        y: (Math.random() - 0.5) * 0.28,
        z: (Math.random() - 0.5) * 0.2,
      })
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    // Initial palette based on domain
    const palette = DOMAIN_PALETTES[domainId] || DOMAIN_PALETTES.agents

    // Points Material (Glowing nodes)
    const pointsMaterial = new THREE.PointsMaterial({
      color: palette.primary,
      size: 3.2,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    })
    materialsRef.current.pointsMaterial = pointsMaterial

    const pointsMesh = new THREE.Points(particleGeometry, pointsMaterial)
    scene.add(pointsMesh)

    // Connecting Lines Material (Neural synaptic links)
    const maxLineConnections = (particleCount * (particleCount - 1)) / 2
    const linePositions = new Float32Array(maxLineConnections * 6)
    const lineColors = new Float32Array(maxLineConnections * 6)

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3))

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
    materialsRef.current.linesMaterial = linesMaterial

    const linesMesh = new THREE.LineSegments(lineGeometry, linesMaterial)
    scene.add(linesMesh)

    // 3. Mouse Interaction Tracking
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = event.clientX - rect.left - width / 2
      const y = event.clientY - rect.top - height / 2
      targetX = x * 0.08
      targetY = y * 0.08
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    // 4. Animation Loop
    const primaryColor = new THREE.Color(palette.primary)
    const secondaryColor = new THREE.Color(palette.secondary)

    const animate = () => {
      // Smooth camera dampening on mouse move
      mouseX += (targetX - mouseX) * 0.04
      mouseY += (targetY - mouseY) * 0.04
      camera.position.x = mouseX
      camera.position.y = -mouseY
      camera.lookAt(scene.position)

      // Slowly rotate the entire network lattice
      pointsMesh.rotation.y += 0.0015
      linesMesh.rotation.y += 0.0015

      const posArr = particleGeometry.attributes.position.array as Float32Array

      // Update particle physics
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3] += velocities[i].x
        posArr[i * 3 + 1] += velocities[i].y
        posArr[i * 3 + 2] += velocities[i].z

        // Bounce back within bounds
        if (Math.abs(posArr[i * 3]) > range * 0.8) velocities[i].x *= -1
        if (Math.abs(posArr[i * 3 + 1]) > range * 0.6) velocities[i].y *= -1
        if (Math.abs(posArr[i * 3 + 2]) > range * 0.5) velocities[i].z *= -1
      }
      particleGeometry.attributes.position.needsUpdate = true

      // Recompute dynamic line connections
      let lineVertexIndex = 0
      let colorIndex = 0

      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = posArr[i * 3] - posArr[j * 3]
          const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1]
          const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2]
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (dist < maxDistance) {
            // Segment start
            linePositions[lineVertexIndex++] = posArr[i * 3]
            linePositions[lineVertexIndex++] = posArr[i * 3 + 1]
            linePositions[lineVertexIndex++] = posArr[i * 3 + 2]

            // Segment end
            linePositions[lineVertexIndex++] = posArr[j * 3]
            linePositions[lineVertexIndex++] = posArr[j * 3 + 1]
            linePositions[lineVertexIndex++] = posArr[j * 3 + 2]

            // Proximity alpha fading
            const alpha = 1.0 - dist / maxDistance
            const mixedColor = primaryColor.clone().lerp(secondaryColor, dist / maxDistance)

            lineColors[colorIndex++] = mixedColor.r * alpha
            lineColors[colorIndex++] = mixedColor.g * alpha
            lineColors[colorIndex++] = mixedColor.b * alpha

            lineColors[colorIndex++] = secondaryColor.r * alpha
            lineColors[colorIndex++] = secondaryColor.g * alpha
            lineColors[colorIndex++] = secondaryColor.b * alpha
          }
        }
      }

      lineGeometry.setDrawRange(0, lineVertexIndex / 3)
      lineGeometry.attributes.position.needsUpdate = true
      lineGeometry.attributes.color.needsUpdate = true

      renderer.render(scene, camera)
      animFrameIdRef.current = requestAnimationFrame(animate)
    }

    animate()

    // 5. Handle Resize
    const handleResize = () => {
      if (!container) return
      const newWidth = container.clientWidth
      const newHeight = container.clientHeight
      camera.aspect = newWidth / newHeight
      camera.updateProjectionMatrix()
      renderer.setSize(newWidth, newHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      renderer.dispose()
      particleGeometry.dispose()
      lineGeometry.dispose()
      pointsMaterial.dispose()
      linesMaterial.dispose()
    }
  }, [])

  // Smoothly update colors when domainId changes
  useEffect(() => {
    const palette = DOMAIN_PALETTES[domainId] || DOMAIN_PALETTES.agents
    if (materialsRef.current.pointsMaterial) {
      materialsRef.current.pointsMaterial.color.set(palette.primary)
    }
  }, [domainId])

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[320px] pointer-events-auto select-none ${className}`}
      aria-hidden="true"
    />
  )
}
