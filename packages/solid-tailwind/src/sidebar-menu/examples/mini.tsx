import { SidebarMenu, type SidebarMenuProps } from '@kedataindo/solid-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUserOutline, KiUsersOutline } from '@kedataindo/solid-icons'

const logoMarkClass = [
  'flex size-8 items-center justify-center rounded-lg',
  'bg-dark-900 text-sm font-bold text-white',
  'dark:bg-dark-50 dark:text-dark-900',
].join(' ')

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

const miniClassNames: NonNullable<SidebarMenuProps['classNames']> = {
  trigger: 'mx-auto size-10 justify-center p-0',
  itemLabel: 'hidden',
  itemBadge: 'hidden',
  itemIndicator: 'hidden',
  collapse: 'hidden',
  group: 'hidden',
}

export function Demo() {
  return (
    <div class="flex h-[768px] w-20 flex-col rounded-lg border border-dark-200 p-2 dark:border-dark-600">
      <div class="mb-2 flex h-10 items-center justify-center">
        <span class={logoMarkClass}>K</span>
      </div>
      <SidebarMenu items={items} activeId="home" classNames={miniClassNames} />
    </div>
  )
}
