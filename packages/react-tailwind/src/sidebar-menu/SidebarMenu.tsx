import { KiCheveronRightOutline } from '@kedataindo/react-icons'
import { useSidebarMenu } from './useSidebarMenu'
import type { SidebarMenuItem, SidebarMenuProps } from './index.types'

export function SidebarMenu(props: SidebarMenuProps) {
  const api = useSidebarMenu(props)

  const renderItems = (items: SidebarMenuItem[]) =>
    items.map((item) => {
      const children = item.children ?? []
      const hasChildren = children.length > 0
      const active = item.active ?? item.id === api.activeId
      const Icon = item.icon
      const triggerProps = api.getTriggerProps(item, active, hasChildren)
      const content = (
        <>
          {Icon && <Icon {...api.getItemIconProps()} />}
          <span {...api.getItemLabelProps()}>{item.label}</span>
          {item.badge !== undefined && item.badge !== null && <span {...api.getItemBadgeProps()}>{item.badge}</span>}
          {hasChildren && <KiCheveronRightOutline {...api.getItemIndicatorProps(item)} />}
        </>
      )

      return (
        <li key={item.id} {...api.getItemProps()}>
          {item.href && !hasChildren ? (
            <a href={item.href} {...triggerProps} tabIndex={item.disabled ? -1 : undefined}>
              {content}
            </a>
          ) : (
            <button type="button" {...triggerProps} disabled={item.disabled}>
              {content}
            </button>
          )}
          {hasChildren && (
            <div {...api.getCollapseProps(item)}>
              <ul {...api.getGroupProps()}>{renderItems(children)}</ul>
            </div>
          )}
        </li>
      )
    })

  return (
    <nav {...api.getRootProps()}>
      <ul {...api.getListProps()}>{renderItems(api.items)}</ul>
    </nav>
  )
}
