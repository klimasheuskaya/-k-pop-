import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react'

type Screen = 'catalog' | 'product' | 'cart' | 'checkout' | 'account' | 'admin'
type IconName =
  | 'user'
  | 'heart'
  | 'cart'
  | 'search'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'arrow'
  | 'trash'
  | 'instagram'
  | 'telegram'
  | 'close'
  | 'check'

type Product = {
  id: number
  name: string
  group: string
  category: string
  price: number
  rating: string
  preorder?: boolean
  gradient: string
}

type CartItem = Product & { qty: number; version: string; unitPrice: number }

const products: Product[] = [
  { id: 1, name: 'Название 01', group: 'BTS', category: 'Альбомы', price: 58, rating: '4.9', preorder: true, gradient: 'peach' },
  { id: 2, name: 'Название 02', group: 'STRAY KIDS', category: 'Альбомы', price: 74, rating: '4.8', preorder: true, gradient: 'lilac' },
  { id: 3, name: 'Название 03', group: 'TXT', category: 'Альбомы', price: 69, rating: '5.0', gradient: 'mint' },
  { id: 4, name: 'Название 04', group: 'BTS', category: 'Альбомы', price: 104, rating: '4.7', gradient: 'sky' },
  { id: 5, name: 'Название 05 · Лайтстик', group: 'STRAY KIDS', category: 'Лайтстики', price: 98, rating: '4.9', gradient: 'sunset' },
  { id: 6, name: 'Название 06 · Лайтстик', group: 'TXT', category: 'Лайтстики', price: 100, rating: '4.8', gradient: 'blue' },
  { id: 7, name: 'Название 07 · Season’s Greetings', group: 'BTS', category: 'Season’s Greetings', price: 112, rating: '5.0', preorder: true, gradient: 'green' },
  { id: 8, name: 'Название 08 · Набор фотокарт', group: 'TXT', category: 'Новинки', price: 32, rating: '4.6', gradient: 'rose' },
]

const menuItems = ['Предзаказы', 'Новинки', 'Распродажа', 'Season’s Greetings', 'Лайтстики']
const groups = ['Все мужские группы', 'Все женские группы', 'Соло исполнители', 'BTS', 'STRAY KIDS', 'TXT']
const screenLinks: { id: Screen; label: string }[] = [
  { id: 'catalog', label: 'Каталог' },
  { id: 'product', label: 'Товар' },
  { id: 'cart', label: 'Корзина' },
  { id: 'checkout', label: 'Оформление' },
  { id: 'account', label: 'Кабинет' },
  { id: 'admin', label: 'Админ-панель' },
]

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    cart: <><path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M21 12.7A9 9 0 1 1 11.3 3 7 7 0 0 0 21 12.7Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    arrow: <path d="m9 18 6-6-6-6" />,
    trash: <><path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7" /><path d="M10 11v6m4-6v6" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    telegram: <path d="m22 2-7 20-4-9-9-4 20-7Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Button({
  children,
  variant = 'primary',
  small,
  icon,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  small?: boolean
  icon?: IconName
}) {
  return <button className={`button button--${variant} ${small ? 'button--small' : ''} ${className}`} {...props}>
    {icon && <Icon name={icon} size={18} />}<span>{children}</span>
  </button>
}

function IconButton({ icon, label, active, count, onClick }: { icon: IconName; label: string; active?: boolean; count?: number; onClick?: () => void }) {
  return <button className={`icon-button ${active ? 'is-active' : ''}`} aria-label={label} title={label} onClick={onClick}>
    <Icon name={icon} />
    {count !== undefined && count > 0 && <span className="counter">{count}</span>}
  </button>
}

