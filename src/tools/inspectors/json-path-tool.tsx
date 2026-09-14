import { useMemo, useState } from 'react'
import { JSONPath } from 'jsonpath-plus'
import { TextArea, TextField } from '@/components/fields'
import { CopyButton } from '@/components/copy-button'
import { Icon } from '@/components/icon'

const SAMPLE = `{
  "store": {
    "book": [
      { "category": "fiction", "title": "The Hobbit", "price": 12.99 },
      { "category": "reference", "title": "SICP", "price": 39.5 }
    ],
    "bicycle": { "color": "red", "price": 199 }
  }
}`

export function JsonPathTool(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE)
  const [path, setPath] = useState('$.store.book[?(@.price < 20)].title')

  const { result, error, parsedJson } = useMemo(() => {
    try {
      const parsedJson = JSON.parse(input) as unknown
      try {
        const result = JSONPath({ path, json: parsedJson as object })
        return { result, error: null as string | null, parsedJson }
      } catch (err) {
        return { result: null, error: err instanceof Error ? `Invalid path: ${err.message}` : 'Invalid path', parsedJson }
      }
    } catch (err) {
      return { result: null, error: err instanceof Error ? `Invalid JSON: ${err.message}` : 'Invalid JSON', parsedJson: null }
    }
  }, [input, path])

  const output = result !== null ? JSON.stringify(result, null, 2) : ''

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-on-surface-variant">JSON</span>
          <TextArea rows={14} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Path expression</span>
          <TextField className="font-mono" value={path} onChange={(e) => setPath(e.target.value)} />

          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-medium text-on-surface-variant">{error ? 'Error' : `Result (${Array.isArray(result) ? result.length : 0} matches)`}</span>
            {!error && output ? <CopyButton getText={() => output} /> : null}
          </div>
          {error ? (
            <div className="flex items-start gap-2 rounded-md border border-error/40 bg-error-container/40 p-4 text-sm text-on-error-container">
              <Icon name="error" size={20} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          ) : (
            <TextArea readOnly rows={10} value={output} />
          )}
        </div>
      </div>
      {parsedJson && !error ? (
        <p className="text-xs text-on-surface-variant">
          Supports standard JSONPath syntax: <code>$.a.b</code>, <code>$..key</code>, <code>$[0]</code>, filters like <code>$[?(@.price&lt;20)]</code>, and wildcards.
        </p>
      ) : null}
    </div>
  )
}
