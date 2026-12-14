export type IconName =
  | 'activity'
  | 'bell'
  | 'box'
  | 'calendar'
  | 'dashboard'
  | 'close'
  | 'edit'
  | 'file'
  | 'grid'
  | 'image'
  | 'life-buoy'
  | 'menu'
  | 'more-horizontal'
  | 'package'
  | 'search'
  | 'settings'
  | 'shopping-cart'
  | 'shopping-bag'
  | 'star'
  | 'store'
  | 'tag'
  | 'trash'
  | 'trending-up'
  | 'users'
  | 'wallet'

const iconPaths: Record<IconName, readonly string[]> = {
  activity: ['M22 12h-4l-3 9L9 3l-3 9H2'],
  bell: [
    'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9',
    'M10 21h4',
  ],
  box: [
    'm21 8-9 5-9-5',
    'M3.3 7 12 2l8.7 5v10L12 22l-8.7-5z',
    'M12 13v9',
  ],
  calendar: [
    'M8 2v4',
    'M16 2v4',
    'M3 10h18',
    'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z',
  ],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  dashboard: [
    'M3 3h8v8H3z',
    'M13 3h8v5h-8z',
    'M13 10h8v11h-8z',
    'M3 13h8v8H3z',
  ],
  edit: [
    'M12 20h9',
    'M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z',
  ],
  file: [
    'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
    'M14 2v6h6',
    'M8 13h8',
    'M8 17h8',
  ],
  grid: [
    'M3 3h7v7H3z',
    'M14 3h7v7h-7z',
    'M14 14h7v7h-7z',
    'M3 14h7v7H3z',
  ],
  image: [
    'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',
    'm3 16 6-6 4 4 3-3 5 5',
    'M8.5 8.5h.01',
  ],
  'life-buoy': [
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
    'm4.9 4.9 4.2 4.2',
    'm14.9 14.9 4.2 4.2',
    'm19.1 4.9-4.2 4.2',
    'm9.1 14.9-4.2 4.2',
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  ],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  'more-horizontal': ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  package: [
    'M21 8V16L12 21 3 16V8l9-5z',
    'm3.3 7 8.7 5 8.7-5',
    'M12 12v9',
  ],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3'],
  settings: [
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    'M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.5 2.6-.2-.1a1.7 1.7 0 0 0-1.8.2l-.2.1h-3l-.1-.2a1.7 1.7 0 0 0-1.5-1l-.2-.1-1.5-2.6.1-.2a1.7 1.7 0 0 0-.3-1.8l-.1-.2v-3l.2-.1a1.7 1.7 0 0 0 1-1.5l.1-.2 2.6-1.5.2.1a1.7 1.7 0 0 0 1.8-.3l.2-.1h3l.1.2a1.7 1.7 0 0 0 1.5 1l.2.1 1.5 2.6-.1.2a1.7 1.7 0 0 0 .3 1.8l.1.2v3l-.2.1a1.7 1.7 0 0 0-1 1.5z',
  ],
  'shopping-cart': [
    'M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6',
    'M10 21h.01',
    'M18 21h.01',
  ],
  'shopping-bag': [
    'M5 8h14l1 13H4L5 8z',
    'M9 8V6a3 3 0 0 1 6 0v2',
  ],
  star: [
    'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z',
  ],
  store: [
    'M3 10h18l-1.5-6h-15z',
    'M5 10v11h14V10',
    'M9 21v-7h6v7',
  ],
  tag: ['m20.6 13.4-7.2 7.2L3 10.2V3h7.2z', 'M7.5 7.5h.01'],
  trash: [
    'M3 6h18',
    'M8 6V4h8v2',
    'M19 6l-1 14H6L5 6',
    'M10 11v5',
    'M14 11v5',
  ],
  'trending-up': ['m3 17 6-6 4 4 8-8', 'M15 7h6v6'],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2',
    'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    'M20 21v-2a4 4 0 0 0-3-3.9',
    'M16 3.1a4 4 0 0 1 0 7.8',
  ],
  wallet: [
    'M3 6.5A2.5 2.5 0 0 1 5.5 4H21v16H5.5A2.5 2.5 0 0 1 3 17.5z',
    'M3 7h18',
    'M16 14h.01',
    'M3 10h18',
  ],
}

interface IconProps {
  name: IconName
  className?: string
}

function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name].map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  )
}

export default Icon
