import clsx from 'clsx'
import { tv } from 'tailwind-variants'
import sidebarMenuParts from './sidebar-menu.parts'

const sidebarMenuSlots = tv({
  slots: {
    root: 'color-palette-primary flex w-full flex-col',
    list: 'm-0 flex list-none flex-col gap-1 p-0',
    item: 'w-full',
    trigger: clsx(
      'group/sidebar-item flex w-full items-center gap-3 rounded-lg border-0 bg-transparent',
      'px-3 py-2 text-body-base text-dark-700 no-underline transition-colors',
      'hover:bg-palette-50 hover:text-palette-600',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-500',
      'data-[active=true]:bg-palette-50 data-[active=true]:font-semibold',
      'data-[active=true]:text-palette-600',
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
      'dark:text-dark-200 dark:hover:bg-dark-700 dark:hover:text-dark-50',
      'dark:data-[active=true]:bg-dark-700 dark:data-[active=true]:text-dark-50',
    ),
    itemIcon: 'size-4 shrink-0',
    itemLabel: 'flex-1 truncate text-left',
    itemBadge: clsx(
      'ml-auto rounded-full bg-palette-100 px-2 py-0.5 text-xs',
      'text-palette-600 dark:bg-dark-600 dark:text-dark-50',
    ),
    itemIndicator: clsx('size-4 shrink-0 transition-transform', 'data-[open=true]:rotate-90'),
    collapse: clsx(
      'grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out',
      'data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 data-[open=true]:visible',
      'data-[open=false]:grid-rows-[0fr] data-[open=false]:opacity-0 data-[open=false]:invisible',
    ),
    group: clsx(
      'm-0 ml-4 mt-1 flex min-h-0 list-none flex-col gap-1 overflow-hidden border-l',
      'border-dark-200 pl-3 dark:border-dark-600',
    ),
  },
  variants: {
    withParts: {
      true: sidebarMenuParts,
    },
  },
  defaultVariants: {
    withParts: true,
  },
})

type SidebarMenuSlots = typeof sidebarMenuSlots
export type SidebarMenuClassNames = Partial<SidebarMenuSlots['slots']>

export default sidebarMenuSlots
