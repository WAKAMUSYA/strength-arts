'use client'

import { useSyncExternalStore } from 'react'
import { ArrowDown } from 'lucide-react'

function subscribeToHashChange(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getHash() {
  return window.location.hash
}

function getServerHash() {
  return ''
}

export default function LabSectionLinks({
  label,
  links,
  className,
}: {
  label: string
  links: readonly { id: string; title: string }[]
  className: string
}) {
  const hash = useSyncExternalStore(subscribeToHashChange, getHash, getServerHash)

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap gap-2">
        {links.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={hash === `#${id}` ? 'location' : undefined}
              className="site-button site-button-outline site-focus"
            >
              {title} <ArrowDown size={14} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
