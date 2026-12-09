import { getRoute, getPageTitle } from './routing'
const ID = 'G-PDQ9NTBRVV'
const KEY = 'ely-internal-traffic'
type Params = Record<string, unknown>
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
let initialized = false
let excluded = true
let previousPath = ''
let previousLocation = ''
let currentLocation = ''
const production = () => ['ely-fruit.vn', 'www.ely-fruit.vn'].includes(window.location.hostname) && window.location.protocol === 'https:'
export function initAnalytics() {
  if (typeof window === 'undefined' || initialized) return
  initialized = true
  const url = new URL(window.location.href)
  const mode = url.searchParams.get('internal')
  try {
    if (mode === '1' || mode === '0') localStorage.setItem(KEY, mode)
    excluded = localStorage.getItem(KEY) === '1'
  } catch { excluded = true }
  if (mode !== null) {
    url.searchParams.delete('internal')
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
  }
  if (!production() || excluded) return
  const w = window as AnalyticsWindow
  w.dataLayer = w.dataLayer || []
  w.gtag = function () { w.dataLayer!.push(arguments) }
  w.gtag('js', new Date())
  w.gtag('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: 'https://ely-fruit.vn/', page_referrer: '' })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
  document.head.appendChild(script)
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return
    const link = event.target.closest<HTMLAnchorElement>('a[href]')
    if (!link) return
    const target = new URL(link.href, window.location.origin)
    const host = target.hostname.toLowerCase()
    if (target.protocol === 'tel:') trackEvent('click_phone')
    else if (host === 'zalo.me' || host === 'www.zalo.me') trackEvent('click_zalo')
    else if (host === 'facebook.com' || host.endsWith('.facebook.com') || host === 'fb.com') trackEvent('click_facebook')
  }, true)
}
export function trackEvent(name: 'click_phone' | 'click_zalo' | 'click_facebook' | 'contact_form_submit' | 'page_view' | 'view_item' | 'view_item_list', params: Params = {}) {
  if (typeof window === 'undefined' || excluded || !production() || !initialized) return
  ;(window as AnalyticsWindow).gtag?.('event', name, { ...params, page_location: currentLocation || 'https://ely-fruit.vn/', page_referrer: previousLocation })
}
export function trackPage(path: string) {
  if (typeof window === 'undefined') return
  initAnalytics()
  const route = getRoute(path)
  const safePath = route?.path ?? '/404'
  if (safePath === previousPath) return
  previousPath = safePath
  previousLocation = currentLocation
  if (!previousLocation && document.referrer) {
    try { const ref = new URL(document.referrer); if (ref.protocol === 'https:' || ref.protocol === 'http:') previousLocation = ref.origin + '/' } catch { /* ignore */ }
  }
  currentLocation = 'https://ely-fruit.vn' + safePath
  trackEvent('page_view', { page_title: getPageTitle(safePath) })
  if (route?.product) {
    const p = route.product
    trackEvent('view_item', { currency: 'VND', value: p.priceValue, items: [{ item_id: p.code, item_name: p.name, item_category: p.type, price: p.priceValue }] })
  } else if (route && (/^\/gio-trai-cay(?:\/|$)/.test(safePath) || ['/trai-cay', '/catalogue', '/gio-qua-doanh-nghiep', '/gio-qua-tet', '/mam-le-trap-cuoi'].includes(safePath))) {
    trackEvent('view_item_list', { item_list_id: safePath, item_list_name: route.title })
  }
}
