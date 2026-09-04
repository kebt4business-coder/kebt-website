import React, { useState } from 'react';
import { BLOG_ARTICLES } from '../data/companyData';
import { BlogArticle, PageTab } from '../types';
import { ArticleModal } from '../components/ArticleModal';
import { 
  BookOpen, 
  ChevronLeft, 
  Clock, 
  Calendar, 
  ArrowLeft, 
  Sparkles, 
  Search, 
  CheckSquare,
  FileText
} from 'lucide-react';

interface BlogTipsPageProps {
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
}

export const BlogTipsPage: React.FC<BlogTipsPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const categories = [
    { id: 'all', label: 'كافة المقالات' },
    { id: 'نصائح هندسية', label: 'نصائح استلام الشقق' },
    { id: 'التأسيس الهندسي', label: 'السباكة والكهرباء' },
    { id: 'اختيار الخامات', label: 'السيراميك والبورسلين' },
    { id: 'ديكور وتصميم', label: 'الإضاءة والجبسون بورد' },
  ];

  const filteredArticles = BLOG_ARTICLES.filter((art) => {
    const matchesCategory = activeCategory === 'all' || art.category === activeCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 space-y-16">
      
      {/* 1. Header & Breadcrumbs */}
      <section className="bg-black text-white py-14 relative overflow-hidden border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              الرئيسية
            </button>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-red-400 font-bold">دليل ونصائح التشطيب</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>المكتبة الهندسية المعتمدة</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              أدلة ونصائح التشطيب الهندسي
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              مقالات وإرشادات عملية من واقع خبرة مهندسي شركة الكارما (KEBT) لمساعدتك في استلام وحدتك، اختيار الخامات المناسبة، وتفادي أخطاء التشطيب الشائعة.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Search & Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-zinc-200 pb-5">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الأدلة والنصائح..."
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-3xl border border-zinc-200/80 shadow-2xs overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/9 overflow-hidden bg-zinc-900">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-zinc-900/80 backdrop-blur-xs text-white text-[11px] font-bold">
                    {art.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-xs text-zinc-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{art.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{art.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-zinc-900 group-hover:text-red-600 transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 line-clamp-3 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-zinc-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(art)}
                  className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>قراءة الدليل كاملاً</span>
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>

                {art.checklist && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    <CheckSquare className="w-3 h-3 text-amber-600" />
                    <span>Checklist مرفق</span>
                  </span>
                )}
              </div>

            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16 bg-zinc-50 rounded-3xl border border-zinc-200 space-y-3">
            <BookOpen className="w-10 h-10 text-zinc-400 mx-auto" />
            <h3 className="text-base font-bold text-zinc-700">لم يتم العثور على مقالات مطابقة</h3>
            <p className="text-xs text-zinc-500">جرب البحث بكلمات أخرى أو اختر فئة مختلفة من القائمة أعلاه</p>
          </div>
        )}

      </section>

      {/* 3. Action Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-black text-white border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black">
              هل تواجه استفساراً معمارياً أو عيباً في وحدتك؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300">
              تواصل مباشرة مع مهندسينا للاستشارة الهندسية المجانية وطلب زيارة ميدانية للموقع.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer shrink-0"
          >
            طلب استشارة هندسية فورية
          </button>
        </div>
      </section>

      {/* Article Full Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenConsultation={onOpenConsultation}
      />

    </div>
  );
};
