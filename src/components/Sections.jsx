import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Smartphone, ShoppingBag, Shirt, Truck, Wallet, MapPin, ShieldCheck, Sparkles, Clock3, CheckCircle2, Search, Plus, Minus, ChevronRight, LocateFixed, Info } from 'lucide-react';
import { image, services, categories, steps, prices, faqs, links, storeIcons } from '../data/content';
import { searchArea } from '../data/serviceAreas';

const stepIcons = { phone: Smartphone, bag: ShoppingBag, shirt: Shirt, truck: Truck };
const formatPrice = (value, extra) => value === null ? '—' : (extra ? '+' : '') + value.toLocaleString('ko-KR') + '원';

function HeroPhone() {
  return (
    <div className="hero-phone">
      <strong><img src={`${import.meta.env.BASE_URL}images/washswat_logo.svg`} alt="" />세탁특공대</strong>
      <ol>
        <li><CheckCircle2 />세탁 신청</li>
        <li><ShoppingBag />문 앞 수거</li>
        <li><Shirt />세탁 진행</li>
        <li><Truck />배송 확인</li>
      </ol>
    </div>
  );
}

export function Hero({ openDownload }) {
  return (
    <section className="hero" id="top">
      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="hero-kicker"><span/> LESS LAUNDRY, MORE LIFE.</div>
          <h1>세탁은 맡기고,<br/><em>일상은 가볍게.</em></h1>
          <p>앱으로 신청하고 문 앞에 두세요.<br/> 세탁부터 배송까지 한 번에.</p>
          <div className="hero-actions">
            <button className="button button--primary button--large" onClick={openDownload}>앱으로 세탁 시작하기 <ArrowUpRight size={20}/></button>
            <a className="button button--outline button--large" href="#how">이용 방법 <ArrowDown size={17}/></a>
          </div>
          <div className="hero-platforms">
            <img src={storeIcons.apple} alt="" /> iOS
            <img src={storeIcons.google} alt="" /> Android 지원
          </div>
          <div className="hero-points"><span><CheckCircle2/> 비대면 수거·배송</span><span><CheckCircle2/> 전문가 케어</span></div>
        </div>
        <div className="hero-visual">
          <img src={image('hero')} alt="현관에 놓인 파란 세탁 가방과 여유로운 일상을 보내는 사람" fetchPriority="high" width="1448" height="1086"/>
          <HeroPhone />
        </div>
      </div>
    </section>
  );
}

