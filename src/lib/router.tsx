import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

export function normalizePath(p: string): string {
  if (!p) return '/'
  const withoutQueryOrHash = p.split(/[?#]/)[0] || '/'
  if (withoutQueryOrHash.length > 1 && withoutQueryOrHash.endsWith('/')) {
    return withoutQueryOrHash.slice(0, -1)
  }
  return withoutQueryOrHash
}

function extractSearch(to: string): string {
  const withoutHash = to.split('#')[0] || ''
  const qIndex = withoutHash.indexOf('?')
  return qIndex === -1 ? '' : withoutHash.slice(qIndex)
}

interface RouterContextValue {
  path: string
  search: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  search: '',
  navigate: () => {},
})

interface RouterProviderProps {
  initialPath: string
  children: ReactNode
}

export function RouterProvider({ initialPath, children }: RouterProviderProps) {
  const [path, setPath] = useState(() => normalizePath(initialPath))
  const [search, setSearch] = useState(() =>
    typeof window !== 'undefined' ? window.location.search : ''
  )

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname))
      setSearch(window.location.search)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return

      const [rawPathAndQuery, hash] = to.split('#')
      const targetPath = normalizePath(rawPathAndQuery || path)
      const targetSearch = extractSearch(to)

      if (targetPath !== path || targetSearch !== search) {
        window.history.pushState(null, '', to)
        setPath(targetPath)
        setSearch(targetSearch)
        if (hash) {
          window.requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
          })
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' })
        }
        return
      }

      if (hash) {
        if (window.location.hash !== `#${hash}`) {
          window.history.pushState(null, '', to)
        }
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState(null, '', `${targetPath}${targetSearch}`)
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [path, search]
  )

  const value = useMemo(() => ({ path, search, navigate }), [path, search, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
}

export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return
    }
    e.preventDefault()
    navigate(to)
  }

  return <a href={to} target={target} onClick={handleClick} {...rest} />
}