function InputField({ label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return <label className="field">
    <span className="field__label">{label}</span>
    <input className={`input ${error ? 'input--error' : ''}`} {...props} />
    {error && <span className="field__error">{error}</span>}
  </label>
}

function SectionTitle({ eyebrow, children, action }: { eyebrow?: string; children: ReactNode; action?: ReactNode }) {
  return <div className="section-heading">
    <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{children}</h2></div>{action}
  </div>
}

function Badge({ children, success }: { children: ReactNode; success?: boolean }) {
  return <span className={`badge ${success ? 'badge--success' : ''}`}>{children}</span>
}

function Cover({ product, large = false, index }: { product: Product; large?: boolean; index?: number }) {
  return <div className={`cover cover--${product.gradient} ${large ? 'cover--large' : ''}`}>
    <span className="cover__orb" />
    <span className="cover__line" />
    <span className="cover__brand">K-POP<br />STORE</span>
    {index !== undefined && <span className="cover__number">0{index + 1}</span>}
  </div>
}

function EmptyState({ title, text, button, onClick }: { title: string; text: string; button: string; onClick: () => void }) {
  return <div className="empty-state">
    <div className="empty-state__symbol">✦</div>
    <h2>{title}</h2><p>{text}</p><Button onClick={onClick}>{button}</Button>
  </div>
}

function Toast({ message }: { message: string }) {
  return <div className="toast" role="status"><span className="toast__check"><Icon name="check" size={16} /></span>{message}</div>
}

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={e => e.stopPropagation()}>
      <div className="modal__head"><h2 id="modal-title">{title}</h2><IconButton icon="close" label="Закрыть" onClick={onClose} /></div>
      {children}
    </div>
  </div>
}

function DemoBar({ screen, onScreen, role, onRole }: { screen: Screen; onScreen: (s: Screen) => void; role: string; onRole: (r: string) => void }) {
  return <div className="demo-bar">
    <div className="demo-bar__inner">
      <span className="demo-label">Демо-прототип</span>
      <nav className="demo-nav" aria-label="Экраны прототипа">
        {screenLinks.map(link => <button key={link.id} className={screen === link.id ? 'active' : ''} onClick={() => onScreen(link.id)}>{link.label}</button>)}
      </nav>
      <div className="role-switch" aria-label="Роль пользователя">
        <button className={role === 'buyer' ? 'active' : ''} onClick={() => onRole('buyer')}>Покупатель</button>
        <button className={role === 'admin' ? 'active' : ''} onClick={() => onRole('admin')}>Администратор</button>
      </div>
    </div>
  </div>
}

function Header({
  theme, toggleTheme, search, setSearch, favorites, cartCount, navigate,
}: {
  theme: string; toggleTheme: () => void; search: string; setSearch: (s: string) => void
  favorites: number; cartCount: number; navigate: (s: Screen) => void
}) {
  return <>
    <div className="top-links">
      <div className="shell"><nav><button onClick={() => navigate('catalog')}>Каталог</button><button>Контакты</button><button>Доставка и оплата</button><button>О нас</button></nav><button className="theme-switch" onClick={toggleTheme}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />{theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}</button></div>
    </div>
    <header className="header">
      <div className="shell header__inner">
        <button className="logo" onClick={() => navigate('catalog')} aria-label="K-POP STORE, на главную">
          <span className="logo__mark">K</span><span>K-POP<small>STORE</small></span>
        </button>
        <Button icon="menu" variant="secondary" className="catalog-button" onClick={() => navigate('catalog')}>Каталог</Button>
        <label className="search">
          <span className="sr-only">Поиск товаров</span><Icon name="search" size={19} />
          <input value={search} onChange={e => { setSearch(e.target.value); navigate('catalog') }} placeholder="Поиск по каталогу" />
        </label>
        <div className="header-actions">
          <IconButton icon="user" label="Личный кабинет" onClick={() => navigate('account')} />
          <IconButton icon="heart" label="Избранное" count={favorites} onClick={() => navigate('account')} />
          <IconButton icon="cart" label="Корзина" count={cartCount} onClick={() => navigate('cart')} />
        </div>
      </div>
    </header>
  </>
}

function Sidebar({ filter, setFilter }: { filter: string; setFilter: (f: string) => void }) {
  return <aside className="sidebar" aria-label="Категории каталога">
    <div className="sidebar__group">{menuItems.map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'active' : ''}>{item}<Icon name="arrow" size={16} /></button>)}</div>
    <div className="sidebar__divider" />
    <div className="sidebar__group">{groups.map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'active' : ''}>{item}<Icon name="arrow" size={16} /></button>)}</div>
  </aside>
}

