import { renderToString } from 'react-dom/server'
import App from './App'
import { getPageTitle, getRoute } from './app/routing.ts'
import { SITE_URL, SOCIAL_IMAGE_PATH } from './data/site.ts'
export { getPageSchema } from './app/structured-data.ts'
import { guides } from './data/guides.ts'
import { staticRoutes } from './app/static-routes.ts'

export { staticRoutes }

export function render(path: string): string {
  return renderToString(<App initialPath={path} />)
}

export function getPageMetadata(path: string): { canonical: string; description: string; image: string; imageAlt: string; title: string } {
  const route = getRoute(path)
  const canonicalPath = route?.path ?? path
  const guide = guides.find(item => `/guide/${item.slug}` === canonicalPath)
  const image = route?.product?.image ?? guide?.heroImage?.hero ?? guide?.image ?? SOCIAL_IMAGE_PATH
  const imageAlt = route?.product?.name ?? guide?.heroImage?.alt ?? guide?.title ?? 'Hộp quà trái cây cao cấp Ely Fruit tại Thủ Dầu Một, Hồ Chí Minh'

  return {
    canonical: `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`,
    description: route?.description ?? 'Trang bạn tìm không tồn tại tại Ely Fruit.',
    image: new URL(image, SITE_URL).href,
    imageAlt,
    title: getPageTitle(path),
  }
}

