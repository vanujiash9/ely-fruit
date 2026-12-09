import { ArrowRight } from 'lucide-react'
import { isTetProduct, type Product } from '../data/catalog'
import { PHONE_LINK } from '../data/site'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const isTet = isTetProduct(product)
  return (
    <article className="product-card">
      <a className={'product-image' + (isTet ? ' is-tet' : '')} href={`/san-pham/${product.slug}`}>
        <img className="front-image" src={isTet ? product.image.replace('/products/tet/', '/products/tet-cut/') : product.image} alt={product.name} loading="lazy" />
        {!isTet && <img className="back-image" src={product.imageBack} alt={`${product.name} mặt sau`} />}
        {(isTet || product.tag) && <span className="tag">{isTet ? 'Quà Tết 2027' : product.tag}</span>}
        {!isTet && <span className="photo-count">● ○ <small>2 ảnh</small></span>}
      </a>
      <div className="product-info">
        <span className="product-code">{product.code}</span>
        <a className="product-title" href={`/san-pham/${product.slug}`}>{product.name}</a>
        <strong className="price">{product.price}</strong>
        <p>{product.ingredients}</p>
        <div className="product-actions">
          <a className="btn btn-secondary" href={`/san-pham/${product.slug}`}>Xem chi tiết</a>
          <a href={PHONE_LINK}>Liên hệ đặt hàng <ArrowRight size={14} /></a>
        </div>
      </div>
    </article>
  )
}
