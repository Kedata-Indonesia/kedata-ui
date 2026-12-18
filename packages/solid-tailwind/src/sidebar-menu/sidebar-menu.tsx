import { For, Show, createComponent, type Component } from 'solid-js'
import { KiCheveronRightOutline } from '@kedataindo/solid-icons'
import useSidebarMenu from './use-sidebar-menu'
import type { SidebarMenuItem, SidebarMenuProps } from './index.types'

const SidebarMenu: Component<SidebarMenuProps> = (props) => {
  const api = useSidebarMenu(props)

  const renderItems = (items: SidebarMenuItem[]) => (
    <For each={items}>
      {(item) => {
        const children = () => item.children ?? []
        const hasChildren = () => children().length > 0
        const active = () => item.active ?? item.id === api.getActiveId()
        const triggerProps = () => api.getTriggerProps(item, active(), hasChildren())
        const isLink = () => Boolean(item.href) && !hasChildren()
        const content = (
          <>
            <Show when={item.icon}>{(Icon) => createComponent(Icon(), api.getItemIconProps())}</Show>
            <span {...api.getItemLabelProps()}>{item.label}</span>
            <Show when={item.badge !== undefined && item.badge !== null}>
              <span {...api.getItemBadgeProps()}>{item.badge}</span>
            </Show>
            <Show when={hasChildren()}>
              <KiCheveronRightOutline {...api.getItemIndicatorProps(item)} />
            </Show>
          </>
        )

        return (
          <li {...api.getItemProps()}>
            <Show
              when={isLink()}
              fallback={
                <button type="button" {...triggerProps()} disabled={item.disabled}>
                  {content}
                </button>
              }
            >
              <a href={item.href} {...triggerProps()} tabIndex={item.disabled ? -1 : undefined}>
                {content}
              </a>
            </Show>
            <Show when={hasChildren()}>
              <div {...api.getCollapseProps(item)}>
                <ul {...api.getGroupProps()}>{renderItems(children())}</ul>
              </div>
            </Show>
          </li>
        )
      }}
    </For>
  )

  return (
    <nav {...api.getRootProps()}>
      <ul {...api.getListProps()}>{renderItems(api.getItems())}</ul>
    </nav>
  )
}

export default SidebarMenu
