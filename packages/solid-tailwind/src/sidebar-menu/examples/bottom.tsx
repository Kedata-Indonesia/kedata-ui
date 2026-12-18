import { SidebarMenu } from '@kedataindo/solid-tailwind'
import { KiHomeSolid, KiLogoutOutline, KiSettingsOutline } from '@kedataindo/solid-icons'

const items = [
  { id: 'home', label: 'Home', href: '#', icon: KiHomeSolid },
  { id: 'settings', label: 'Settings', href: '#', icon: KiSettingsOutline },
]

const footerItems = [{ id: 'logout', label: 'Logout', href: '#', icon: KiLogoutOutline }]

export function Demo() {
  return (
    <div class="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
      <SidebarMenu items={items} activeId="home" />
      <div class="mt-auto border-t border-dark-200 pt-3 dark:border-dark-600">
        <SidebarMenu items={footerItems} ariaLabel="Sidebar footer menu" />
      </div>
    </div>
  )
}
