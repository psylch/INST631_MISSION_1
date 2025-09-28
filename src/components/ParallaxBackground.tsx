import React, { useEffect, useRef } from 'react'

const ParallaxBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Neural network animation
    const nodes: { x: number; y: number; connections: number[] }[] = []
    const nodeConnections: { from: number; to: number; opacity: number }[] = []

    // Generate nodes
    for (let i = 0; i < 50; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        connections: []
      })
    }

    // Generate connections
    nodes.forEach((node, i) => {
      const nearbyNodes = nodes
        .map((n, idx) => ({ node: n, index: idx, distance: Math.hypot(n.x - node.x, n.y - node.y) }))
        .filter(({ distance, index }) => distance < 200 && index !== i)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3)

      nearbyNodes.forEach(({ index }) => {
        if (!nodeConnections.some(conn => 
          (conn.from === i && conn.to === index) || 
          (conn.from === index && conn.to === i)
        )) {
          nodeConnections.push({
            from: i,
            to: index,
            opacity: Math.random() * 0.5 + 0.1
          })
        }
      })
    })

    let time = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Create gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
      )
      gradient.addColorStop(0, 'rgba(15, 23, 42, 0.9)')
      gradient.addColorStop(1, 'rgba(2, 6, 23, 0.95)')
      
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw connections with pulsing effect
      nodeConnections.forEach(conn => {
        const fromNode = nodes[conn.from]
        const toNode = nodes[conn.to]
        
        const pulseIntensity = Math.sin(time * 0.002 + conn.from * 0.1) * 0.3 + 0.7
        const opacity = conn.opacity * pulseIntensity

        ctx.beginPath()
        ctx.moveTo(fromNode.x, fromNode.y)
        ctx.lineTo(toNode.x, toNode.y)
        ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`
        ctx.lineWidth = 0.8
        ctx.stroke()
      })

      // Draw nodes with glow effect
      nodes.forEach((node, i) => {
        const pulse = Math.sin(time * 0.003 + i * 0.2) * 0.5 + 0.5
        const size = 2 + pulse * 1.5

        // Glow effect
        ctx.beginPath()
        const glowGradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 3)
        glowGradient.addColorStop(0, `rgba(34, 197, 94, ${0.8 * pulse})`)
        glowGradient.addColorStop(1, 'rgba(34, 197, 94, 0)')
        ctx.fillStyle = glowGradient
        ctx.arc(node.x, node.y, size * 3, 0, Math.PI * 2)
        ctx.fill()

        // Core node
        ctx.beginPath()
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(74, 222, 128, ${0.9 + pulse * 0.1})`
        ctx.fill()
      })

      time++
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)' }}
    />
  )
}

export default ParallaxBackground