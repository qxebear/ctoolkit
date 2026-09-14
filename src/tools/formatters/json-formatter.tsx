import { useMemo, useState } from 'react'
import { TextArea } from '@/components/fields'
import { Button } from '@/components/button'
import { CopyButton } from '@/components/copy-button'
import { Icon } from '@/components/icon'

const SAMPLE = '{"name":"Bear","stack":["Next.js","Bun","Elysia"],"active":true,"meta":{"level":9001}}'

export function JsonFormatter(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE)
  const [indent, setIndent] = useState(2)
  const [sortKeys, setSortKeys] = useState(false)

  const result = useMemo(() => {
    if (!input.trim()) return { output: '', error: null as string | null }
    try {
      const parsed = JSON.parse(input) as unknown
      const replacer = sortKeys
        ? (_key: string, value: unknown) => {
            if (value && typeof value === 'object' && !Array.isArray(value)) {
              return Object.fromEntries(Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b)))
            }
            return value
          }
        : undefined
      return { output: JSON.stringify(parsed, replacer, indent), error: null }
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Invalid JSON' }
    }
  }, [input, indent, sortKeys])

  function handleMinify(): void {
    try {
      setInput(JSON.stringify(JSON.parse(input)))
    } catch {
      /* leave input as-is if invalid */
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-on-surface-variant">Input</span>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-on-surface-variant">
              Indent
              <select
                value={indent}
                onChange={(e) => setIndent(Number(e.target.value))}
                className="rounded-full bg-surface-container-low border border-outline-variant h-7 px-2 text-xs"
              >
                <option value={2}>2</option>
                <option value={4}>4</option>
                <option value={0}>Tab</option>
              </select>
            </label>
            <button
              onClick={() => setSortKeys((s) => !s)}
              className={`text-xs rounded-full px-3 h-7 border transition-colors ${sortKeys ? 'bg-secondary-container text-on-secondary-container border-transparent' : 'border-outline-variant text-on-surface-variant'}`}
            >
              Sort keys
            </button>
          </div>
        </div>
        <TextArea rows={16} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste JSON here…" />
        <div className="flex gap-2">
          <Button variant="tonal" onClick={handleMinify}>Minify input</Button>
          <Button variant="text" onClick={() => setInput('')}>Clear</Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-on-surface-variant">
            {result.error ? 'Error' : 'Formatted output'}
          </span>
          {!result.error && result.output ? <CopyButton getText={() => result.output} /> : null}
        </div>
        {result.error ? (
          <div className="flex items-start gap-2 rounded-md border border-error/40 bg-error-container/40 p-4 text-sm text-on-error-container">
            <Icon name="error" size={20} className="shrink-0 mt-0.5" />
            <span>{result.error}</span>
          </div>
        ) : (
          <TextArea readOnly rows={16} value={result.output} placeholder="Formatted JSON will appear here…" />
        )}
      </div>
    </div>
  )
}
