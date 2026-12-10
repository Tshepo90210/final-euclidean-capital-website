import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import siboImg from '../assets/team-sibo-khumalo.png';
import langaImg from '../assets/team-langa-malimela.png';
import bryanImg from '../assets/team-bryan-shuping.png';
import { BRIEFINGS, FIRM_INFO } from '../data/siteData';
import { ActionButton } from '../components/UI';

function getAuthorPortrait(author: string): string {
  if (author.includes('Sibo')) return siboImg;
  if (author.includes('Bryan')) return bryanImg;
  return langaImg;
}

export function ResearchArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = BRIEFINGS.find((b) => b.slug === slug);

  useEffect(() => {
    if (article) {
      document.title = `${article.title}: Euclidean Capital Research`;
    }
  }, [article]);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return (
    <section aria-labelledby="report-h" className="py-12 sm:py-20">
      <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
        <div className="mb-6">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#AEBDCD] hover:text-[#749DCB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Weekly Insights</span>
          </Link>
        </div>

        <article className="border border-white/40 bg-white/[0.04] rounded-[2px] p-6 sm:p-10 lg:p-12 flex flex-col gap-6">
          {/* Top strip matching Figma Desktop-4 */}
          <p className="border border-white/25 px-4 py-2 text-[11px] tracking-[0.14em] uppercase text-[#AEBDCD]">
            {article.deskLabel}
          </p>

          <p className="text-[12px] font-medium tracking-[0.18em] uppercase text-[#749DCB]">
            {article.pagesLabel}
          </p>

          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block px-2.5 py-1 border border-white/40 rounded-[2px] text-[11px] font-medium tracking-[0.1em] uppercase text-[#749DCB]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1
            id="report-h"
            className="font-display font-normal text-[clamp(1.85rem,2.8vw,2.75rem)] leading-[1.12] text-white"
          >
            {article.title}
          </h1>

          {/* Author meta bar */}
          <div className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_1fr_auto] gap-4 items-center border border-white/25 px-4 py-3.5 rounded-[2px]">
            <img
              src={getAuthorPortrait(article.author)}
              alt={article.author}
              className="w-14 h-14 sm:w-16 sm:h-16 object-cover object-top rounded-[3px]"
            />
            <div>
              <strong className="block font-medium text-white text-base">
                {article.author}
              </strong>
              <span className="text-sm text-[#AEBDCD]">{article.authorRole}</span>
            </div>
            <p className="col-span-2 sm:col-span-1 text-sm text-[#AEBDCD]">
              {article.date} &middot; {article.readTime}
            </p>
          </div>

          <hr className="border-white/20" />

          <p className="text-[15.5px] leading-[1.72] text-[#CFD9E4]">
            {article.leadParagraph}
          </p>

          <h2 className="font-display font-normal text-[26px] leading-[1.2] text-white pt-2">
            {article.sectionOneTitle}
          </h2>

          <div className="flex flex-col gap-4">
            {article.sectionOneBody.map((para) => (
              <p key={para} className="text-[15.5px] leading-[1.72] text-[#CFD9E4]">
                {para}
              </p>
            ))}
          </div>

          <blockquote className="my-2 px-6 py-5 border-l-2 border-[#749DCB] font-display italic text-[22px] leading-[1.45] text-[#E4EBF3]">
            &ldquo;{article.pullQuote}&rdquo;
            <cite className="block mt-3 font-sans not-italic text-[13px] text-[#AEBDCD]">
              &mdash; {article.pullQuoteCite}
            </cite>
          </blockquote>

          <h2 className="font-display font-normal text-[26px] leading-[1.2] text-white pt-2">
            {article.sectionTwoTitle}
          </h2>

          <ul className="flex flex-col gap-3">
            {article.takeaways.map((item) => (
              <li
                key={item.num}
                className="border border-white/25 rounded-[3px] p-4 sm:p-5 text-sm leading-[1.65] text-[#CFD9E4]"
              >
                <strong className="block font-medium text-white mb-1.5">
                  {item.num} &mdash; {item.title}
                </strong>
                {item.detail}
              </li>
            ))}
          </ul>

          <hr className="border-white/20 mt-2" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-[26px] text-white">
                Euclidean Capital Research Desk
              </p>
              <p className="text-[13px] text-[#AEBDCD] mt-0.5">
                Inquiries: {FIRM_INFO.researchEmail} &middot; Verified reference{' '}
                {article.referenceId}
              </p>
            </div>
            <ActionButton to="/contact#inquiry" variant="light">
              Request access
            </ActionButton>
          </div>

          <div className="border border-white/25 rounded-[3px] p-5 text-[13px] leading-[1.65] text-[#AEBDCD]">
            <strong className="block font-medium tracking-[0.08em] uppercase text-white mb-2 text-xs">
              Mandatory statutory regulatory notice
            </strong>
            FAIS notice: this commentary is published for informational purposes only and does
            not constitute financial or investment advice. {FIRM_INFO.legalName} is an
            authorised Juristic Representative operating under an approved Category II
            Financial Services Provider licence. All institutional investors should seek
            independent fiduciary and legal counsel before executing capital repositioning.
          </div>
        </article>
      </div>
    </section>
  );
}
