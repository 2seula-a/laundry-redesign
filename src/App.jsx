import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import DownloadModal from './components/DownloadModal';
import { Hero, Services, HowItWorks, WhyUs, Pricing, ServiceArea, FAQ, FinalCTA } from './components/Sections';

export default function App() {
  const [priceGroup, setPriceGroup] = useState('의류');
  const [modalOpen, setModalOpen] = useState(false);
  const openDownload = () => setModalOpen(true);
  const choosePrice = group => {
    setPriceGroup(group);
    requestAnimationFrame(() => {
      document.getElementById('price')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '#price');
    });
  };

  // 콘텐츠는 기본적으로 표시하고, 지원되는 환경에서만 단계별 등장 효과를 적용합니다.
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('step-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: .24 });
    document.querySelectorAll('.step').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">본문 바로가기</a>
      <Header openDownload={openDownload}/>
      <main id="main">
        <Hero openDownload={openDownload}/>
        <Services onSelectPrice={choosePrice}/>
        <HowItWorks/>
        <WhyUs/>
        <Pricing group={priceGroup} setGroup={setPriceGroup}/>
        <ServiceArea openDownload={openDownload}/>
        <FAQ/>
        <FinalCTA openDownload={openDownload}/>
      </main>
      <Footer/>
      <div className="mobile-cta"><button className="button button--primary" onClick={openDownload}>세탁 시작하기 <ArrowUpRight size={19}/></button></div>
      <DownloadModal open={modalOpen} onClose={() => setModalOpen(false)}/>
    </>
  );
}
