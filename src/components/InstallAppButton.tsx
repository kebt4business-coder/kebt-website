import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, X, Share, MoreVertical, Plus } from 'lucide-react';

type BipEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export const InstallAppButton: React.FC<{ className?: string; full?: boolean }> = ({ className = '', full = false }) => {
  const [deferred, setDeferred] = useState<BipEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent;
    setIos(/iphone|ipad|ipod/i.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document));

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BipEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setSheet(false);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone) setInstalled(true);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;

  const handleClick = async () => {
    if (deferred) {
      await deferred.prompt();
      try {
        await deferred.userChoice;
      } catch {
        /* the user dismissed the browser prompt */
      }
      setDeferred(null);
      return;
    }
    setSheet(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`k-pill ${full ? 'w-full justify-center' : ''} ${className}`}
        aria-label="حمّل التطبيق"
      >
        <Download className="w-3.5 h-3.5" />
        <span>حمّل التطبيق</span>
      </button>

      {sheet && createPortal(
        <div className="k-sheet-veil" onClick={() => setSheet(false)}>
          <div className="k-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="k-sheet-grip" />
            <div className="k-sheet-top">
              <img src="/icons/icon-192.png" alt="" width={40} height={40} style={{ borderRadius: 12 }} />
              <h3 style={{ margin: 0 }}>ثبّت كارما على شاشتك</h3>
              <button className="k-sheet-x" onClick={() => setSheet(false)} aria-label="إغلاق">
                <X className="w-4 h-4" />
              </button>
            </div>
            {ios ? (
              <>
                <p>من سفاري على الآيفون، الخطوات كده:</p>
                <ol>
                  <li>دوس زرار <Share className="inline w-3.5 h-3.5 align-middle" /> «مشاركة» تحت.</li>
                  <li>اختار <Plus className="inline w-3.5 h-3.5 align-middle" /> «إضافة إلى الشاشة الرئيسية».</li>
                  <li>دوس «إضافة». الأيقونة هتظهر مع تطبيقاتك.</li>
                </ol>
              </>
            ) : (
              <>
                <p>من كروم على أندرويد:</p>
                <ol>
                  <li>دوس على <MoreVertical className="inline w-3.5 h-3.5 align-middle" /> القائمة فوق على الشمال.</li>
                  <li>اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li>
                  <li>أكّد. الأيقونة هتظهر مع تطبيقاتك.</li>
                </ol>
              </>
            )}
            <button className="k-pill k-pill--ink k-sheet-btn" onClick={() => setSheet(false)}>تمام</button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
