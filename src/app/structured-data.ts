import { getRoute } from './routing.ts'
import { guides } from '../data/guides.ts'
import { ADDRESS, EMAIL, FACEBOOK_URL, MAP_URL, OPENING_HOURS, PRICE_RANGE, SITE_URL, SOCIAL_IMAGE_PATH, TIKTOK_URL } from '../data/site.ts'

export const faqs = [
  ['Ely Fruit có giao giỏ quà tận nơi không?', 'Có. Ely Fruit hỗ trợ giao hàng tại Thủ Dầu Một và các khu vực lân cận. Thời gian, phí giao hàng sẽ được tư vấn theo địa chỉ nhận.'],
  ['Đặt giỏ quà nhanh cần gửi thông tin gì?', 'Bạn có thể gọi trực tiếp để chốt nhanh, hoặc nhắn Zalo kèm ảnh mẫu, ngân sách, địa chỉ giao và thời gian mong muốn để Ely Fruit tư vấn.'],
  ['Có thể đặt giỏ quà theo ngân sách không?', 'Hoàn toàn có thể. Bạn chỉ cần cho biết ngân sách, đối tượng và dịp tặng, đội ngũ sẽ đề xuất mẫu phù hợp nhất.'],
  ['Giỏ quà có thể thay đổi loại trái cây không?', 'Có. Thành phần có thể điều chỉnh theo sở thích, tình trạng trái cây theo mùa và mức ngân sách của bạn.'],
  ['Ely Fruit có nhận làm quà doanh nghiệp số lượng lớn không?', 'Có. Chúng tôi nhận đơn số lượng lớn, hỗ trợ thiết kế theo nhận diện và giao đến nhiều địa chỉ.'],
  ['Có thể thêm thiệp hoặc logo doanh nghiệp không?', 'Có. Ely Fruit hỗ trợ thiệp chúc mừng, tag tên và logo doanh nghiệp tùy theo số lượng đặt.'],
  ['Ely Fruit có làm mâm lễ và tráp cưới hỏi không?', 'Có. Chúng tôi tư vấn mâm lễ, tráp cưới hỏi theo yêu cầu, phong cách và thời gian tổ chức.'],
  ['Có thể xem sản phẩm trực tiếp tại cửa hàng không?', `Có. Mời bạn ghé cửa hàng tại ${ADDRESS}, mở cửa từ 07:30–21:00 mỗi ngày.`],
]

export function getPageSchema(path: string): string {
    const route = getRoute(path)
    const canonicalPath = route?.path ?? path
    const canonical = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`
    const guide = guides.find(item => `/guide/${item.slug}` === canonicalPath)
    const routeImage = new URL(route?.product?.image ?? guide?.heroImage?.hero ?? guide?.image ?? SOCIAL_IMAGE_PATH, SITE_URL).href
    const graph: Record<string, unknown>[] = [{
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#business`,
      name: 'Ely Fruit',
      url: SITE_URL,
      telephone: '+84981370970',
      email: EMAIL,
      priceRange: PRICE_RANGE,
      image: `${SITE_URL}${SOCIAL_IMAGE_PATH}`,
      logo: `${SITE_URL}/ely-fruit-logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS.split(',')[0],
        addressLocality: 'Thủ Dầu Một',
        addressRegion: 'Hồ Chí Minh',
        addressCountry: 'VN',
      },
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      }],
      sameAs: [FACEBOOK_URL, TIKTOK_URL, MAP_URL],
    }, {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Ely Fruit',
      inLanguage: 'vi-VN',
      publisher: { '@id': `${SITE_URL}/#business` },
    }]
    if (route) {
      graph.push({
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: route.title,
        description: route.description,
        inLanguage: 'vi-VN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#business` },
        ...(route.product ? { mainEntity: { '@id': `${canonical}#product` } } : {}),
      })
    }
    if (path === '/') {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: faqs.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      })
    }
    const product = route?.product
    if (product) {
      graph.push({
        '@type': 'Product',
        '@id': `${canonical}#product`,
        name: product.name,
        image: [new URL(product.image, SITE_URL).href, new URL(product.imageBack, SITE_URL).href],
        description: product.ingredients,
        sku: product.code,
        brand: { '@type': 'Brand', name: 'Ely Fruit' },
        ...(product.priceValue > 0 ? { offers: {
          '@type': 'Offer',
          url: canonical,
          priceCurrency: 'VND',
          price: product.priceValue,
        } } : {}),
      })
    }
    if (route && !guide && canonicalPath !== '/') {
      const crumbs = [{ name: 'Trang chủ', item: `${SITE_URL}/` }]
      if (route.product || canonicalPath.startsWith('/gio-trai-cay/')) {
        crumbs.push({ name: 'Giỏ trái cây', item: `${SITE_URL}/gio-trai-cay` })
      }
      crumbs.push({ name: route.product?.name ?? route.title.split(' | ')[0]!, item: canonical })
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
      })
    }
    if (guide) {
      graph.push({
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: guide.title,
        description: guide.intro,
        image: routeImage,
        dateModified: guide.updatedAt,
        inLanguage: 'vi-VN',
        mainEntityOfPage: canonical,
        author: { '@id': `${SITE_URL}/#business` },
        publisher: { '@id': `${SITE_URL}/#business` },
        ...(guide.source ? { citation: guide.source.url } : {}),
      }, {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Cẩm nang', item: `${SITE_URL}/guide` },
          { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
        ],
      })
    }

    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}
