import { SidebarMenu } from '@kedataindo/react-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUserOutline, KiUsersOutline } from '@kedataindo/react-icons'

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

export function Demo() {
  return (
    <div className="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
      <SidebarMenu items={items} activeId="home" defaultOpenIds={['settings']} />
    </div>
  )
}