export function Services({ onSelectPrice }) {
  const [category, setCategory] = useState('전체');
  const visible = services.filter(service => category === '전체' || service.type === category);
  return (
    <section id="services" className="section services container">
      <div className="section-heading split-heading">
        <div><p className="eyebrow">OUR SERVICES</p><h2>어떤 세탁이 필요하세요?</h2><p>일상의 다양한 세탁물을 전문가에게 맡겨 보세요.</p></div>
        <div className="tabs service-tabs" aria-label="세탁 서비스 필터">
          {categories.map(item => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <div className="services-grid">
        {visible.map(service => <article key={service.title} className="service-card">
          <div className="service-image"><img src={image(service.image)} alt={service.alt} width="512" height="512" loading="lazy"/></div>
          <div className="service-card-body"><div><h3>{service.title}</h3><p>{service.description}</p></div><button onClick={() => onSelectPrice(service.priceGroup)} className="circle-button" aria-label={service.title + ' 가격 확인'}><ArrowUpRight size={19}/></button></div>
        </article>)}
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="section process-band">
      <div className="container">
        <div className="section-heading centered"><p className="eyebrow">HOW IT WORKS</p><h2>세탁이 이렇게 쉬워집니다.</h2><p>앱에서 신청하고 문 앞에 두면, 나머지는 전문가가 맡아요.</p></div>
        <ol className="step-grid">
          {steps.map((step, index) => {
            const Icon = stepIcons[step.icon];
            return <li key={step.title} className="step"><div className="step-icon"><Icon size={39} strokeWidth={1.7}/><span>{String(index + 1).padStart(2, '0')}</span></div><h3>{step.title}</h3><p>{step.text}</p>{index !== steps.length - 1 && <ChevronRight className="step-arrow" size={28} strokeWidth={1.5}/>}</li>;
          })}
        </ol>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="section container" id="why">
      <div className="section-heading"><p className="eyebrow">WHY WASH SWAT</p><h2>안심하고 맡길 수 있도록.</h2><p>보이지 않는 세탁 과정까지 투명하고 세심하게.</p></div>
      <div className="benefit-grid">
        <article className="benefit-card benefit-feature">
          <div className="benefit-copy"><span className="benefit-icon"><ShieldCheck size={27}/></span><h3>소중한 옷을 위한<br/>전문가 맞춤 케어</h3><p>세탁물의 소재와 상태를 확인하고<br/>알맞은 세탁 방법을 제안해요.</p></div>
          <img src={image('care')} alt="의류의 상태를 확인하는 세탁 전문가" width="512" height="512" loading="lazy"/>
        </article>
        <article className="benefit-card benefit-blue"><span className="benefit-icon"><MapPin size={26}/></span><div><h3>진행 상황을 한눈에</h3><p>수거부터 배송까지 앱으로 확인해요.</p></div><div className="tracking-mini" aria-label="수거, 검수, 세탁, 배송 진행 예시"><span><i/><small>수거</small></span><span><i/><small>검수</small></span><span><i/><small>세탁</small></span><span><i/><small>배송</small></span></div></article>
        <article className="benefit-card benefit-small"><span className="benefit-icon"><Wallet size={27}/></span><h3>미리 확인하는 가격</h3><p>공개된 가격표와 예상 견적으로 확인해요.</p></article>
        <article className="benefit-card benefit-small benefit-clean"><span className="benefit-icon"><Sparkles size={27}/></span><h3>청결한 세탁 환경</h3><p>전문 시설에서 세탁물을 관리해요.</p></article>
        <article className="benefit-card benefit-time"><span className="benefit-icon"><Clock3 size={26}/></span><div><h3>나를 위한 여유로운 시간</h3><p>세탁소에 갈 시간을 나의 일상에 돌려주세요.</p></div></article>
      </div>
    </section>
  );
}

export function Pricing({ group, setGroup }) {
  return (
    <section className="section price-band" id="price">
      <div className="container price-layout">
        <div className="section-heading"><p className="eyebrow">PRICING</p><h2>가격부터 확인하고,<br/>편하게 맡겨요.</h2><p>자주 이용하는 품목의 일반 세탁 요금과<br className="desktop-break"/> 세특패스 요금을 비교해 보세요.</p><a className="text-link" href={links.price} target="_blank" rel="noreferrer">공식 전체 가격표 보기 <ArrowUpRight size={18}/></a></div>
        <div className="price-panel">
          <div className="tabs price-tabs" aria-label="요금 품목 선택">{Object.keys(prices).map(item => <button key={item} className={group === item ? 'active' : ''} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}</button>)}</div>
          <div className="price-table-wrap">
            <table className="price-table">
              <thead><tr><th scope="col">품목</th><th scope="col">일반 세탁</th><th scope="col">세특패스</th></tr></thead>
              <tbody>
                {prices[group].map(({ name, regular, pass, extra }) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{formatPrice(regular, extra)}</td>
                    <td>{formatPrice(pass, extra)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="price-note"><Info size={15}/> 세특패스는 멤버십 적용 요금입니다. 가입 조건 및 실제 이용 요금은 공식 앱에서 확인해 주세요.</p>
        </div>
      </div>
    </section>
  );
}

export function ServiceArea({ openDownload }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const search = event => {
    event.preventDefault();
    setResult(searchArea(query));
  };
  return (
    <section id="area" className="section container area-section">
      <div className="area-card">
        <div className="area-copy"><p className="eyebrow">SERVICE AREA</p><h2>우리 동네에서도<br/>이용할 수 있을까요?</h2><p>수거를 원하는 지역을 입력해 보세요.</p><form className="area-search" onSubmit={search}><label htmlFor="area-query" className="sr-only">수거 지역</label><div className="area-input"><Search size={20}/><input id="area-query" type="search" value={query} onChange={event => { setQuery(event.target.value); setResult(null); }} placeholder="예: 서울시 마포구" maxLength={60}/></div><button className="button button--primary" type="submit">확인</button></form>
          <small className="area-helper">
            <a href="https://www.getwashswat.com/map" target="_blank" rel="noreferrer">공식 서비스 지역 안내</a> · 2025년 10월 기준
            {!result && <><br/>실제 수거 가능 여부는 공식 앱에서 상세 주소로 확인해 주세요.</>}
          </small>
          <div role="status">
            {result && (
              <div className={`area-result area-result--${result.status}`}>
                <strong>
                  {result.status === 'listed' ? <CheckCircle2 size={19}/> : <Info size={19}/>}
                  <span>{result.name && <>{result.name}<br/></>}{result.message}</span>
                </strong>
                <p>실제 수거 가능 여부는 공식 앱에서 상세 주소로 확인해 주세요.</p>
                <button className="text-link" onClick={openDownload}>공식 앱에서 확인 <ArrowUpRight size={16}/></button>
              </div>
            )}
          </div>
        </div>
        <div className="area-art" aria-hidden="true"><div className="map-grid"/><div className="map-road map-road--one"/><div className="map-road map-road--two"/><div className="map-road map-road--three"/><div className="map-ring map-ring--outer"/><div className="map-ring map-ring--inner"/><div className="map-pin"><MapPin size={62} strokeWidth={2.2}/></div><div className="map-label"><LocateFixed size={18}/> 수거 주소 확인</div></div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="section container faq-section">
      <div className="section-heading"><p className="eyebrow">FAQ</p><h2>궁금한 점이 있으신가요?</h2><p>처음 이용하기 전에 자주 묻는 질문을 확인해 보세요.</p></div>
      <div className="faq-list">
        {faqs.map((item, index) => <div className={`faq-item ${open === index ? 'faq-item--open' : ''}`} key={item.q}>
          <h3><button id={`faq-button-${index}`} aria-expanded={open === index} aria-controls={`faq-panel-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span>{open === index ? <Minus size={22}/> : <Plus size={22}/>}</button></h3>
          <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={open !== index}><p>{item.a}</p></div>
        </div>)}
      </div>
    </section>
  );
}

export function FinalCTA({ openDownload }) {
  return (
    <section className="final-cta" id="download">
      <div className="container final-inner">
        <div><p className="eyebrow">LESS LAUNDRY, MORE LIFE.</p><h2>오늘부터<br/>세탁 없는 일상.</h2><p>가볍고 여유로운 하루를 시작해 보세요.</p></div>
        <div className="final-actions"><a href={links.apple} target="_blank" rel="noreferrer" className="store-button"><img src={storeIcons.apple} alt="" /><span><small>Download on the</small><strong>App Store</strong></span><ArrowUpRight size={18}/></a><a href={links.google} target="_blank" rel="noreferrer" className="store-button"><img src={storeIcons.google} alt="" /><span><small>GET IT ON</small><strong>Google Play</strong></span><ArrowUpRight size={18}/></a><button className="qr-link" onClick={openDownload}>QR 코드로 다운로드 <ArrowRight size={16}/></button></div>
      </div>
    </section>
  );
}
