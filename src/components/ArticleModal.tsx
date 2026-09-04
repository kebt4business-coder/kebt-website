import React from 'react';
import { BlogArticle } from '../types';
import { X, Clock, Calendar, CheckSquare, Sparkles, BookOpen, Share2 } from 'lucide-react';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onOpenConsultation
}) => {
  if (!article) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('تم نسخ رابط المقال للمشاركة بنجاح!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 border border-zinc-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-20 p-2.5 rounded-full bg-zinc-900/70 hover:bg-zinc-900 text-white backdrop-blur-xs transition-colors cursor-pointer"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover Header */}
        <div className="relative aspect-16/7 bg-zinc-900 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover opacity-85"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          
          <div className="absolute bottom-4 right-4 left-4 text-white">
            <span className="px-3 py-1 rounded-md bg-red-600 text-white text-xs font-bold inline-block mb-2 shadow-xs">
              {article.category}
            </span>
            <h3 className="text-lg sm:text-2xl font-black leading-snug">
              {article.title}
            </h3>
          </div>
        </div>

        {/* Article Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
          
          {/* Metadata bar */}
          <div className="flex items-center justify-between text-xs text-zinc-500 border-b border-zinc-100 pb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                <span>{article.readTime}</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 bg-zinc-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-bold text-[11px]"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>مشاركة المقال</span>
            </button>
          </div>

          {/* Paragraphs */}
          <div className="space-y-4 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
            {article.content.map((p, idx) => (
              <p key={idx} className="leading-loose">
                {p}
              </p>
            ))}
          </div>

          {/* Checklist Box (if available) */}
          {article.checklist && article.checklist.length > 0 && (
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
              <h4 className="text-xs font-bold text-amber-950 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-amber-600" />
                <span>قائمة المراجعة السريعة (Checklist):</span>
              </h4>
              <ul className="space-y-2">
                {article.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-amber-900">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Call to action inside modal */}
          <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-700 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-xs text-zinc-600">
                هل تحتاج لاستشارة هندسية متخصصة لوحدتك بدون أي التزام؟
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>احجز معاينة مهندس مجاناً</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