function Footer() {
  return <footer className="footer">
    <div className="shell footer__inner">
      <div><div className="footer__logo">K-POP STORE</div><p>Твой тёплый уголок k-pop в Беларуси.</p></div>
      <div className="footer__links"><strong>Сервис</strong><button>Оферта и политика конфиденциальности</button><button>Пользовательское соглашение</button></div>
      <div className="footer__social"><strong>Мы в соцсетях</strong><div><IconButton icon="instagram" label="Instagram" /><IconButton icon="telegram" label="Telegram" /></div></div>
    </div>
  </footer>
}

function ProductCard({ product, favorite, onFavorite, onCart, onOpen }: { product: Product; favorite: boolean; onFavorite: () => void; onCart: () => void; onOpen: () => void }) {
  return <article className="product-card">
    <button className="product-card__cover" onClick={onOpen} aria-label={`Открыть ${product.name}`}>
      <Cover product={product} />{product.preorder && <Badge>Предзаказ</Badge>}
    </button>
    <div className="product-card__body">
      <div className="product-card__meta"><span>{product.group}</span><span className="rating">★ {product.rating}</span></div>
      <button className="product-card__title" onClick={onOpen}>{product.name}</button>
      <div className="product-card__bottom"><strong>от {product.price} BYN</strong><IconButton icon="heart" label={favorite ? 'Убрать из избранного' : 'В избранное'} active={favorite} onClick={onFavorite} /></div>
      <Button small onClick={onCart} className="product-card__cart">В корзину</Button>
    </div>
  </article>
}

function Catalog({
  filter, setFilter, search, favorites, toggleFavorite, addToCart, openProduct,
}: {
  filter: string; setFilter: (s: string) => void; search: string; favorites: Set<number>
  toggleFavorite: (id: number) => void; addToCart: (p: Product) => void; openProduct: (p: Product) => void
}) {
  const filtered = useMemo(() => products.filter(p => {
    if (filter === 'Распродажа') return false
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.group.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'Все товары' || filter.startsWith('Все ') || (filter === 'Предзаказы' ? p.preorder : p.category === filter || p.group === filter)
    return matchesSearch && matchesFilter
  }), [filter, search])

  return <div className="shell page-layout">
    <Sidebar filter={filter} setFilter={setFilter} />
    <main className="catalog-main">
      <section className="hero">
        <div className="hero__copy"><div className="eyebrow">Новая k-pop эра уже близко</div><h1>Предзаказы<br />с подарками</h1><p>Оригинальные альбомы из Кореи с доставкой по всей Беларуси.</p><Button onClick={() => setFilter('Предзаказы')}>Смотреть предзаказы</Button></div>
        <div className="hero__visual" aria-hidden="true"><div className="album album--back">K</div><div className="album album--front"><small>NEW ERA</small><span>K-POP</span><b>01</b></div></div>
      </section>
      <SectionTitle eyebrow={filter === 'Все товары' ? 'Выбирают сейчас' : 'Результаты'} action={<span className="result-count">{filtered.length} товаров</span>}>
        {filter === 'Все товары' ? 'Новинки и бестселлеры' : filter}
      </SectionTitle>
      {filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} favorite={favorites.has(product.id)} onFavorite={() => toggleFavorite(product.id)} onCart={() => addToCart(product)} onOpen={() => openProduct(product)} />)}</div>
        : <EmptyState title="Ничего не найдено" text="Попробуйте изменить запрос или сбросить выбранные фильтры." button="Сбросить фильтры" onClick={() => setFilter('Все товары')} />}
    </main>
  </div>
}

