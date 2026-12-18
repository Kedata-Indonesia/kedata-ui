'use client'

import { useState, type ReactNode } from 'react'
import {
  badgeClass,
  collapseClass,
  groupClass,
  iconClass,
  indicatorClass,
  labelClass,
  listClass,
  triggerClass,
} from './sidebar-menu.styles'

export type SidebarMenuItem = {
  id: string
  label: ReactNode
  icon?: ReactNode
  href?: string
  badge?: ReactNode
  active?: boolean
  disabled?: boolean
  children?: SidebarMenuItem[]
  onClick?: () => void
}

export type SidebarMenuProps = {
  items: SidebarMenuItem[]
  activeId?: string
  openIds?: string[]
  defaultOpenIds?: string[]
  onSelect?: (item: SidebarMenuItem) => void
  onOpenChange?: (openIds: string[]) => void
  ariaLabel?: string
  mini?: boolean
}

type ItemProps = {
  item: SidebarMenuItem
  activeId?: string
  openIds: string[]
  mini: boolean
  onSelect?: (item: SidebarMenuItem) => void
  onToggle: (item: SidebarMenuItem) => void
}

const SidebarMenuRow = (props: ItemProps) => {
  const { item, activeId, openIds, mini, onSelect, onToggle } = props
  const children = item.children ?? []
  const hasChildren = children.length > 0
  const isOpen = openIds.includes(item.id)
  const isActive = item.active ?? item.id === activeId

  const handleClick = () => {
    if (item.disabled) return
    if (hasChildren) onToggle(item)
    else {
      item.onClick?.()
      onSelect?.(item)
    }
  }

  const content = (
    <>
      {item.icon && (
        <span className={iconClass} aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className={labelClass} data-mini={mini}>
        {item.label}
      </span>
      {item.badge !== undefined && (
        <span className={badgeClass} data-mini={mini}>
          {item.badge}
        </span>
      )}
      {hasChildren && (
        <svg
          className={indicatorClass}
          data-mini={mini}
          style={{ transform: isOpen ? 'rotate(90deg)' : undefined }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 18l6-6l-6-6" />
        </svg>
      )}
    </>
  )

  const triggerProps = {
    className: triggerClass,
    'data-active': isActive,
    'data-disabled': item.disabled,
    'data-mini': mini,
    'aria-current': isActive ? ('page' as const) : undefined,
    'aria-expanded': hasChildren ? isOpen : undefined,
    'aria-disabled': item.disabled ? true : undefined,
    onClick: handleClick,
  }

  return (
    <li>
      {item.href && !hasChildren ? (
        <a href={item.href} {...triggerProps} tabIndex={item.disabled ? -1 : undefined}>
          {content}
        </a>
      ) : (
        <button
          type="button"
          {...triggerProps}
          disabled={item.disabled}
          aria-label={mini ? (typeof item.label === 'string' ? item.label : undefined) : undefined}
        >
          {content}
        </button>
      )}
      {hasChildren && (
        <div className={collapseClass} data-open={!mini && isOpen} aria-hidden={!isOpen || mini}>
          <ul className={groupClass}>
            {children.map((child) => (
              <SidebarMenuRow
                key={child.id}
                item={child}
                activeId={activeId}
                openIds={openIds}
                mini={mini}
                onSelect={onSelect}
                onToggle={onToggle}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

export const SidebarMenu = (props: SidebarMenuProps) => {
  const { items, activeId, mini = false, ariaLabel = 'Sidebar menu' } = props
  const [internalOpenIds, setInternalOpenIds] = useState(props.defaultOpenIds ?? [])
  const openIds = props.openIds ?? internalOpenIds

  const toggle = (item: SidebarMenuItem) => {
    const next = openIds.includes(item.id) ? openIds.filter((id) => id !== item.id) : [...openIds, item.id]
    if (props.openIds === undefined) setInternalOpenIds(next)
    props.onOpenChange?.(next)
  }

  return (
    <nav aria-label={ariaLabel}>
      <ul className={listClass}>
        {items.map((item) => (
          <SidebarMenuRow
            key={item.id}
            item={item}
            activeId={activeId}
            openIds={openIds}
            mini={mini}
            onSelect={props.onSelect}
            onToggle={toggle}
          />
        ))}
      </ul>
    </nav>
  )
}
