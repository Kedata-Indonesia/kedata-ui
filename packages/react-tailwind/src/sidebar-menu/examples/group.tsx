import { SidebarMenu } from '@kedataindo/react-tailwind'
import { KiHomeSolid, KiSettingsOutline, KiUsersOutline } from '@kedataindo/react-icons'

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
    <div className="flex h-[768px] w-64 flex-col gap-4 rounded-lg border border-dark-200 p-3 dark:border-dark-600">
      {sections.map((section) => (
        <div key={section.id} className="flex flex-col gap-2">
          <span className="px-3 text-xs font-semibold uppercase tracking-wider text-dark-400 dark:text-dark-500">
            {section.label}
          </span>
          <SidebarMenu items={section.items} activeId="dashboard" ariaLabel={`${section.label} menu`} />
        </div>
      ))}
    </div>
  )
}