function ProductDetail({ product, favorite, toggleFavorite, addToCart, navigate, showToast }: { product: Product; favorite: boolean; toggleFavorite: () => void; addToCart: (p: Product, price: number, version: string) => void; navigate: (s: Screen) => void; showToast: (s: string) => void }) {
  const versions = [{ name: 'Photobook', price: 87 }, { name: 'Compact', price: 74 }, { name: 'Weverse', price: 69 }]
  const [version, setVersion] = useState(versions[0])
  const [photo, setPhoto] = useState(0)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [stars, setStars] = useState(5)
  const [review, setReview] = useState('')
  const [reviewError, setReviewError] = useState('')
  const reviews = [
    { name: 'Анна К.', stars: 5, text: 'Альбом приехал в идеальном состоянии, всё очень аккуратно упаковано.', date: '12 февраля 2025' },
    { name: 'Мария С.', stars: 5, text: 'Очень понравились подарочки к предзаказу. Буду заказывать ещё!', date: '4 февраля 2025' },
    { name: 'Лиза П.', stars: 4, text: 'Доставка заняла чуть больше недели, качество отличное.', date: '28 января 2025' },
  ]
  const submitReview = (e: FormEvent) => {
    e.preventDefault()
    if (review.trim().length < 10) { setReviewError('Напишите не менее 10 символов'); return }
    setReviewOpen(false); setReview(''); setReviewError(''); showToast('Отзыв отправлен на модерацию')
  }
  return <main className="shell detail-page">
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><button onClick={() => navigate('catalog')}>Главная</button><span>/</span><button>{product.group}</button><span>/</span><button>Альбом</button><span>/</span><span>{version.name}</span></nav>
    <div className="detail-grid">
      <section className="gallery">
        <Cover product={product} large index={photo} />
        <div className="gallery__controls"><IconButton icon="arrow" label="Предыдущее фото" onClick={() => setPhoto((photo + 2) % 3)} /><span>фото {photo + 1} из 3</span><button className="gallery-next" aria-label="Следующее фото" onClick={() => setPhoto((photo + 1) % 3)}><Icon name="arrow" /></button></div>
      </section>
      <section className="product-info">
        <div className="eyebrow">{product.group} · НОВЫЙ АЛЬБОМ</div><h1>{product.name}</h1>
        <div className="product-info__price">{version.price} BYN</div>
        <p className="verified"><Icon name="check" size={17} /> Оригинал · верифицированный поставщик</p>
        <div className="stock-row">{product.preorder ? <Badge>Предзаказ: отправка после релиза</Badge> : <Badge success>В наличии</Badge>}</div>
        <div className="version-block"><strong>Выберите версию</strong><div className="chips">{versions.map(v => <button key={v.name} className={`choice-chip ${version.name === v.name ? 'active' : ''}`} onClick={() => setVersion(v)}><span>{v.name}</span><b>{v.price} BYN</b></button>)}</div></div>
        <div className="product-actions"><Button onClick={() => addToCart(product, version.price, version.name)}>В корзину · {version.price} BYN</Button><Button variant="secondary" icon="heart" onClick={toggleFavorite}>{favorite ? 'В избранном' : 'В избранное'}</Button></div>
        <div className="delivery-note"><strong>Доставка по Беларуси</strong><span>Белпочта, СДЭК или самовывоз в Минске</span></div>
      </section>
    </div>
    <section className="description"><SectionTitle>Описание</SectionTitle><p>Коллекционное издание нового альбома. В комплект входят фотобук, CD, случайная фотокарта и набор стикеров. Состав вложений может отличаться в зависимости от выбранной версии.</p></section>
    <section className="reviews">
      <SectionTitle action={<Button variant="secondary" onClick={() => setReviewOpen(true)}>Оставить отзыв</Button>}>Отзывы ({reviews.length})</SectionTitle>
      <div className="review-list">{reviews.map(item => <article className="review" key={item.name}><div className="review__head"><div className="avatar">{item.name[0]}</div><div><strong>{item.name}</strong><div className="stars">{'★'.repeat(item.stars)}<span>{'★'.repeat(5 - item.stars)}</span></div></div><Badge success>Покупка подтверждена</Badge><time>{item.date}</time></div><p>{item.text}</p></article>)}</div>
    </section>
    {reviewOpen && <Modal title="Оставить отзыв" onClose={() => setReviewOpen(false)}><form className="review-form" onSubmit={submitReview}><fieldset><legend>Ваша оценка</legend><div className="star-picker">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} className={n <= stars ? 'active' : ''} onClick={() => setStars(n)} aria-label={`${n} из 5`}>★</button>)}</div></fieldset><label className="field"><span className="field__label">Текст отзыва</span><textarea className={`input textarea ${reviewError ? 'input--error' : ''}`} value={review} onChange={e => { setReview(e.target.value); setReviewError('') }} placeholder="Расскажите о покупке" />{reviewError && <span className="field__error">{reviewError}</span>}</label><div className="modal__actions"><Button type="submit">Отправить на модерацию</Button><Button type="button" variant="secondary" onClick={() => setReviewOpen(false)}>Отмена</Button></div></form></Modal>}
  </main>
}

