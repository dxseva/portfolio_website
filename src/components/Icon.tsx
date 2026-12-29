const paths = {
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  linkedin: 'M6 10v8M6 6v.01M11 18v-8M11 13.5c0-2 1.4-3.5 3.4-3.5S18 11.300 18 13.500V18',
  github: 'M9 19c-4 1.300-4-2-6-2.500M15 21v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21',
  cup: 'M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 5 4 5M16 6h4c0 3-1.500 5-4 5M12 14v4M8 20h8',
  down: 'M6 9l6 6 6-6',
  out: 'M7 17 17 7M8 7h9v9',
  save: 'M12 4v11M7 11l5 5 5-5M5 20h14',
}

export default function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 fill-none stroke-current stroke-[1.8] ${className}`} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
