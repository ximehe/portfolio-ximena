/** Copia un texto. Fuera de https el navegador no ofrece el portapapeles: ahí se copia desde un campo invisible. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const focused = document.activeElement as HTMLElement | null
    const field = document.createElement('textarea')
    field.value = text
    field.readOnly = true
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
    document.body.append(field)
    field.focus({ preventScroll: true })
    field.setSelectionRange(0, text.length)
    const copied = document.execCommand('copy')
    field.remove()
    focused?.focus({ preventScroll: true })
    if (!copied) throw new Error('No se pudo copiar')
  }
}
