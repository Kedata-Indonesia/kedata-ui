interface NavLinkItem {
  label: string
  href: string
  hrefPrefix: string
  icon?: React.ElementType
}

export const navLinks: NavLinkItem[] = [
  {
    label: 'Docs',
    href: '/docs/overview/about',
    hrefPrefix: '/docs',
  },
  {
    label: 'Examples',
    href: '/examples',
    hrefPrefix: '/examples',
  },
  {
    label: 'Showcase',
    href: '/showcase',
    hrefPrefix: '/showcase',
  },
  {
    label: 'Blog',
    href: '/blog',
    hrefPrefix: '/blog',
  },
  {
    label: 'Studio',
    href: '/studio',
    hrefPrefix: '/studio',
  },
]
