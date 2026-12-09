import { products, type Product } from '../data/catalog.ts'
import { guides } from '../data/guides.ts'

export interface RouteDefinition {
  path: string
  title: string
  description: string
  image?: string
  type?: 'website' | 'article' | 'product'
  product?: Product
}

export const ROUTES: RouteDefinition[] = [
  { path: '/', title: 'Ely Fruit – Shop trái cây & quà tặng Thủ Dầu Một', description: 'Ghé Ely Fruit tại Thủ Dầu Một (Bình Dương cũ) để chọn trái cây nhập khẩu, giỏ quà, mâm lễ và tráp cưới. Tư vấn qua Zalo hoặc gọi 0981.370.970.' },
  { path: '/gio-trai-cay', title: 'Giỏ trái cây Thủ Dầu Một, Bình Dương | Ely Fruit', description: 'Xem mẫu giỏ trái cây tại Thủ Dầu Một (Bình Dương cũ), giá từ 399K, có mã hàng và thành phần. Chọn theo dịp tặng, liên hệ để đặt giao tận nơi.' },
  { path: '/trai-cay', title: 'Trái cây nhập khẩu Thủ Dầu Một | Ely Fruit', description: 'Mua trái cây nhập khẩu tại Ely Fruit, Thủ Dầu Một: xem nguồn gốc, giá và các loại trái cây theo mùa. Liên hệ để xác nhận hàng và đặt mua.' },
  { path: '/catalogue', title: 'Catalogue giỏ quà, mâm lễ | Ely Fruit', description: 'Catalogue giỏ quà, quà doanh nghiệp, mâm lễ, tráp cưới hỏi và trái cây nhập khẩu.' },
  { path: '/about', title: 'Về Ely Fruit | Trái cây và quà tặng Thủ Dầu Một', description: 'Tìm hiểu Ely Fruit, cửa hàng trái cây và quà tặng cao cấp tại Thủ Dầu Một.' },
  { path: '/contact', title: 'Liên hệ Ely Fruit | Địa chỉ, điện thoại, Google Maps', description: 'Ghé cửa hàng, gọi điện hoặc nhắn tin để được tư vấn giỏ quà phù hợp.' },
  { path: '/guide', title: 'Tin tức & Cẩm nang chọn quà | Ely Fruit', description: 'Gợi ý thực tế giúp bạn chọn trái cây và giỏ quà đúng ngân sách, đúng dịp tặng.' },
]

const LOCAL_GIFT_METADATA: Record<string, string> = {
  '/gio-trai-cay/sinh-nhat': 'Chọn giỏ trái cây sinh nhật tại Thủ Dầu Một theo ngân sách, sở thích người nhận và mẫu thực tế. Liên hệ Ely Fruit để tư vấn thiệp và giao hàng.',
  '/gio-trai-cay/khai-truong': 'Tham khảo giỏ trái cây chúc mừng khai trương tại Thủ Dầu Một. Gửi ngân sách và lời chúc để Ely Fruit tư vấn mẫu phù hợp.',
  '/gio-trai-cay/tham-hoi': 'Chọn giỏ trái cây thăm bệnh, thăm hỏi tại Thủ Dầu Một theo sở thích và nhu cầu người nhận. Xem giá, thành phần và liên hệ đặt quà.',
  '/gio-trai-cay/399k': 'Xem mẫu giỏ trái cây 399.000đ tại Thủ Dầu Một, có giá và thành phần rõ ràng. Liên hệ Ely Fruit để xác nhận mẫu và giao hàng.',
  '/gio-trai-cay/499k': 'Chọn giỏ trái cây 499.000đ tại Thủ Dầu Một cho sinh nhật, thăm hỏi và biếu tặng. Xem mẫu, thành phần và đặt qua Zalo.',
  '/gio-trai-cay/599k': 'Khám phá giỏ trái cây 599.000đ tại Thủ Dầu Một cho gia đình, bạn bè và đối tác. Xem mẫu thực tế và liên hệ đặt quà.',
}

const CATEGORY_ROUTES: RouteDefinition[] = [
  ['/gio-trai-cay/sinh-nhat', 'Giỏ trái cây sinh nhật'],
  ['/gio-trai-cay/khai-truong', 'Giỏ trái cây khai trương'],
  ['/gio-trai-cay/tham-hoi', 'Giỏ trái cây thăm bệnh, thăm hỏi'],
  ['/gio-trai-cay/399k', 'Giỏ trái cây 399K'],
  ['/gio-trai-cay/499k', 'Giỏ trái cây 499K'],
  ['/gio-trai-cay/599k', 'Giỏ trái cây 599K'],
  ['/trai-cay-nhap-khau', 'Trái cây nhập khẩu'],
  ['/gio-qua-doanh-nghiep', 'Giỏ quà doanh nghiệp'],
  ['/gio-qua-tet', 'Giỏ quà Tết'],
  ['/mam-le-trap-cuoi', 'Mâm lễ và tráp cưới hỏi'],
  ['/gioi-thieu', 'Giới thiệu Ely Fruit'],
  ['/faq', 'Câu hỏi thường gặp'],
  ['/chinh-sach-giao-hang', 'Chính sách giao hàng'],
  ['/chinh-sach-doi-tra', 'Chính sách đổi trả'],
].map(([path, name]) => ({ path, title: LOCAL_GIFT_METADATA[path] ? `${name} Thủ Dầu Một | Ely Fruit` : `${name} | Ely Fruit`, description: LOCAL_GIFT_METADATA[path] ?? `${name} tại Ely Fruit, Thủ Dầu Một. Liên hệ để được tư vấn trực tiếp.` }))

export function getRoute(path: string): RouteDefinition | undefined {
  if (path === '/gifts') return ROUTES.find(route => route.path === '/gio-trai-cay')
  if (path === '/trai-cay-nhap-khau') return ROUTES.find(route => route.path === '/trai-cay')

  const route = [...ROUTES, ...CATEGORY_ROUTES].find(route => route.path === path)
  if (route) return route

  const productPrefix = path.startsWith('/san-pham/') ? '/san-pham/' : '/product/'
  if (path.startsWith(productPrefix)) {
    const product = products.find(product => product.slug === path.slice(productPrefix.length))
    return product ? { path: `/san-pham/${product.slug}`, title: `${product.name} | Ely Fruit`, description: product.ingredients, image: product.image, type: 'product', product } : undefined
  }

  if (path.startsWith('/guide/')) {
    const guide = guides.find(guide => guide.slug === path.slice('/guide/'.length))
    return guide ? { path, title: `${guide.title} | Ely Fruit`, description: guide.intro, image: guide.image, type: 'article' } : undefined
  }
  return undefined
}

export function getPageTitle(path: string): string {
  return getRoute(path)?.title ?? 'Không tìm thấy trang | Ely Fruit'
}
