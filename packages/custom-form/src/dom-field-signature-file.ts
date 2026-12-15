import { el, withFieldChrome, type FieldRenderContext } from './dom-utils'
import type { UploadedFileMeta } from './types'

export function renderSignature(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const box = el('div', 'kdf-signature-box')
  const canvas = el('canvas', 'kdf-signature-canvas')
  canvas.dataset.kdfKey = field.key
  const width = 600
  const height = 140
  canvas.width = width
  canvas.height = height
  const ctx2d = canvas.getContext('2d')
  if (ctx2d) {
    ctx2d.lineWidth = 2
    ctx2d.lineCap = 'round'
    ctx2d.strokeStyle = '#111827'
    if (typeof ctx.value === 'string' && ctx.value.startsWith('data:image')) {
      const img = new Image()
      img.onload = () => ctx2d.drawImage(img, 0, 0, width, height)
      img.src = ctx.value
    }
  }

  let drawing = false
  const point = (event: PointerEvent): [number, number] => {
    const rect = canvas.getBoundingClientRect()
    return [((event.clientX - rect.left) / rect.width) * width, ((event.clientY - rect.top) / rect.height) * height]
  }
  canvas.addEventListener('pointerdown', (event) => {
    if (state.disabled || !ctx2d) return
    drawing = true
    canvas.setPointerCapture(event.pointerId)
    const [x, y] = point(event)
    ctx2d.beginPath()
    ctx2d.moveTo(x, y)
  })
  canvas.addEventListener('pointermove', (event) => {
    if (!drawing || !ctx2d) return
    const [x, y] = point(event)
    ctx2d.lineTo(x, y)
    ctx2d.stroke()
  })
  const finish = () => {
    if (!drawing) return
    drawing = false
    store.setValue(field.key, canvas.toDataURL('image/png'))
  }
  canvas.addEventListener('pointerup', finish)
  canvas.addEventListener('pointercancel', finish)

  const toolbar = el('div', 'kdf-signature-toolbar')
  toolbar.appendChild(el('span', undefined, 'Tanda tangan'))
  const clear = el('button', 'kdf-btn kdf-btn-ghost', 'Hapus')
  clear.type = 'button'
  clear.disabled = state.disabled
  clear.addEventListener('click', () => {
    ctx2d?.clearRect(0, 0, width, height)
    store.setValue(field.key, '')
  })
  toolbar.appendChild(clear)
  box.append(canvas, toolbar)
  return withFieldChrome(ctx, box)
}

export function renderFile(ctx: FieldRenderContext): HTMLElement {
  const { field, state, store } = ctx
  const wrap = el('div')
  const input = el('input', 'kdf-input')
  input.type = 'file'
  input.id = `kdf-${field.key}`
  input.name = field.key
  input.disabled = state.disabled
  input.multiple = Boolean(field.multiple)
  const accept = field.validation?.accept
  if (accept && accept.length > 0) input.accept = accept.join(',')
  const currentFiles = Array.isArray(ctx.value)
    ? (ctx.value as UploadedFileMeta[]).filter((file) => file && typeof file === 'object')
    : []
  wrap.appendChild(input)
  input.addEventListener('change', () => {
    for (const meta of currentFiles) {
      if (typeof meta.url === 'string' && meta.url.startsWith('blob:')) {
        URL.revokeObjectURL(meta.url)
      }
    }
    const files = Array.from(input.files ?? [])
    const metas: UploadedFileMeta[] = files.map((file) => ({
      id: `${Date.now()}-${file.name}`,
      key: file.name,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      contentType: file.type,
    }))
    store.setValue(field.key, field.multiple ? metas : metas.slice(0, 1))
  })
  if (currentFiles.length > 0) {
    const list = el('div', 'kdf-choice-list')
    for (const meta of currentFiles) {
      list.appendChild(el('span', 'kdf-help', meta.name))
    }
    wrap.appendChild(list)
  }
  return withFieldChrome(ctx, wrap)
}
