export const VIEWPORT_CONFIG = {
  once: true,
  margin: '-80px',
}

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

export const fadeUpVariant = (reduced = false) => ({
  hidden: {
    opacity: 0,
    y: reduced ? 0 : 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reduced ? 0.25 : 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
})

export const staggerContainerVariant = (stagger = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
})

export const heroWordVariant = (reduced = false) => ({
  hidden: {
    opacity: 0,
    y: reduced ? 0 : 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reduced ? 0.2 : 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
})
