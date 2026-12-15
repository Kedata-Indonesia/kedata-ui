export const KDF_RESIZE_MESSAGE = 'kdf:resize' as const

export interface KdfResizeMessage {
  type: typeof KDF_RESIZE_MESSAGE
  height: number
}

export interface IframeResizerOptions {
  minHeight?: number
  maxHeight?: number
  origin?: string
}

export function createIframeResizer(iframe: HTMLIFrameElement, options: IframeResizerOptions = {}): () => void {
  const handler = (event: MessageEvent): void => {
    if (options.origin && event.origin !== options.origin) return
    if (event.source !== iframe.contentWindow) return
    const data = event.data as Partial<KdfResizeMessage> | null
    if (!data || data.type !== KDF_RESIZE_MESSAGE) return
    const height = Number(data.height)
    if (!Number.isFinite(height) || height <= 0) return
    const min = options.minHeight ?? 0
    const max = options.maxHeight ?? Number.POSITIVE_INFINITY
    iframe.style.height = `${Math.min(max, Math.max(min, Math.ceil(height)))}px`
  }
  window.addEventListener('message', handler)
  return () => window.removeEventListener('message', handler)
}

export interface IframeReporterOptions {
  targetOrigin?: string
}

export function startIframeResizeReporter(options: IframeReporterOptions = {}): () => void {
  if (typeof window === 'undefined' || window.parent === window) {
    return () => {}
  }
  const targetOrigin = options.targetOrigin ?? '*'
  let lastHeight = 0

  const notify = (): void => {
    const height = Math.ceil(
      Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0),
    )
    if (height === lastHeight) return
    lastHeight = height
    const message: KdfResizeMessage = { type: KDF_RESIZE_MESSAGE, height }
    window.parent.postMessage(message, targetOrigin)
  }

  const observer = new ResizeObserver(notify)
  observer.observe(document.documentElement)
  if (document.body) observer.observe(document.body)
  window.addEventListener('load', notify)
  notify()
  return () => {
    observer.disconnect()
    window.removeEventListener('load', notify)
  }
}
