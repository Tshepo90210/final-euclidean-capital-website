import { Link } from 'react-router-dom';
import type { BriefingArticle } from '../data/siteData';
import { DocumentIcon } from './Icons';
import { ArrowGlyph } from './UI';

interface BriefingCardProps {
  article: BriefingArticle;
  footerLeft?: string;
}

export function BriefingCard({ article, footerLeft }: BriefingCardProps) {
  const leftLabel = footerLeft ?? `${article.author} · ${article.readTime}`;

  return (
    <article className="group flex flex-col justify-between gap-4 p-6 border border-white/25 rounded-[3px] bg-white/[0.03] hover:bg-white/[0.06] hover:border-[#749DCB]/70 transition-colors duration-200">
      <div className="flex flex-col gap-3.5">
        <span className="text-[#749DCB]">
          <DocumentIcon className="w-6 h-6" />
        </span>

        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#749DCB]">
            {article.category}
          </p>
          <p className="text-xs text-[#AEBDCD]">{article.date}</p>
        </div>

        <h3 className="font-display font-normal text-[23px] leading-[1.22] text-white group-hover:text-[#D9E7F7] transition-colors">
          <Link to={`/insights/${article.slug}`} className="focus:outline-none">
            {article.title}
          </Link>
        </h3>

        <p className="text-sm leading-[1.62] text-[#C3CFDC]">{article.excerpt}</p>
      </div>

      <div className="mt-2 pt-3.5 border-t border-white/20 flex items-center justify-between gap-3 text-xs text-[#AEBDCD]">
        <span>{leftLabel}</span>
        <Link
          to={`/insights/${article.slug}`}
          className="ec-arrow-btn inline-flex items-center gap-1.5 text-[#D7E3F0] hover:text-white font-medium whitespace-nowrap py-1.5 transition-colors"
        >
          <span>Read briefing</span>
          <ArrowGlyph className="w-3 h-3" />
        </Link>
      </div>
    </article>
  );
}
