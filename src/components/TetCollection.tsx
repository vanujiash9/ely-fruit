import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { tetProducts } from '../data/tet'
import { PHONE_LINK, ZALO_URL } from '../data/site'
import './tet.css'

/**
 * Ely Fruit — Xuân Đinh Mùi 2027
 * Art direction: "Lụa đỏ & giấy kim" — oxblood lacquer, gold leaf, warm paper.
 * Photos are treated as framed photographic plates: the photo's own backdrop is
 * blurred behind it, so every product sits on the same ambient field.
 */

type Gift = (typeof tetProducts)[number]
type Kind = 'Vali' | 'Giỏ quà' | 'Hộp quà'

const format = (price: number) => price.toLocaleString('vi-VN') + 'đ'
const findGift = (slug: string) => tetProducts.find((p) => p.slug === slug)!
const link = (p: Gift) => '/san-pham/' + p.slug

const KINDS: { kind: Kind; title: string; note: string; hero: string }[] = [
  { kind: 'Vali', title: 'Vali quà', note: 'Mở ra là một lời chúc — gọn gàng, dễ mang, đủ đầy.', hero: 'vali-phu-quy-do' },
  { kind: 'Giỏ quà', title: 'Giỏ quà', note: 'Tầng tầng lớp lớp, trọn vẹn như mâm cỗ đầu năm.', hero: 'gio-qua-thinh-vuong-do' },
  { kind: 'Hộp quà', title: 'Hộp quà', note: 'Tinh tế, kín đáo — dành cho người nhận khó tính nhất.', hero: 'hop-khai-xuan-do' },
]

const SPOTLIGHT = ['gio-qua-thinh-vuong-do', 'vali-an-khang-vang', 'gio-qua-loc-phat-xanh']
const FEATURED = ['gio-qua-tan-tai-xanh', 'vali-an-khang-vang', 'gio-qua-loc-phat-xanh', 'hop-khai-xuan-do']

const COLORS: { name: string; hex: string }[] = [
  { name: 'Đỏ', hex: '#b3262b' },
  { name: 'Vàng', hex: '#d9a528' },
  { name: 'Xanh', hex: '#1f4e8c' },
]
const colorHex = (name: string) => COLORS.find((c) => c.name === name)?.hex ?? '#999'

const BUDGETS = [
  { value: '', label: 'Mọi mức giá' },
  { value: '500000', label: '500.000đ' },
  { value: '800000', label: '800.000đ' },
  { value: '900000', label: '900.000đ' },
  { value: 'premium', label: 'Từ 1 triệu' },
]

const SORTS = [
  { value: '', label: 'Nổi bật' },
  { value: 'asc', label: 'Giá tăng' },
  { value: 'desc', label: 'Giá giảm' },
]

/** A photo on its own blurred backdrop — one consistent "plate" for every product. */
/** background-removed studio cut-out, same slug as the original photo */
export const cutOut = (src: string) => src.replace('/products/tet/', '/products/tet-cut/')

function Plate({ p, ratio = '1 / 1', priority = false }: { p: Gift; ratio?: string; priority?: boolean }) {
  // ratio="auto": pick the mat shape from the photo itself (portrait / square / landscape)
  const [natural, setNatural] = useState<string | null>(null)
  const shape = ratio === 'auto' ? (natural ?? '1 / 1') : ratio
  const style = { '--plate-img': `url(${cutOut(p.image)})`, '--plate-ratio': shape } as CSSProperties
  return (
    <span className="tet-plate" data-color={p.color} style={style}>
      <img
        src={cutOut(p.image)}
        alt={p.name + ' ' + p.color}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h } = e.currentTarget
          if (ratio === 'auto' && w && h) setNatural(w / h < 0.8 ? '4 / 5' : w / h > 1.15 ? '5 / 4' : '1 / 1')
        }}
      />
    </span>
  )
}

