import { css } from 'styled-system/css'

export const panelClass = css({
  position: 'relative',
  display: 'flex',
  h: '[768px]',
  w: '64',
  flexDirection: 'column',
  gap: '3',
  p: '3',
  borderWidth: '1px',
  borderColor: 'border.subtle',
  borderRadius: 'l3',
  overflow: 'visible',
  transition: 'width 200ms ease, padding 200ms ease',
  '&[data-mini=true]': { w: '20', p: '2', gap: '2' },
})

export const headerClass = css({
  display: 'flex',
  h: '10',
  alignItems: 'center',
  gap: '1',
})

export const logoClass = css({
  display: 'flex',
  minW: '0',
  flex: '1',
  alignItems: 'center',
  gap: '2',
  transition: 'gap 200ms ease, padding-left 200ms ease',
  '&[data-mini=true]': { pl: '4', gap: '0' },
})

export const logoMarkClass = css({
  display: 'flex',
  w: '8',
  h: '8',
  flexShrink: '0',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'l2',
  bg: 'fg.default',
  color: 'bg.default',
  fontSize: 'sm',
  fontWeight: 'bold',
})

export const brandClass = css({
  minW: '0',
  maxW: 'full',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  fontSize: 'sm',
  fontWeight: 'semibold',
  color: 'fg.default',
  opacity: '1',
  transition: 'max-width 200ms ease, opacity 200ms ease',
  '&[data-mini=true]': { maxW: '0', opacity: '0' },
})

export const toggleClass = css({
  position: 'absolute',
  top: '50%',
  right: '0',
  zIndex: '1',
  display: 'flex',
  w: '8',
  h: '8',
  flexShrink: '0',
  alignItems: 'center',
  justifyContent: 'center',
  transform: 'translate(50%, -50%)',
  borderWidth: '1px',
  borderColor: 'border.subtle',
  borderRadius: 'full',
  bg: 'bg.default',
  color: 'fg.muted',
  cursor: 'pointer',
  transition: 'background-color 150ms ease, color 150ms ease',
  _hover: { bg: 'bg.subtle', color: 'fg.default' },
})

export const toggleIconClass = css({ w: '4', h: '4', transition: 'transform 200ms ease' })

export const sectionClass = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2',
})

export const sectionLabelClass = css({
  px: '3',
  fontSize: 'xs',
  fontWeight: 'semibold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'fg.muted',
})

export const listClass = css({
  m: '0',
  p: '0',
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '1',
})

export const collapseClass = css({
  display: 'grid',
  overflow: 'hidden',
  transition: 'grid-template-rows 200ms ease-out, opacity 200ms ease-out, visibility 200ms',
  '&[data-open=true]': { gridTemplateRows: '1fr', opacity: '1', visibility: 'visible' },
  '&[data-open=false]': { gridTemplateRows: '0fr', opacity: '0', visibility: 'hidden' },
})

export const groupClass = css({
  m: '0',
  mt: '1',
  ml: '4',
  pl: '3',
  listStyle: 'none',
  display: 'flex',
  minH: '0',
  overflow: 'hidden',
  flexDirection: 'column',
  gap: '1',
  borderLeftWidth: '1px',
  borderColor: 'border.subtle',
})

export const triggerClass = css({
  display: 'flex',
  w: 'full',
  alignItems: 'center',
  gap: '3',
  px: '3',
  py: '2',
  border: '0',
  borderRadius: 'l2',
  bg: 'transparent',
  textAlign: 'left',
  fontSize: 'sm',
  color: 'fg.default',
  cursor: 'pointer',
  transition: 'background-color 150ms ease, color 150ms ease, gap 200ms ease, width 200ms ease, padding 200ms ease',
  _hover: { bg: 'bg.subtle' },
  '&[data-active=true]': { bg: 'bg.muted', fontWeight: 'semibold' },
  '&[data-active=true]:hover': { bg: 'bg.muted' },
  '&[data-disabled=true]': { opacity: '0.5', cursor: 'not-allowed' },
  '&[data-disabled=true]:hover': { bg: 'transparent' },
  '&[data-mini=true]': {
    justifyContent: 'center',
    mx: 'auto',
    w: '10',
    h: '10',
    px: '0',
    py: '0',
    gap: '0',
  },
})

export const iconClass = css({
  display: 'flex',
  w: '4',
  h: '4',
  flexShrink: '0',
  alignItems: 'center',
  justifyContent: 'center',
  '& > svg': { w: 'full', h: 'full' },
})
export const labelClass = css({
  minW: '0',
  maxW: 'full',
  flex: '1',
  truncate: true,
  opacity: '1',
  transition: 'max-width 200ms ease, opacity 200ms ease',
  '&[data-mini=true]': { maxW: '0', opacity: '0' },
})
export const badgeClass = css({
  ml: 'auto',
  maxW: 'full',
  overflow: 'hidden',
  px: '2',
  py: '0.5',
  borderRadius: 'full',
  bg: 'bg.muted',
  fontSize: 'xs',
  opacity: '1',
  transition: 'max-width 200ms ease, opacity 200ms ease',
  '&[data-mini=true]': { maxW: '0', px: '0', ml: '0', opacity: '0' },
})
export const indicatorClass = css({
  w: '4',
  h: '4',
  maxW: '4',
  overflow: 'hidden',
  opacity: '1',
  transition: 'transform 150ms, max-width 200ms ease, opacity 200ms ease',
  '&[data-mini=true]': { maxW: '0', opacity: '0' },
})

export const bottomClass = css({
  mt: 'auto',
  pt: '3',
  borderTopWidth: '1px',
  borderColor: 'border.subtle',
  '&[data-mini=true]': { pt: '2' },
})