function Cart({ items, updateQty, remove, navigate }: { items: CartItem[]; updateQty: (id: number, d: number) => void; remove: (id: number) => void; navigate: (s: Screen) => void }) {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)
  if (!items.length) return <main className="shell standalone"><EmptyState title="Корзина пуста" text="Добавьте товары из каталога — мы сохраним их здесь." button="Перейти в каталог" onClick={() => navigate('catalog')} /></main>
  return <main className="shell standalone"><SectionTitle eyebrow="Ваш выбор">Корзина</SectionTitle><div className="cart-layout"><div className="cart-list">{items.map(item => <article className="cart-item" key={item.id}><div className="cart-item__cover"><Cover product={item} /></div><div className="cart-item__info"><span className="eyebrow">{item.group}</span><h3>{item.name}</h3><p>Версия: {item.version}</p><strong>{item.unitPrice} BYN</strong></div><div className="quantity"><button onClick={() => updateQty(item.id, -1)} aria-label="Уменьшить количество">−</button><span>{item.qty}</span><button onClick={() => updateQty(item.id, 1)} aria-label="Увеличить количество">+</button></div><IconButton icon="trash" label="Удалить" onClick={() => remove(item.id)} /></article>)}</div><aside className="summary-card"><h2>Итого</h2><div><span>Товары ({items.reduce((s, i) => s + i.qty, 0)})</span><span>{total} BYN</span></div><div><span>Доставка</span><span>Рассчитаем далее</span></div><div className="summary-total"><strong>К оплате</strong><strong>{total} BYN</strong></div><Button onClick={() => navigate('checkout')}>Оформить заказ</Button><small>Нажимая кнопку, вы перейдёте к данным доставки</small></aside></div></main>
}

function RadioChips({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return <div className="radio-chips">{options.map(option => <button type="button" key={option.value} className={value === option.value ? 'active' : ''} onClick={() => onChange(option.value)}><span className="radio-dot" />{option.label}</button>)}</div>
}

function Checkout({ items, navigate, orderPlaced }: { items: CartItem[]; navigate: (s: Screen) => void; orderPlaced: () => void }) {
  const [delivery, setDelivery] = useState('post')
  const [payment, setPayment] = useState('card')
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0) || 87
  const deliveryCost = delivery === 'post' ? 8 : delivery === 'cdek' ? 12 : 0
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Укажите имя получателя'
    if (!/^\+375\d{9}$/.test(form.phone)) next.phone = 'Формат: +375291234567'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Введите адрес в формате name@domain.com'
    if (delivery !== 'pickup' && !form.address.trim()) next.address = 'Укажите адрес доставки'
    setErrors(next)
    if (!Object.keys(next).length) { orderPlaced(); navigate('account') }
  }
  return <main className="shell standalone"><SectionTitle eyebrow="Шаг 2 из 2">Оформление заказа</SectionTitle><form className="checkout-layout" onSubmit={submit}><div className="checkout-form"><section className="form-section"><h2>Контактные данные</h2><div className="form-grid"><InputField label="ФИО" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} error={errors.name} placeholder="Имя Фамилия" /><InputField label="Телефон" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} error={errors.phone} placeholder="+375291234567" /><InputField label="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} error={errors.email} placeholder="name@domain.com" /></div></section><section className="form-section"><h2>Способ доставки</h2><RadioChips value={delivery} onChange={setDelivery} options={[{ value: 'post', label: 'Белпочта · 8 BYN' }, { value: 'cdek', label: 'СДЭК · 12 BYN' }, { value: 'pickup', label: 'Самовывоз · 0 BYN' }]} />{delivery !== 'pickup' && <InputField label="Адрес доставки" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} error={errors.address} placeholder="Город, улица, дом, квартира" />}</section><section className="form-section"><h2>Способ оплаты</h2><RadioChips value={payment} onChange={setPayment} options={[{ value: 'card', label: 'Картой онлайн (bePaid)' }, { value: 'erip', label: 'ЕРИП' }]} /></section></div><aside className="summary-card checkout-summary"><h2>Ваш заказ</h2><div><span>Товары</span><span>{subtotal} BYN</span></div><div><span>Доставка</span><span>{deliveryCost} BYN</span></div><div className="summary-total"><strong>Итого</strong><strong>{subtotal + deliveryCost} BYN</strong></div><Button type="submit">Подтвердить заказ</Button><p className="secure-note">Безопасная оплата · данные защищены</p></aside></form></main>
}

