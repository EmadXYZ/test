import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

interface DialogA11yOptions {
  /**
   * Whether closing this dialog should return focus to the element that was
   * focused when it opened. Pass false when a nested dialog takes over (the
   * nested dialog then restores focus to its own trigger).
   */
  restoreFocus?: boolean
}

/**
 * Accessible dialog behaviour: Escape to close, focus containment,
 * focus restoration and body scroll locking.
 */
export function useDialogA11y(
  open: boolean,
  onClose: () => void,
  containerRef: RefObject<HTMLElement>,
  options?: DialogA11yOptions,
) {
  const restoreRef = useRef(options?.restoreFocus ?? true)
  restoreRef.current = options?.restoreFocus ?? true

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const container = containerRef.current
    const overflow = document.body.style.overflow
    const paddingRight = document.body.style.paddingRight

    // Compensate for the scrollbar so the page does not jump.
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`

    const focusables = () =>
      Array.from(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      )

    // Only move focus into the dialog on first open — when it re-activates
    // after a nested dialog closes, the nested dialog already restored focus.
    const first = focusables()[0]
    if (!container?.contains(document.activeElement)) first?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (restoreRef.current && previouslyFocused?.isConnected) previouslyFocused.focus()
    }
  }, [open, onClose, containerRef])
}
