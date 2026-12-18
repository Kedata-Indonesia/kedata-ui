import type { Meta, StoryObj } from 'storybook-solidjs'
import { Show, createSignal } from 'solid-js'
import {
  KiCheveronLeftOutline,
  KiHomeSolid,
  KiLogoutOutline,
  KiSettingsOutline,
  KiUserOutline,
  KiUsersOutline,
} from '@kedataindo/solid-icons'
import SidebarMenu from '../sidebar-menu'
import type { SidebarMenuProps } from '../index.types'

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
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

const miniClassNames: NonNullable<SidebarMenuProps['classNames']> = {
  trigger: 'mx-auto size-10 justify-center p-0',
  itemLabel: 'hidden',
  itemBadge: 'hidden',
  itemIndicator: 'hidden',
  collapse: 'hidden',
  group: 'hidden',
}

const Logo = (props: { compact?: boolean }) => (
  <div class="flex items-center gap-2">
    <span
      class={[
        'flex size-8 shrink-0 items-center justify-center rounded-lg',
        'bg-dark-900 text-sm font-bold text-white',
        'dark:bg-dark-50 dark:text-dark-900',
      ].join(' ')}
    >
      K
    </span>
    <Show when={!props.compact}>
      <span class="text-sm font-semibold">Kedata</span>
    </Show>
  </div>
)

const Base: StoryObj<typeof SidebarMenu> = {
  args: {
    items,
    activeId: 'home',
    defaultOpenIds: ['settings'],
  },
  render: (props) => <SidebarMenu {...props} />,
}

export const WithLogo: StoryObj<typeof SidebarMenu> = {
  render: () => (
    <div class={`${panelClass} w-64 p-3`}>
      <div class="mb-3 flex h-10 items-center">
        <Logo />
      </div>
      <SidebarMenu items={items} activeId="home" defaultOpenIds={['settings']} />
    </div>
  ),
}

export const Mini: StoryObj<typeof SidebarMenu> = {
  render: () => (
    <div class={`${panelClass} w-20 p-2`}>
      <div class="mb-2 flex h-10 items-center justify-center">
        <Logo compact />
      </div>
      <SidebarMenu items={items} activeId="home" classNames={miniClassNames} />
    </div>
  ),
}

const ToggleMiniDemo = () => {
  const [collapsed, setCollapsed] = createSignal(false)

  return (
    <div class={`${panelClass} ${collapsed() ? 'w-20 p-2' : 'w-64 p-3'} transition-[width] duration-200`}>
      <div class={`${collapsed() ? 'mb-2' : 'mb-3'} flex h-10 items-center`}>
        <Logo compact={collapsed()} />
      </div>
      <button
        type="button"
        class={toggleClass}
        aria-label={collapsed() ? 'Expand sidebar' : 'Collapse sidebar'}
        onClick={() => setCollapsed((current) => !current)}
      >
        <KiCheveronLeftOutline class={`size-4 transition-transform ${collapsed() ? 'rotate-180' : ''}`} />
      </button>
      <SidebarMenu
        items={items}
        activeId="home"
        defaultOpenIds={['settings']}
        classNames={collapsed() ? miniClassNames : undefined}
      />
    </div>
  )
}

export const ToggleMini: StoryObj<typeof SidebarMenu> = {
  parameters: { layout: 'padded' },
  render: () => <ToggleMiniDemo />,
}

export const BottomMenu: StoryObj<typeof SidebarMenu> = {
  render: () => (
    <div class={`${panelClass} w-64 p-3`}>
      <SidebarMenu items={items} activeId="home" defaultOpenIds={['settings']} />
      <div class="mt-auto border-t border-dark-200 pt-3 dark:border-dark-600">
        <SidebarMenu items={footerItems} ariaLabel="Sidebar footer menu" />
      </div>
    </div>
  ),
}

export const GroupMenu: StoryObj<typeof SidebarMenu> = {
  render: () => (
    <div class={`${panelClass} w-64 gap-4 p-3`}>
      {groupSections.map((section) => (
        <div class="flex flex-col gap-2">
          <span class={groupLabelClass}>{section.label}</span>
          <SidebarMenu items={section.items} activeId="dashboard" ariaLabel={`${section.label} menu`} />
        </div>
      ))}
    </div>
  ),
}

export { Base }
export default meta