function Account({ favorites, hasOrder, tab, setTab, navigate }: { favorites: Set<number>; hasOrder: boolean; tab: string; setTab: (s: string) => void; navigate: (s: Screen) => void }) {
  const favProducts = products.filter(p => favorites.has(p.id))
  return <main className="shell standalone"><SectionTitle eyebrow="Личный кабинет">Здравствуйте, Покупатель</SectionTitle><div className="stats"><button onClick={() => setTab('favorites')}><span>{favorites.size}</span>Избранное</button><button onClick={() => setTab('orders')}><span>{hasOrder ? 1 : 0}</span>Заказы</button><button onClick={() => setTab('reviews')}><span>0</span>Мои отзывы</button></div><div className="account-layout"><aside className="account-nav"><div className="profile"><div className="avatar avatar--large">ИП</div><div><strong>Имя Покупателя</strong><span>Покупатель</span></div></div>{[['orders', 'Заказы'], ['favorites', 'Избранное'], ['reviews', 'Мои отзывы']].map(([id, label]) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}<Icon name="arrow" size={17} /></button>)}</aside><section className="account-content">
    {tab === 'orders' && (hasOrder ? <><h2>Заказы</h2><div className="table-wrap"><table><thead><tr><th>№</th><th>Дата</th><th>Сумма</th><th>Статус</th></tr></thead><tbody><tr><td>#1048</td><td>Сегодня</td><td>95 BYN</td><td><Badge>Предзаказ оплачен</Badge></td></tr></tbody></table></div></> : <EmptyState title="Заказов пока нет" text="После оформления заказы появятся здесь." button="Перейти в каталог" onClick={() => navigate('catalog')} />)}
    {tab === 'favorites' && (favProducts.length ? <><h2>Избранное</h2><div className="mini-products">{favProducts.map(p => <button key={p.id} onClick={() => navigate('product')}><div><Cover product={p} /></div><span>{p.name}<strong>{p.price} BYN</strong></span></button>)}</div></> : <EmptyState title="В избранном пусто" text="Нажимайте на сердечко, чтобы сохранить товары." button="Перейти в каталог" onClick={() => navigate('catalog')} />)}
    {tab === 'reviews' && <EmptyState title="Отзывов пока нет" text="Оставьте отзыв после получения покупки." button="Перейти к товарам" onClick={() => navigate('catalog')} />}
  </section></div></main>
}

function Admin({ role, onLogin, showToast }: { role: string; onLogin: () => void; showToast: (s: string) => void }) {
  const initial = [
    { id: 1, product: 'Название 01', author: 'Анна К.', stars: 5, text: 'Очень красивый альбом, всё пришло без повреждений. Спасибо за аккуратную упаковку!' },
    { id: 2, product: 'Название 05 · Лайтстик', author: 'Светлана М.', stars: 4, text: 'Оригинальный товар, быстро подключился. Коробка немного помялась при доставке.' },
  ]
  const [queue, setQueue] = useState(initial)
  const [tab, setTab] = useState('reviews')
  const moderate = (id: number, approved: boolean) => { setQueue(q => q.filter(r => r.id !== id)); showToast(approved ? 'Отзыв опубликован' : 'Отзыв отклонён') }
  if (role !== 'admin') return <main className="shell standalone"><div className="access-denied"><div className="access-denied__icon">!</div><h1>Доступ запрещён</h1><p>Этот раздел доступен только сотрудникам магазина.</p><Button onClick={onLogin}>Войти как администратор (демо)</Button></div></main>
  return <main className="admin-page"><aside className="admin-sidebar"><div className="admin-logo">K<span>•</span> ADMIN</div><nav><button className={tab === 'reviews' ? 'active' : ''} onClick={() => setTab('reviews')}>Отзывы на модерации <span>{queue.length}</span></button><button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>Заказы <span>3</span></button></nav><div className="admin-user"><div className="avatar">А</div><span><strong>Администратор</strong><small>admin@kpop.by</small></span></div></aside><section className="admin-content">{tab === 'reviews' ? <><SectionTitle eyebrow="Управление контентом">Отзывы на модерации ({queue.length})</SectionTitle>{queue.length ? <div className="moderation-list">{queue.map(review => <article className="moderation-card" key={review.id}><div className="moderation-card__product"><div className="tiny-cover"><Cover product={products[review.id - 1]} /></div><div><span>Товар</span><strong>{review.product}</strong></div></div><div className="moderation-card__review"><div><strong>{review.author}</strong><span className="stars">{'★'.repeat(review.stars)}<i>{'★'.repeat(5 - review.stars)}</i></span></div><p>{review.text}</p></div><div className="moderation-card__actions"><Button small onClick={() => moderate(review.id, true)}>Одобрить</Button><Button small variant="secondary" onClick={() => moderate(review.id, false)}>Отклонить</Button></div></article>)}</div> : <EmptyState title="Очередь пуста" text="Все отзывы обработаны — отличная работа." button="Обновить" onClick={() => setQueue(initial)} />}</> : <><SectionTitle eyebrow="Операции">Заказы (3)</SectionTitle><div className="table-wrap admin-table"><table><thead><tr><th>Заказ</th><th>Покупатель</th><th>Сумма</th><th>Статус</th></tr></thead><tbody><tr><td>#1048</td><td>Имя Покупателя</td><td>95 BYN</td><td><Badge>Предзаказ оплачен</Badge></td></tr><tr><td>#1047</td><td>Анна К.</td><td>112 BYN</td><td><Badge success>Собран</Badge></td></tr><tr><td>#1046</td><td>Мария С.</td><td>74 BYN</td><td><Badge success>Отправлен</Badge></td></tr></tbody></table></div></>}</section></main>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('catalog')
  const [theme, setTheme] = useState('light')
  const [role, setRole] = useState('buyer')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Все товары')
  const [favorites, setFavorites] = useState<Set<number>>(new Set([3]))
  const [cart, setCart] = useState<CartItem[]>([])
  const [selected, setSelected] = useState(products[0])
  const [toast, setToast] = useState('')
  const [hasOrder, setHasOrder] = useState(false)
  const [accountTab, setAccountTab] = useState('orders')

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [screen])
  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2800) }
  const toggleFavorite = (id: number) => setFavorites(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next })
  const addToCart = (product: Product, price = product.price, version = 'Стандартная') => {
    setCart(prev => prev.some(i => i.id === product.id) ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, unitPrice: price, version, qty: 1 }])
    showToast('Добавлено в корзину')
  }
  const updateQty = (id: number, delta: number) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  const navigate = (next: Screen) => setScreen(next)
  const isBuyerScreen = screen !== 'admin'
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  return <div className="app">
    <DemoBar screen={screen} onScreen={navigate} role={role} onRole={setRole} />
    {isBuyerScreen && <Header theme={theme} toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')} search={search} setSearch={setSearch} favorites={favorites.size} cartCount={cartCount} navigate={navigate} />}
    {screen === 'catalog' && <Catalog filter={filter} setFilter={setFilter} search={search} favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} openProduct={p => { setSelected(p); navigate('product') }} />}
    {screen === 'product' && <ProductDetail product={selected} favorite={favorites.has(selected.id)} toggleFavorite={() => toggleFavorite(selected.id)} addToCart={addToCart} navigate={navigate} showToast={showToast} />}
    {screen === 'cart' && <Cart items={cart} updateQty={updateQty} remove={id => setCart(c => c.filter(i => i.id !== id))} navigate={navigate} />}
    {screen === 'checkout' && <Checkout items={cart} navigate={navigate} orderPlaced={() => { setHasOrder(true); setAccountTab('orders'); setCart([]); showToast('Заказ оформлен') }} />}
    {screen === 'account' && <Account favorites={favorites} hasOrder={hasOrder} tab={accountTab} setTab={setAccountTab} navigate={navigate} />}
    {screen === 'admin' && <Admin role={role} onLogin={() => setRole('admin')} showToast={showToast} />}
    {isBuyerScreen && <Footer />}
    {toast && <Toast message={toast} />}
  </div>
}
