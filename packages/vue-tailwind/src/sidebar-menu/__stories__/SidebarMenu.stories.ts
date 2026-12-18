import type { Meta, StoryObj } from '@storybook/vue3'
import { h, ref } from 'vue'
import {
  KiCheveronLeftOutline,
  KiHomeSolid,
  KiLogoutOutline,
  KiSettingsOutline,
  KiUserOutline,
  KiUsersOutline,
} from '@kedataindo/vue-icons'
import SidebarMenu from '../SidebarMenu.vue'
import type { SidebarMenuProps } from '../index.types'

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
}

const items = [
  { id: 'home', label: 'Home', href: '#', icon: KiHomeSolid },
  {
    id: 'settings',
    label: 'Settings',
    icon: KiSettingsOutline,
    children: [
      { id: 'profile', label: 'Profile', href: '#', icon: KiUserOutline },
      { id: 'users', label: 'Users', badge: 12, icon: KiUsersOutline },
    ],
  },
]

const footerItems = [{ id: 'logout', label: 'Logout', href: '#', icon: KiLogoutOutline }]

const groupSections = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    items: [{ id: 'dashboard', label: 'Dashboard', href: '#', icon: KiHomeSolid }],
  },
  {
    id: 'program',
    label: 'Program',
    items: [
      { id: 'explore', label: 'Jelajahi Program', href: '#', icon: KiSettingsOutline },
      { id: 'my-programs', label: 'Program Saya', href: '#', icon: KiUsersOutline },
    ],
  },
]

const groupLabelClass = 'px-3 text-xs font-semibold uppercase tracking-wider text-dark-400 dark:text-dark-500'

const panelClass = 'relative flex h-[768px] flex-col rounded-lg border border-dark-200 dark:border-dark-600'
const toggleClass = [
  'absolute right-0 top-1/2 z-[1] flex size-8 translate-x-1/2 -translate-y-1/2',
  'items-center justify-center rounded-full border border-dark-200 bg-white',
  'text-dark-500 hover:bg-dark-100 dark:border-dark-600 dark:bg-dark-900',
  'dark:text-dark-300 dark:hover:bg-dark-700',
].join(' ')

const brandClass = [
  'overflow-hidden whitespace-nowrap text-sm font-semibold',
  'transition-[max-width,opacity] duration-200',
].join(' ')

const menuClassNames = (collapsed: boolean): NonNullable<SidebarMenuProps['classNames']> => ({
  trigger: [
    'transition-[width,height,padding,gap] duration-200',
    collapsed ? 'mx-auto size-10 justify-center gap-0 p-0' : '',
  ].join(' '),
  itemLabel: [
    'overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-200',
    collapsed ? 'max-w-0 opacity-0' : 'max-w-full opacity-100',
  ].join(' '),
  itemBadge: [
    'overflow-hidden transition-[max-width,opacity] duration-200',
    collapsed ? 'max-w-0 opacity-0' : 'max-w-full opacity-100',
  ].join(' '),
  itemIndicator: [
    'overflow-hidden transition-[max-width,opacity,transform] duration-200',
    collapsed ? 'max-w-0 opacity-0' : 'max-w-full opacity-100',
  ].join(' '),
  collapse: collapsed ? '!grid-rows-[0fr] !opacity-0 !invisible' : '',
})

const miniClassNames = menuClassNames(true)

const logo = (compact = false) =>
  h('div', { class: `flex items-center transition-[gap] duration-200 ${compact ? 'gap-0' : 'gap-2'}` }, [
    h(
      'span',
      {
        class: [
          'flex size-8 shrink-0 items-center justify-center rounded-lg',
          'bg-dark-900 text-sm font-bold text-white',
          'dark:bg-dark-50 dark:text-dark-900',
        ].join(' '),
      },
      'K',
    ),
    h(
      'span',
      {
        class: [brandClass, compact ? 'max-w-0 opacity-0' : 'max-w-40 opacity-100'].join(' '),
      },
      'Kedata',
    ),
  ])

const Base: StoryObj<typeof SidebarMenu> = {
  args: {
    items,
    activeId: 'home',
    defaultOpenIds: ['settings'],
  },
  render: (props) => ({
    setup() {
      return () => h(SidebarMenu, props)
    },
  }),
}

export const WithLogo: StoryObj<typeof SidebarMenu> = {
  render: () => ({
    setup() {
      return () =>
        h('div', { class: `${panelClass} w-64 p-3` }, [
          h('div', { class: 'mb-3 flex h-10 items-center' }, [logo()]),
          h(SidebarMenu, {
            items,
            activeId: 'home',
            defaultOpenIds: ['settings'],
          }),
        ])
    },
  }),
}

export const Mini: StoryObj<typeof SidebarMenu> = {
  render: () => ({
    setup() {
      return () =>
        h('div', { class: `${panelClass} w-20 p-2` }, [
          h('div', { class: 'mb-2 flex h-10 items-center justify-center' }, [logo(true)]),
          h(SidebarMenu, {
            items,
            activeId: 'home',
            classNames: miniClassNames,
          }),
        ])
    },
  }),
}

export const ToggleMini: StoryObj<typeof SidebarMenu> = {
  parameters: { layout: 'padded' },
  render: () => ({
    setup() {
      const collapsed = ref(false)
      return () =>
        h(
          'div',
          {
            class: `${panelClass} ${collapsed.value ? 'w-20 p-2' : 'w-64 p-3'} transition-[width,padding] duration-200`,
          },
          [
            h(
              'div',
              {
                class: `${collapsed.value ? 'mb-2' : 'mb-3'} flex h-10 items-center`,
              },
              [logo(collapsed.value)],
            ),
            h(
              'button',
              {
                type: 'button',
                class: toggleClass,
                'aria-label': collapsed.value ? 'Expand sidebar' : 'Collapse sidebar',
                onClick: () => {
                  collapsed.value = !collapsed.value
                },
              },
              [
                h(KiCheveronLeftOutline, {
                  class: `size-4 transition-transform ${collapsed.value ? 'rotate-180' : ''}`,
                }),
              ],
            ),
            h(SidebarMenu, {
              items,
              activeId: 'home',
              defaultOpenIds: ['settings'],
              classNames: menuClassNames(collapsed.value),
            }),
          ],
        )
    },
  }),
}

export const BottomMenu: StoryObj<typeof SidebarMenu> = {
  render: () => ({
    setup() {
      return () =>
        h('div', { class: `${panelClass} w-64 p-3` }, [
          h(SidebarMenu, {
            items,
            activeId: 'home',
            defaultOpenIds: ['settings'],
          }),
          h(
            'div',
            {
              class: 'mt-auto border-t border-dark-200 pt-3 dark:border-dark-600',
            },
            [
              h(SidebarMenu, {
                items: footerItems,
                ariaLabel: 'Sidebar footer menu',
              }),
            ],
          ),
        ])
    },
  }),
}

export const GroupMenu: StoryObj<typeof SidebarMenu> = {
  render: () => ({
    setup() {
      return () =>
        h('div', { class: `${panelClass} w-64 gap-4 p-3` }, [
          ...groupSections.map((section) =>
            h('div', { key: section.id, class: 'flex flex-col gap-2' }, [
              h('span', { class: groupLabelClass }, section.label),
              h(SidebarMenu, {
                items: section.items,
                activeId: 'dashboard',
                ariaLabel: `${section.label} menu`,
              }),
            ]),
          ),
        ])
    },
  }),
}

export { Base }
export default meta
