import { useMemo, useState } from 'react'
import Papa from 'papaparse'
import { TextArea } from '@/components/fields'
import { Button } from '@/components/button'
import { CopyButton } from '@/components/copy-button'
import { Icon } from '@/components/icon'

const SAMPLE = `[
  { "name": "JSON Formatter", "category": "Formatters", "loved": true },
  { "name": "Regex Tester", "category": "Inspectors", "loved": true },
  { "name": "Password Generator", "category": "Generators", "loved": false }
]`

function flattenRows(json: unknown): Record<string, unknown>[] {
  const arr = Array.isArray(json) ? json : [json]
  return arr.map((row) => {
    if (row && typeof row === 'object' && !Array.isArray(row)) return row as Record<string, unknown>
    return { value: row }
  })
}

function cellToString(v: unknown): string {
  if (v === null || v === undefined) return ''
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

export function JsonToTable(): React.JSX.Element {
  const [input, setInput] = useState(SAMPLE)

  const { rows, columns, error } = useMemo(() => {
    if (!input.trim()) return { rows: [] as Record<string, unknown>[], columns: [] as string[], error: null as string | null }
    try {
      const parsed = JSON.parse(input) as unknown
      const rows = flattenRows(parsed)
      const columnSet = new Set<string>()
      rows.forEach((r) => Object.keys(r).forEach((k) => columnSet.add(k)))
      return { rows, columns: Array.from(columnSet), error: null }
    } catch (err) {
      return { rows: [], columns: [], error: err instanceof Error ? err.message : 'Invalid JSON' }
    }
  }, [input])

  const csv = useMemo(() => {
    if (!rows.length) return ''
    return Papa.unparse(rows.map((r) => Object.fromEntries(columns.map((c) => [c, cellToString(r[c])]))))
  }, [rows, columns])

  function downloadCsv(): void {
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'data.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-on-surface-variant">JSON (array of objects)</span>
          <TextArea rows={12} value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-on-surface-variant">CSV</span>
            {csv ? (
              <div className="flex gap-2">
                <CopyButton getText={() => csv} />
                <Button variant="tonal" icon="download" onClick={downloadCsv}>Download</Button>
              </div>
            ) : null}
          </div>
          <TextArea readOnly rows={12} value={csv} />
        </div>
      </div>

      {error ? (
        <div className="flex items-start gap-2 rounded-md border border-error/40 bg-error-container/40 p-4 text-sm text-on-error-container">
          <Icon name="error" size={20} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      ) : rows.length ? (
        <div className="overflow-auto rounded-md border border-outline-variant">
          <table className="w-full text-sm">
            <thead className="bg-surface-container-high">
              <tr>
                {columns.map((c) => (
                  <th key={c} className="px-3 py-2 text-left font-medium text-on-surface whitespace-nowrap">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-outline-variant odd:bg-surface-container-lowest">
                  {columns.map((c) => (
                    <td key={c} className="px-3 py-2 text-on-surface-variant whitespace-nowrap">{cellToString(r[c])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}
