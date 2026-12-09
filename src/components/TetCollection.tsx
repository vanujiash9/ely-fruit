import { useEffect, useState, type PointerEvent } from 'react'
import { tetProducts } from '../data/tet'
import { PHONE_LINK, ZALO_URL } from '../data/site'
import './tet.css'
const format = (price: number) => price.toLocaleString('vi-VN')+'đ'
type Gift = typeof tetProducts[number]
const findGift = (slug: string) => tetProducts.find(p=>p.slug===slug)!
const link = (p: Gift) => '/san-pham/'+p.slug
const featured = ['gio-qua-tan-tai-xanh','vali-an-khang-vang','gio-qua-loc-phat-xanh','gio-qua-thinh-vuong-vang']
function tilt(e: PointerEvent<HTMLElement>){
  if(e.pointerType!=='mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const b=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--rx', ((.5-(e.clientY-b.top)/b.height)*7)+'deg')
  e.currentTarget.style.setProperty('--ry', (((e.clientX-b.left)/b.width-.5)*9)+'deg')
}
function reset(e: PointerEvent<HTMLElement>){e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}
function GiftCard({p}: {p: Gift}) {
  return <article className="tet-card">
    <a href={link(p)} className="tet-photo tet-tilt" onPointerMove={tilt} onPointerLeave={reset}>
      <span className="tet-photo-halo" aria-hidden="true"/>
      <img src={p.image} alt={p.name+' '+p.color} loading="lazy" />
      <span className="tet-photo-label">{p.kind}</span>
    </a>
    <div className="tet-card-body"><small>{p.code}</small><h3><a href={link(p)}>{p.name} – {p.color}</a></h3><div className="tet-card-bottom"><strong>{format(p.priceValue)}</strong><a className="tet-detail-link" aria-label={'Xem '+p.name+' '+p.color} href={link(p)}>↗</a></div></div>
  </article>
}
function TetStage({home=false}:{home?:boolean}){
  const [active,setActive]=useState(0)
  const choices=['vali-an-khang-vang','gio-qua-thinh-vuong-do','gio-qua-loc-phat-xanh']
  const p=findGift(choices[active])
  const Heading=home?'h2':'h1'
  return <section className="tet-stage"><div className="tet-orbit tet-orbit-a" aria-hidden="true"/><div className="tet-orbit tet-orbit-b" aria-hidden="true"/><div className="container tet-stage-layout">
    <div className="tet-stage-copy"><small className="tet-kicker"><span/> ELY FRUIT · XUÂN 2027</small><Heading>Quà xuân.<br/><em>Trao tâm ý.</em></Heading><p>Một mùa xuân rực rỡ, một lời chúc trọn vẹn. Khám phá 10 thiết kế quà Tết, từ 500.000đ.</p><a className="tet-btn" href={home?'/gio-qua-tet':'#tet-catalog'}>Khám phá bộ sưu tập <span>↗</span></a><div className="tet-stage-index"><span>01 — 03</span><span>THE SPRING EDIT / 2027</span></div></div>
    <div className="tet-stage-display"><div className="tet-stage-arch" aria-hidden="true"/><a className="tet-stage-image tet-tilt" href={link(p)} onPointerMove={tilt} onPointerLeave={reset}><img key={p.slug} src={p.image} alt={p.name+' '+p.color} fetchPriority="high"/></a><div className="tet-stage-plinth" aria-hidden="true"/><div className="tet-stage-caption"><span>{String(active+1).padStart(2,'0')} / 03</span><strong>{p.name}</strong><span>{format(p.priceValue)}</span></div><div className="tet-stage-controls" aria-label="Chọn mẫu trưng bày">{choices.map((slug,i)=><button type="button" key={slug} aria-label={findGift(slug).name+' '+findGift(slug).color} aria-pressed={i===active} onClick={()=>setActive(i)}>{String(i+1).padStart(2,'0')}</button>)}</div></div>
  </div></section>
}
function TetCategories(){const groups=[{name:'Vali quà',slug:'vali-an-khang-xanh',kind:'Vali',note:'Một dấu ấn riêng'},{name:'Giỏ quà',slug:'gio-qua-thinh-vuong-vang',kind:'Giỏ quà',note:'Đầy đặn lời chúc'},{name:'Hộp quà',slug:'hop-khai-xuan-do',kind:'Hộp quà',note:'Tinh tế trao gửi'}];return <div className="tet-categories">{groups.map((g,i)=><a key={g.kind} className="tet-category" href={'/gio-qua-tet?kind='+encodeURIComponent(g.kind)}><div className="tet-category-image"><img src={findGift(g.slug).image} alt={g.name} loading="lazy"/></div><div><small>0{i+1} / {g.note}</small><h3>{g.name} <span>↗</span></h3></div></a>)}</div>}
function TetConsult(){return <section className="tet-consult"><div><small>ELY FRUIT · THỦ DẦU MỘT</small><h2>Món quà dành riêng cho bạn.</h2><p>Chọn thiết kế và ngân sách, Ely Fruit tư vấn mẫu quà phù hợp.</p></div><a href={ZALO_URL} className="tet-btn">Tư vấn qua Zalo ↗</a></section>}
export function TetHome(){return <section className="tet-home"><TetStage home/><div className="container tet-home-body"><div className="tet-head"><div><small>03 DÒNG QUÀ · 10 THIẾT KẾ</small><h2>Khám phá từng sắc xuân</h2></div><a className="tet-text-link" href="/gio-qua-tet">Xem toàn bộ bộ sưu tập ↗</a></div><TetCategories/><div className="tet-head tet-feature-head"><div><small>THE CURATED EDIT</small><h2>Quà xuân tuyển chọn</h2></div></div><div className="tet-grid">{featured.map(slug=><GiftCard key={slug} p={findGift(slug)}/>)}</div></div></section>}
export function TetCollection(){const [kind,setKind]=useState('');useEffect(()=>{const k=new URLSearchParams(window.location.search).get('kind');if(k&&['Vali','Giỏ quà','Hộp quà'].includes(k))setKind(k)},[]);const [color,setColor]=useState('');const [budget,setBudget]=useState('');const [sort,setSort]=useState('');let shown=tetProducts.filter(p=>(!kind||p.kind===kind)&&(!color||p.color===color)&&(!budget||(budget==='premium'?p.priceValue>=1000000:p.priceValue===Number(budget))));if(sort)shown=[...shown].sort((a,b)=>sort==='asc'?a.priceValue-b.priceValue:b.priceValue-a.priceValue);return <main className="tet-collection"><TetStage/><section id="tet-catalog" className="container tet-list"><div className="tet-head"><div><small>CHỌN QUÀ THEO PHONG CÁCH</small><h2>Bộ sưu tập Tết</h2></div><span>{shown.length} mẫu</span></div><div className="tet-tabs" aria-label="Loại quà">{['','Vali','Giỏ quà','Hộp quà'].map(v=><button key={v} aria-pressed={kind===v} onClick={()=>setKind(v)}>{v||'Tất cả'}</button>)}</div><div className="tet-filters"><label>Màu sắc<select value={color} onChange={e=>setColor(e.target.value)}><option value="">Tất cả</option>{['Đỏ','Vàng','Xanh'].map(v=><option key={v}>{v}</option>)}</select></label><label>Ngân sách<select value={budget} onChange={e=>setBudget(e.target.value)}><option value="">Tất cả</option><option value="500000">500.000đ</option><option value="800000">800.000đ</option><option value="900000">900.000đ</option><option value="premium">Từ 1 triệu</option></select></label><label>Sắp xếp<select value={sort} onChange={e=>setSort(e.target.value)}><option value="">Mặc định</option><option value="asc">Giá tăng dần</option><option value="desc">Giá giảm dần</option></select></label><button onClick={()=>{setKind('');setColor('');setBudget('');setSort('')}}>Xóa lọc</button></div><div className="tet-grid">{shown.map(p=><GiftCard key={p.slug} p={p}/>)}</div>{!shown.length&&<p>Không có mẫu phù hợp. Hãy thay đổi bộ lọc.</p>}<TetConsult/></section></main>}
export function TetProduct({slug}:{slug:string}){const p=tetProducts.find(x=>x.slug===slug);if(!p)return null;return <main className="container tet-product"><p><a href="/">Trang chủ</a> / <a href="/gio-qua-tet">Quà Tết 2027</a> / {p.code}</p><div className="tet-product-layout"><div className="tet-product-image"><img src={p.image} alt={p.name+' '+p.color}/></div><div><small>ELY FRUIT • XUÂN 2027</small><h1>{p.name} – {p.color}</h1><p>Mã: {p.code} · {p.kind}</p><strong className="tet-price">{format(p.priceValue)}</strong><h2>Thành phần</h2><ol>{p.ingredients.map((v,i)=><li key={i}>{v}</li>)}</ol><p>Liên hệ cửa hàng để xác nhận mẫu và tình trạng thực tế.</p><div className="tet-contact"><a href={ZALO_URL} className="tet-btn">Nhắn Zalo đặt quà</a><a href={PHONE_LINK} className="tet-btn tet-outline">Gọi tư vấn</a></div><a href="/gio-qua-tet" className="tet-detail-link">← Xem thêm bộ sưu tập</a></div></div></main>}