/** Hoa mai — the single ornament of the collection. */
function Mai() {
  return (
    <svg className="tet-mai" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4].map((i) => {
        const a = ((-90 + 72 * i) * Math.PI) / 180
        return <circle key={i} cx={12 + 6.2 * Math.cos(a)} cy={12 + 6.2 * Math.sin(a)} r="4.6" fill="currentColor" />
      })}
      <circle cx="12" cy="12" r="2.4" fill="var(--mai-eye, #fff3c4)" />
    </svg>
  )
}

/** Câu đối: a vertical red banner of wishes. */
function Couplet({ words }: { words: string[] }) {
  return (
    <div className="tet-couplet" aria-hidden="true">
      {words.map((w) => (
        <span key={w}>{w}</span>
      ))}
      <Mai />
    </div>
  )
}

function Swatch({ color }: { color: string }) {
  return <i className="tet-swatch" style={{ background: colorHex(color) }} aria-hidden="true" />
}

function GiftCard({ p, ratio, variant = 'card' }: { p: Gift; ratio?: string; variant?: 'card' | 'lead' }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={'tet-card' + (variant === 'lead' ? ' tet-card-lead' : '')}>
      <a href={link(p)} className="tet-card-plate" aria-label={`Xem ${p.name} ${p.color}`}>
        <Plate p={p} ratio={ratio} />
      </a>
      <div className="tet-card-body">
        <span className="tet-card-meta">
          <Swatch color={p.color} />
          {p.kind} · {p.color}
        </span>
        <h3>
          <a href={link(p)}>
            {p.name} <em>{p.color}</em>
          </a>
        </h3>
        {variant === 'lead' ? (
          <ul className="tet-card-ingredients" aria-label="Bên trong">
            {p.ingredients.map((v, i) => (
              <li key={i}>{v}</li>
            ))}
          </ul>
        ) : (
          <>
            {open ? (
              <ul className="tet-card-ingredients tet-card-ingredients-open" aria-label="Bên trong">
                {p.ingredients.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            ) : (
              <p className="tet-card-note">
                {p.ingredients.slice(0, 3).join(' · ')}
                {p.ingredients.length > 3 && <em> · +{p.ingredients.length - 3} món</em>}
              </p>
            )}
            {p.ingredients.length > 3 && (
              <button type="button" className="tet-card-more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                {open ? 'Thu gọn' : `Xem đủ ${p.ingredients.length} món`}
              </button>
            )}
          </>
        )}
        <div className="tet-card-foot">
          <strong>{format(p.priceValue)}</strong>
          <a className="tet-card-link" href={link(p)}>
            Xem chi tiết <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function TetStage({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState(0)
  const p = findGift(SPOTLIGHT[active])
  const Heading = home ? 'h2' : 'h1'
  return (
    <section className={'tet-stage' + (home ? ' tet-stage--light' : '')}>
      <div className="container tet-stage-layout">
        <div className="tet-stage-copy">
          <span className="tet-kicker"><Mai />Xuân Đinh Mùi · 2027</span>
          <Heading>
            Quà Tết,
            <em>gói trọn lời chúc.</em>
          </Heading>
          <p>
            {tetProducts.length} thiết kế vali, giỏ và hộp quà được Ely Fruit chọn lựa từng món — để món quà đầu năm của bạn đến
            tay người nhận thật đủ đầy.
          </p>
          <div className="tet-stage-actions">
            <a className="tet-btn" href={home ? '/gio-qua-tet#tet-catalog' : '#tet-catalog'}>
              Chọn quà ngay <span aria-hidden="true">→</span>
            </a>
            <span className="tet-stage-from">
              Từ <strong>500.000đ</strong>
            </span>
          </div>
        </div>

        <div className="tet-stage-display">
          <div className="tet-stage-row">
            <Couplet words={['An', 'Khang', 'Thịnh', 'Vượng']} />
            <a className="tet-stage-frame" href={link(p)} key={p.slug}>
              <span className="tet-seal" aria-hidden="true">
                <small>Đinh Mùi</small>
                <strong>2027</strong>
                <em>Xuân</em>
              </span>
              <Plate p={p} ratio="1 / 1" priority />
            </a>
            <Couplet words={['Lộc', 'Phát', 'Tấn', 'Tài']} />
          </div>
          <div className="tet-stage-caption">
            <div>
              <small>{p.kind}</small>
              <strong>
                {p.name} · {p.color}
              </strong>
            </div>
            <span>{format(p.priceValue)}</span>
          </div>
          <div className="tet-stage-thumbs" role="group" aria-label="Chọn mẫu trưng bày">
            {SPOTLIGHT.map((slug, i) => {
              const g = findGift(slug)
              return (
                <button
                  type="button"
                  key={slug}
                  aria-label={g.name + ' ' + g.color}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <img src={cutOut(g.image)} alt="" loading="lazy" />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

const WISHES = Array.from(new Set(tetProducts.map((p) => p.name.replace(/^(Vali|Giỏ quà|Hộp)\s+/i, ''))))

function WishBand() {
  return (
    <div className="tet-wishes" aria-label="Lời chúc đầu năm">
      {WISHES.map((w, i) => (
        <span key={w}>
          {i > 0 && <Mai />}
          {w}
        </span>
      ))}
    </div>
  )
}

function TetKinds() {
  return (
    <div className="tet-kinds">
      {KINDS.map((k, i) => {
        const count = tetProducts.filter((p) => p.kind === k.kind).length
        return (
          <a key={k.kind} className="tet-kind" href={'/gio-qua-tet?kind=' + encodeURIComponent(k.kind) + '#tet-catalog'}>
            <span className="tet-kind-no">0{i + 1}</span>
            <span className="tet-kind-text">
              <strong>{k.title}</strong>
              <small>{count} mẫu</small>
            </span>
            <span className="tet-kind-thumb">
              <img src={cutOut(findGift(k.hero).image)} alt="" loading="lazy" />
            </span>
            <span className="tet-kind-arrow" aria-hidden="true">→</span>
          </a>
        )
      })}
    </div>
  )
}

function TetConsult() {
  return (
    <section className="tet-consult">
      <div>
        <span className="tet-kicker"><Mai />Ely Fruit · Thủ Dầu Một</span>
        <h2>
          Chưa chọn được?
          <em>Để chúng tôi gợi ý.</em>
        </h2>
        <p>Cho Ely Fruit biết ngân sách và người nhận — chúng tôi sẽ chọn mẫu phù hợp và chốt tình trạng thực tế.</p>
      </div>
      <div className="tet-consult-actions">
        <a href={ZALO_URL} className="tet-btn">
          Tư vấn qua Zalo <span aria-hidden="true">→</span>
        </a>
        <a href={PHONE_LINK} className="tet-btn tet-btn-ghost">
          Gọi 0981.370.970
        </a>
      </div>
    </section>
  )
}

/** Seasonal strip for the home page: one slim banner that points to the full collection. */
export function TetHome() {
  return (
    <section className="tet-home tet-strip" aria-label="Quà Tết Đinh Mùi 2027">
      <div className="container tet-strip-inner">
        <div className="tet-strip-copy">
          <span className="tet-eyebrow">
            <Mai />
            Xuân Đinh Mùi · 2027
          </span>
          <h2>
            Quà Tết, <em>gói trọn lời chúc.</em>
          </h2>
          <p>{tetProducts.length} thiết kế vali, giỏ và hộp quà, từ {format(Math.min(...tetProducts.map((g) => g.priceValue)))}.</p>
          <a className="tet-btn tet-btn-gold" href="/gio-qua-tet">
            Xem bộ sưu tập <span aria-hidden="true">→</span>
          </a>
        </div>
        <ul className="tet-strip-gifts">
          {SPOTLIGHT.map((slug) => {
            const g = findGift(slug)
            return (
              <li key={slug}>
                <a href={link(g)} aria-label={`${g.name} ${g.color}`}>
                  <img src={cutOut(g.image)} alt="" loading="lazy" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** One kind of gift: a large lead card, then the rest side by side. */
function KindSection({ index, kind, items }: { index: number; kind: (typeof KINDS)[number]; items: Gift[] }) {
  const [lead, ...rest] = items
  // landscape photos (hộp quà) get landscape mats; portrait-ish photos get square mats
  const wide = kind.kind === 'Hộp quà'
  const flipped = index % 2 === 1
  const wish = lead.name.replace(/^(Vali|Giỏ quà|Hộp)\s+/i, '')
  const cols = wide ? '1.05fr 1fr' : '0.72fr 1fr'
  const leadCols = flipped ? cols.split(' ').reverse().join(' ') : cols
  return (
    <section
      className={'tet-kind-section' + (flipped ? ' is-flipped' : '')}
      style={{ '--lead-cols': leadCols } as CSSProperties}
      aria-labelledby={'kind-' + index}
    >
      <header className="tet-kind-head">
        <span className="tet-kind-no">0{index + 1}</span>
        <div>
          <h3 id={'kind-' + index}>{kind.title}</h3>
          <p>{kind.note}</p>
        </div>
        <span className="tet-kind-stamp" aria-hidden="true">
          {wish}
        </span>
        <span className="tet-count">{items.length} mẫu</span>
      </header>
      <GiftCard p={lead} variant="lead" ratio={wide ? '5 / 4' : '1 / 1'} />
      {rest.length > 0 && (
        <div className="tet-rest" style={{ '--cols': Math.min(rest.length, 3) } as CSSProperties}>
          {rest.map((p) => (
            <GiftCard key={p.slug} p={p} ratio={wide ? '5 / 4' : '1 / 1'} />
          ))}
        </div>
      )}
    </section>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className="tet-chip" aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  )
}

export function TetCollection() {
  const [kind, setKind] = useState('')
  const [color, setColor] = useState('')
  const [budget, setBudget] = useState('')
  const [sort, setSort] = useState('')

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get('kind')
    if (k && KINDS.some((x) => x.kind === k)) setKind(k)
  }, [])

  const isFiltered = Boolean(kind || color || budget || sort)

  const shown = useMemo(() => {
    const list = tetProducts.filter(
      (p) =>
        (!kind || p.kind === kind) &&
        (!color || p.color === color) &&
        (!budget || (budget === 'premium' ? p.priceValue >= 1000000 : p.priceValue === Number(budget))),
    )
    if (!sort) return list
    return [...list].sort((a, b) => (sort === 'asc' ? a.priceValue - b.priceValue : b.priceValue - a.priceValue))
  }, [kind, color, budget, sort])

  const reset = () => {
    setKind('')
    setColor('')
    setBudget('')
    setSort('')
  }

  return (
    <main className="tet-collection">
      <TetStage />
      <WishBand />
      <section id="tet-catalog" className="container tet-body">
        <header className="tet-head">
          <div>
            <span className="tet-eyebrow"><Mai />Bộ sưu tập Xuân 2027</span>
            <h2>
              {tetProducts.length} món quà, <em>{tetProducts.length} lời chúc.</em>
            </h2>
          </div>
          <div className="tet-head-tools" role="group" aria-label="Sắp xếp">
            {SORTS.map((s) => (
              <Chip key={s.value} active={sort === s.value} onClick={() => setSort(s.value)}>
                {s.label}
              </Chip>
            ))}
          </div>
        </header>

        <p className="tet-total" role="status" aria-live="polite">
          Đang xem <strong>{shown.length}</strong> / {tetProducts.length} mẫu
          {isFiltered && shown.length !== tetProducts.length ? ' theo bộ lọc' : ' trong bộ sưu tập'}
        </p>

        <div className="tet-toolbar" role="region" aria-label="Bộ lọc quà Tết">
          <div className="tet-toolbar-row" role="group" aria-label="Loại quà">
            <Chip active={!kind} onClick={() => setKind('')}>Tất cả <em className="tet-chip-n">{tetProducts.length}</em></Chip>
            {KINDS.map((k) => (
              <Chip key={k.kind} active={kind === k.kind} onClick={() => setKind(k.kind)}>
                {k.title} <em className="tet-chip-n">{tetProducts.filter((p) => p.kind === k.kind).length}</em>
              </Chip>
            ))}
          </div>
          <div className="tet-toolbar-row" role="group" aria-label="Màu sắc">
            {COLORS.map((c) => (
              <Chip key={c.name} active={color === c.name} onClick={() => setColor(color === c.name ? '' : c.name)}>
                <Swatch color={c.name} />
                {c.name}
              </Chip>
            ))}
          </div>
          <div className="tet-toolbar-row" role="group" aria-label="Ngân sách">
            {BUDGETS.map((b) => (
              <Chip key={b.value} active={budget === b.value} onClick={() => setBudget(b.value)}>
                {b.label}
              </Chip>
            ))}
          </div>
          {isFiltered && (
            <div className="tet-toolbar-row tet-toolbar-end">
              <button type="button" className="tet-clear" onClick={reset}>
                Xóa lọc
              </button>
            </div>
          )}
        </div>

        {isFiltered ? (
          <div className="tet-grid tet-grid-flat" style={{ '--n': shown.length } as CSSProperties}>
            {shown.map((p) => (
              <GiftCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          KINDS.map((k, i) => (
            <KindSection key={k.kind} index={i} kind={k} items={tetProducts.filter((p) => p.kind === k.kind)} />
          ))
        )}

        {isFiltered && !shown.length && (
          <p className="tet-empty">Không có mẫu phù hợp. Hãy thử nới bộ lọc hoặc nhắn Zalo để Ely Fruit gợi ý.</p>
        )}

        <TetConsult />
      </section>
    </main>
  )
}

export function TetProduct({ slug }: { slug: string }) {
  const p = tetProducts.find((x) => x.slug === slug)
  if (!p) return null
  return (
    <main className="tet-product">
      <div className="container">
        <nav className="tet-crumbs" aria-label="Breadcrumb">
          <a href="/">Trang chủ</a> / <a href="/gio-qua-tet">Quà Tết 2027</a> / {p.name} {p.color}
        </nav>
        <div className="tet-product-layout">
          <div className="tet-product-image">
            <Plate p={p} ratio="auto" priority />
          </div>
          <div className="tet-product-info">
            <span className="tet-badge">Quà Tết 2027</span>
            <h1>
              {p.name}
              <em>
                <Swatch color={p.color} /> {p.color}
              </em>
            </h1>
            <p className="tet-code">
              {p.kind} · Mã sản phẩm: <strong>{p.code}</strong>
            </p>
            <strong className="tet-price">{format(p.priceValue)}</strong>
            <h2>Bên trong</h2>
            <ol className="tet-ingredients">
              {p.ingredients.map((v, i) => (
                <li key={i}>{v}</li>
              ))}
            </ol>
            <p className="tet-note">Liên hệ cửa hàng để xác nhận mẫu và tình trạng thực tế.</p>
            <div className="tet-contact">
              <a href={ZALO_URL} className="tet-btn">
                Nhắn Zalo đặt quà <span aria-hidden="true">→</span>
              </a>
              <a href={PHONE_LINK} className="tet-btn tet-btn-ghost">
                Gọi tư vấn
              </a>
            </div>
            <a href="/gio-qua-tet" className="tet-text-link">
              ← Xem thêm bộ sưu tập
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
