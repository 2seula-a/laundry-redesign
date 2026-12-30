import { ArrowUpRight } from 'lucide-react';
import { Brand } from './Header';
import { links, navigation } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top"><Brand light/><nav aria-label="하단 메뉴">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav><a href={links.official} target="_blank" rel="noreferrer" className="footer-official">공식 홈페이지 <ArrowUpRight size={15}/></a></div>
        <div className="footer-bottom"><p>본 페이지는 세탁특공대와 관련 없는 비공식 개인 포트폴리오 리디자인입니다.<br/>기재된 브랜드 및 서비스 정보의 권리는 원 권리자에게 있습니다.</p><span>UNOFFICIAL REDESIGN © 2026</span></div>
      </div>
    </footer>
  );
}
