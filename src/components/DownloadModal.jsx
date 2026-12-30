import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { links, storeIcons } from '../data/content';

export default function DownloadModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [store, setStore] = useState('apple');
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      setStore('apple');
    } else if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={dialogRef} className="download-dialog" onCancel={onClose} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="download-title">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="창 닫기"><X size={24}/></button>
        <p className="eyebrow">GET THE APP</p>
        <h2 id="download-title">가벼운 일상의 시작</h2>
        <p>스토어를 선택한 후 QR을 스캔하거나 바로 이동하세요.</p>
        <div className="modal-tabs" aria-label="앱 스토어 선택">
          <button className={store === 'apple' ? 'active' : ''} aria-pressed={store === 'apple'} onClick={() => setStore('apple')}><img src={storeIcons.apple} alt="" /> iOS</button>
          <button className={store === 'google' ? 'active' : ''} aria-pressed={store === 'google'} onClick={() => setStore('google')}><img src={storeIcons.google} alt="" /> Android</button>
        </div>
        <div className="qr-box"><QRCodeSVG value={links[store]} size={165} marginSize={3} title="선택한 앱 스토어의 QR 코드"/></div>
        <a className="button button--primary modal-link" href={links[store]} target="_blank" rel="noreferrer">{store === 'apple' ? 'App Store' : 'Google Play'} 에서 열기 <ArrowUpRight size={18}/></a>
        <small>실제 공식 앱 스토어로 연결됩니다.</small>
      </div>
    </dialog>
  );
}
