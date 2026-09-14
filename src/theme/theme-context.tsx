import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { applyScheme, buildScheme, PRESET_ACCENTS } from './dynamic-color'

export const ColorMode = { Light: 'light', Dark: 'dark', System: 'system' } as const
export type ColorMode = (typeof ColorMode)[keyof typeof ColorMode]

export const Density = { Comfortable: 'comfortable', Standard: 'standard', Compact: 'compact' } as const
export type Density = (typeof Density)[keyof typeof Density]

export const FontChoice = { Default: 'default', Serif: 'serif', Mono: 'mono' } as const
export type FontChoice = (typeof FontChoice)[keyof typeof FontChoice]

type ThemeState = {
  accent: string
  mode: ColorMode
  density: Density
  font: FontChoice
  resolvedDark: boolean
}

type ThemeContextValue = ThemeState & {
  setAccent: (hex: string) => void
  setMode: (mode: ColorMode) => void
  setDensity: (density: Density) => void
  setFont: (font: FontChoice) => void
  reset: () => void
}

const STORAGE_KEY = 'ctoolkit.theme.v1'

const DEFAULT_STATE: ThemeState = {
  accent: PRESET_ACCENTS[0].hex,
  mode: ColorMode.System,
  density: Density.Standard,
  font: FontChoice.Default,
  resolvedDark: true,
}

function loadState(): Omit<ThemeState, 'resolvedDark'> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<ThemeState>
    return {
      accent: parsed.accent ?? DEFAULT_STATE.accent,
      mode: parsed.mode ?? DEFAULT_STATE.mode,
      density: parsed.density ?? DEFAULT_STATE.density,
      font: parsed.font ?? DEFAULT_STATE.font,
    }
  } catch {
    return DEFAULT_STATE
  }
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const systemPrefersDark = useCallback(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true,
    [],
  )

  const [state, setState] = useState<ThemeState>(() => {
    const loaded = loadState()
    const resolvedDark = loaded.mode === ColorMode.System ? systemPrefersDark() : loaded.mode === ColorMode.Dark
    return { ...loaded, resolvedDark }
  })

  useEffect(() => {
    const resolvedDark = state.mode === ColorMode.System ? systemPrefersDark() : state.mode === ColorMode.Dark
    setState((s) => (s.resolvedDark === resolvedDark ? s : { ...s, resolvedDark }))
  }, [state.mode, systemPrefersDark])

  useEffect(() => {
    if (state.mode !== ColorMode.System) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (): void => setState((s) => ({ ...s, resolvedDark: mq.matches }))
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [state.mode])

  useLayoutEffect(() => {
    const scheme = buildScheme(state.accent, state.resolvedDark)
    applyScheme(scheme)
    document.documentElement.dataset.mode = state.resolvedDark ? 'dark' : 'light'
    document.documentElement.dataset.density = state.density
    document.documentElement.dataset.font = state.font
    document.documentElement.style.colorScheme = state.resolvedDark ? 'dark' : 'light'
  }, [state.accent, state.resolvedDark, state.density, state.font])

  useEffect(() => {
    const { accent, mode, density, font } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ accent, mode, density, font }))
  }, [state])

  const value = useMemo<ThemeContextValue>(
    () => ({
      ...state,
      setAccent: (hex) => setState((s) => ({ ...s, accent: hex })),
      setMode: (mode) => setState((s) => ({ ...s, mode })),
      setDensity: (density) => setState((s) => ({ ...s, density })),
      setFont: (font) => setState((s) => ({ ...s, font })),
      reset: () => setState({ ...DEFAULT_STATE, resolvedDark: systemPrefersDark() }),
    }),
    [state, systemPrefersDark],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
