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

const panelClass = 'relative flex h-[768px] flex-col rounded-lg border border-dark-200 dark:border-dark-600'
const toggleClass = [
  'absolute left-1/2 top-1/2 z-[1] flex size-8 -translate-x-1/2 -translate-y-1/2',
  'items-center justify-center rounded-full border border-dark-200 bg-white',
  'text-dark-500 hover:bg-dark-100 dark:border-dark-600 dark:bg-dark-900',
  'dark:text-dark-300 dark:hover:bg-dark-700',
].join(' ')

const miniClassNames: NonNullable<SidebarMenuProps['classNames']> = {
  trigger: 'mx-auto size-10 justify-center p-0',
  itemLabel: 'hidden',
  itemBadge: 'hidden',
  itemIndicator: 'hidden',
  collapse: 'hidden',
  group: 'hidden',
}

const logo = (compact = false) =>
  h('div', { class: 'flex items-center gap-2' }, [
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
    ...(compact ? [] : [h('span', { class: 'text-sm font-semibold' }, 'Kedata')]),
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
  render: () => ({
    setup() {
      const collapsed = ref(false)
      return () =>
        h(
          'div',
          {
            class: `${panelClass} ${collapsed.value ? 'w-20 p-2' : 'w-64 p-3'} transition-[width] duration-200`,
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
              classNames: collapsed.value ? miniClassNames : undefined,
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

export { Base }
export default meta
