export function resolveMediaUrl(
  uploadField: unknown,
  fallbackPath?: string | null,
): string | null {
  if (uploadField && typeof uploadField === 'object' && 'url' in uploadField) {
    const url = (uploadField as { url?: string | null }).url
    if (url) return url
  }
  return fallbackPath || null
}

export function buildWhatsappUrl(number: string, message?: string | null): string {
  const cleanNumber = (number || '84938737748').replace(/\D/g, '')
  if (!message) return `https://wa.me/${cleanNumber}`
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}
