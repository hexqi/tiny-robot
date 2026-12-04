import { ref, watchPostEffect, type ComponentPublicInstance } from 'vue'

export function useSkillDialogAccessibility(title: () => string) {
  const modal = ref<ComponentPublicInstance | null>(null)

  watchPostEffect(() => {
    const name = title()
    const root = modal.value?.$el
    if (!(root instanceof HTMLElement)) return

    // Older TinyModal releases render the same panel without accessible dialog attributes.
    const panel = root.querySelector<HTMLElement>(':scope > .tiny-modal__box')
    if (!panel) return

    if (!panel.hasAttribute('role')) panel.setAttribute('role', 'dialog')
    if (!panel.hasAttribute('aria-modal')) panel.setAttribute('aria-modal', 'true')
    if (!panel.hasAttribute('aria-labelledby')) panel.setAttribute('aria-label', name)
  })

  return modal
}
