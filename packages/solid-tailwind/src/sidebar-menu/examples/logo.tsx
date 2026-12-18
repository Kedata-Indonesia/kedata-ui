import { SidebarMenu } from '@kedataindo/solid-tailwind'
import { KiHomeSolid, KiSettingsOutline } from '@kedataindo/solid-icons'

const logoMarkClass = [
  'flex size-8 items-center justify-center rounded-lg',
  'bg-dark-900 text-sm font-bold text-white',
  'dark:bg-dark-50 dark:text-dark-900',
].join(' ')

const items = [
  { id: 'home', label: 'Home', href: '#', icon: KiHomeSolid },
  { id: 'settings', label: 'Settings', href: '#', icon: KiSettingsOutline },
]

export function Demo() {
  return (
    <div class="flex h-[768px] w-64 flex-col rounded-lg border border-dark-200 p-3 dark:border-dark-600">
      <div class="mb-3 flex h-10 items-center gap-2">
        <span class={logoMarkClass}>K</span>
        <span class="text-sm font-semibold">Kedata</span>
      </div>
      <SidebarMenu items={items} activeId="home" />
    </div>
  )
}
