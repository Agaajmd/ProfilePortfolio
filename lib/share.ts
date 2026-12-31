/** Returns "shared", "copied", or "cancelled". Works on phones, desktop and plain-http previews. */
export async function shareLink(data: { title: string; text: string; url: string }) {
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share(data)
      return "shared" as const
    } catch (error) {
      if ((error as Error).name === "AbortError") return "cancelled" as const
    }
  }

  try {
    await navigator.clipboard.writeText(data.url)
    return "copied" as const
  } catch {
    const field = document.createElement("textarea")
    field.value = data.url
    field.style.position = "fixed"
    field.style.opacity = "0"
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand("copy")
    field.remove()
    if (ok) return "copied" as const
    window.prompt(data.title, data.url)
    return "cancelled" as const
  }
}
