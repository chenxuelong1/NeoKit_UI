/**
 * useRipple - Material-style ripple effect for interactive elements
 *
 * Usage:
 *   <button @pointerdown="createRipple"></button>
 *   const { createRipple } = useRipple()
 */
import { ref } from 'vue'

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

export function useRipple() {
  const ripples = ref<Ripple[]>([])
  let nextId = 0

  function createRipple(event: PointerEvent) {
    const target = event.currentTarget as HTMLElement
    if (!target) return

    const rect = target.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2

    const ripple: Ripple = {
      id: nextId++,
      x,
      y,
      size,
    }

    ripples.value = [...ripples.value, ripple]

    // Clean up after animation
    setTimeout(() => {
      ripples.value = ripples.value.filter((r) => r.id !== ripple.id)
    }, 600)
  }

  return {
    ripples,
    createRipple,
  }
}
