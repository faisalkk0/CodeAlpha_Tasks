import toast from 'react-hot-toast'

/**
 * Clipboard helpers with toast feedback.
 */

export async function copyToClipboard(text, successMessage = 'Copied Successfully') {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    toast.success(successMessage)
    return true
  } catch {
    toast.error('Failed to copy')
    return false
  }
}

export function formatQuoteForCopy(quote) {
  if (!quote) return ''
  return `"${quote.quote}"\n— ${quote.author}`
}

export function formatShareText(quote) {
  if (!quote) return ''
  return `"${quote.quote}" — ${quote.author}`
}
