import { For } from 'solid-js'
import { SidebarMenu } from '@kedataindo/solid-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUsersOutline } from '@kedataindo/solid-icons'

const sections = [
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

export function Demo() {
  return (
    <div class="flex h-[768px] w-64 flex-col gap-4 rounded-lg border border-dark-200 p-3 dark:border-dark-600">
      <For each={sections}>
        {(section) => (
          <div class="flex flex-col gap-2">
            <span class="px-3 text-xs font-semibold uppercase tracking-wider text-dark-400 dark:text-dark-500">
              {section.label}
            </span>
            <SidebarMenu items={section.items} activeId="dashboard" ariaLabel={`${section.label} menu`} />
          </div>
        )}
      </For>
    </div>
  )
}
