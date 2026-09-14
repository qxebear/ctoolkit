import { useState } from 'react'
import { Icon } from './icon'

export function CopyButton({ getText, label = 'Copy' }: { getText: () => string; label?: string }): React.JSX.Element {
  const [copied, setCopied] = useState(false)

  async function handleClick(): Promise<void> {
    const text = getText()
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full px-4 h-9 text-sm font-medium
        bg-surface-container-high text-on-surface hover:bg-surface-container-highest
        active:scale-95 transition-all duration-150 cursor-pointer"
    >
      <Icon name={copied ? 'check' : 'content_copy'} size={18} />
      {copied ? 'Copied!' : label}
    </button>
  )
}
