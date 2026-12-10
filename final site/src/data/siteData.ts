export interface BriefingArticle {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  readTime: string;
  deskLabel: string;
  referenceId: string;
  pagesLabel: string;
  tags: string[];
  leadParagraph: string;
  sectionOneTitle: string;
  sectionOneBody: string[];
  pullQuote: string;
  pullQuoteCite: string;
  sectionTwoTitle: string;
  takeaways: { num: string; title: string; detail: string }[];
  featuredOnHome?: boolean;
}

export const FIRM_INFO = {
  legalName: 'Euclidean Capital (Pty) Ltd',
  shortName: 'Euclidean Capital',
  addressLines: [
    '4th Floor, The Ridge', '1 Discovery Place, Sandhurst', 'Sandton',
    'Gauteng, 2196',
    'South Africa',
  ],
  phones: [
    { display: '+27 64 686 6741', href: 'tel:+27646866741' },
    { display: '+27 71 443 5132', href: 'tel:+27714435132' },
  ],
  email: 'info@euclideancapital.co.za',
  researchEmail: 'research@euclideancapital.co.za',
  developerCredit: 'Developed by YaYa Developments',
  year: '2026',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Investment Strategies', to: '/approach' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export const FRAMEWORK_PILLARS = [
  {
    id: 'alpha',
    title: 'Research-Driven Alpha',
    description:
      'Maximizing stakeholder capital by utilizing proprietary research driven investment methodologies developed by our founders.',
  },
  {
    id: 'style',
    title: 'Style-Agnostic Execution',
    description:
      'Pragmatic exploitation of market and business inefficiencies to maximise capital. Exploiting information asymmetry by applying our intersectional research process to generate the most optimal value.',
  },
  // {
  //   id: 'dual',
  //   title: 'Dual-Arena Coverage',
  //   description:
  //     'Unified fiduciary governance across listed liquid equities and high-conviction unlisted private enterprises to capture distinct liquidity premiums.',
  // },
  {
    id: 'pedigree',
    title: 'Executive Pedigree',
    description:
      'Euclidean is led by experienced professionals with extensive tenure Across the worlds leading investment finance and financial data institutions',
  },
];

export const HOME_STRATEGIES = [
  {
    id: 'public-securities',
    title: 'Public Securities Strategy',
    summary:
      'Bi-directional long/short and core equity mandates engineered to preserve capital during systemic liquidity contractions while harvesting upside dispersion across African equity exchanges.',
    bullets: [
      {
        lead: 'Clean slate portfolio construction ',
        // body: 'Active management of beta exposure through drawdown hedging protocols.',
      },
      {
        lead: 'Primarily aimed at Long Term Capital Growth',
        // body: 'Governance risk and balance-sheet inflation eliminated before allocation.',
      },
    ],
    ctaLabel: 'Request strategy pack',
    ctaTo: '/contact#inquiry',
  },
  {
    id: 'unlisted-capital',
    title: 'Our Hedge Fund Strategy',
    summary:
      'Our long only strategy paired with our best short investment ideas. The short investment ideas are aimed at protecting the portfolio and when relevant ,generating incremental alpha to give an investor equity like returns without the associated equity risk.',
    bullets: [
      {
        lead: 'Maximum gross exposure of 200% ',
        // body: 'Maximum gross exposure of 200% ',
      },
      {
        lead: 'Aims not to participate in market drawdowns',
        // body: 'Contracted recurring revenue anchored in essential industrial and commercial value chains.',
      },
    ],
    ctaLabel: 'Inquire re co-investments',
    ctaTo: '/contact#inquiry',
  },
];

export const PEDIGREE_FIRMS = [
  { id: 'sp-global', name: 'S&P Global', role: 'Market Intelligence' },
  { id: 'bloomberg', name: 'Bloomberg', role: 'Economics Research' },
  { id: 'coronation', name: 'Coronation', role: 'Fund Managers' },
  { id: 'steyn', name: 'Steyn Capital', role: 'Hedge Fund Division' },
];

export const TEAM_MEMBERS = [
  {
    name: 'Sibo Khumalo',
    role: 'Chief Executive Officer & Chief Investment Officer',
    imageKey: 'sibo' as const,
  },
  {
    name: 'Langa Malimela',
    role: 'Chief Research Officer',
    imageKey: 'langa' as const,
  },
  {
    name: 'Bryan Shuping',
    role: 'Executive Chairman',
    imageKey: 'bryan' as const,
  },
];

export const DUAL_ARENAS = [
  {
    id: 'listed',
    title: 'Listed Securities & Public Equities',
    summary:
      'Active long/short with structural research on South African and regional equities, allocating to divergent sectors and the specific catalysts within them.',
    capabilities: [
      { heading: 'Systematic risk parity', detail: 'Macro factor exposure' },
      { heading: 'Tactical alpha', detail: 'Long/short discretion' },
      { heading: 'Macroeconomic bottom-up', detail: 'Earnings quality focus' },
      { heading: 'Concentrated beta', detail: 'Country risk allocation' },
    ],
    rules: [
      'Systematic · Discretionary · Multi-horizon',
      'Listed process · Deep fundamental review',
    ],
    ctaLabel: 'Request strategy details',
  },
  {
    id: 'private',
    title: 'Private Companies & Unlisted Capital',
    summary:
      'Direct deployment into non-correlated, cash-generative private enterprises and strategic infrastructure, with governance at the board table and transformational value creation built in.',
    capabilities: [
      { heading: 'Structured private equity', detail: 'Control and governance' },
      { heading: 'Inflation-protected real assets', detail: 'Essential cash flow' },
      { heading: 'B-BBEE value realisation', detail: 'Transformation credentials' },
      { heading: 'Direct board governance', detail: 'Active stewardship' },
    ],
    rules: [
      'Control · Governance · Value creation',
      'Direct ownership · Private market access',
    ],
    ctaLabel: 'Request private market analysis',
  },
];

export const BRIEFINGS: BriefingArticle[] = [
  {
    slug: 'global-trade-fragmentation-sa-equity-valuations',
    category: 'Geoeconomics',
    date: '20 Oct 2026',
    title: 'Global Trade Fragmentation, US Tariff Shifts, and SA Equity Valuations',
    excerpt:
      'Evaluating the structural impact of Western near-shoring and BRICS+ bilateral settlement arrangements on domestic raw material exporters and trade balance dynamics.',
    author: 'Langa Malimela',
    authorRole: 'Chief Research Officer',
    readTime: '4 min read',
    deskLabel: 'Euclidean Capital Research · October 2026',
    referenceId: '#EC-2026-881',
    pagesLabel: 'Institutional research report · 24 pages',
    tags: ['Geopolitical outlook', 'October 2026'],
    leadParagraph:
      'The acceleration of regional industrial policies across North America and Europe represents a structural break from three decades of frictionless just-in-time logistics. For Southern African allocators, the dislocation between generalised emerging market risk premia and resilient domestic export cash flows is creating asymmetric entry points across select JSE-listed platforms.',
    sectionOneTitle: 'I. Structural decoupling and emerging market supply chains',
    sectionOneBody: [
      'As Western supply chains realign around strategic mineral security and friend-shoring protocols, bilateral settlement channels and corridor infrastructure across Southern Africa have gained disproportionate pricing power. Traditional consensus models continue to apply uniform emerging market discount rates, overlooking balance-sheet resilience among exporters anchored in scarce industrial inputs.',
      'Forensic screening of working capital cycles and foreign-currency revenue pass-through indicates that defensive industrial exporters and integrated logistics operators are compounding intrinsic value well ahead of market-implied multiples.',
    ],
    pullQuote:
      'Market efficiency assumes stable capital flows. Fragmentation invalidates both the transmission mechanism and the timing of the dislocation.',
    pullQuoteCite: 'Euclidean Capital Research Desk',
    sectionTwoTitle: 'II. Key refined institutional takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Asymmetric duration exposure',
        detail:
          'Long-dated real infrastructure and export-linked industrial platforms trade at wide valuation discounts to historical mid-cycle EV/EBITDA multiples despite structurally insulated demand.',
      },
      {
        num: '02',
        title: 'Forensic balance sheet de-risking',
        detail:
          'Enterprises carrying unhedged foreign-currency liabilities face heightened refinancing friction, whereas domestic-cost, hard-currency earners expand free-cash-flow margins.',
      },
      {
        num: '03',
        title: 'Actionable portfolio orientation',
        detail:
          'Maintain style-agnostic flexibility across liquidity horizons, pairing selective JSE export leaders with contracted domestic infrastructure cash flows.',
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'sovereign-debt-restructuring-frontier-markets',
    category: 'Sub-Saharan Africa',
    date: '12 Oct 2026',
    title: 'Sovereign Debt Restructuring Dynamics in Frontier Markets',
    excerpt:
      'G-20 Common Framework bottlenecks, local-currency yield volatility and asymmetric debt-for-growth opportunities for long-term institutional allocators.',
    author: 'Langa Malimela',
    authorRole: 'Chief Research Officer',
    readTime: '4 min read',
    deskLabel: 'Euclidean Capital Research · October 2026',
    referenceId: '#EC-2026-874',
    pagesLabel: 'Sovereign intelligence note · 18 pages',
    tags: ['Sub-Saharan Africa', 'Sovereign risk'],
    leadParagraph:
      'Multi-creditor coordination delays under the G-20 Common Framework have reshaped sovereign restructuring timelines across Sub-Saharan Africa. Understanding how domestic pension liquidity absorbs local-currency issuance during external workouts is essential for pricing cross-asset credit and equity risk premia.',
    sectionOneTitle: 'I. Bilateral creditor dispersion and domestic curve steepening',
    sectionOneBody: [
      'Divergent seniority assumptions between official bilateral lenders, commercial Eurobond holders, and multilateral institutions have extended negotiation durations. Consequently, domestic banking systems and local institutional balance sheets carry heightened sovereign duration exposure.',
      'Our sovereign intelligence model separates temporary liquidity air-pockets from genuine fiscal solvency inflection points, allowing portfolios to avoid forced-selling cascades while positioning ahead of IMF programme disbursements.',
    ],
    pullQuote:
      'In frontier debt workouts, liquidity timing dominates headline debt-to-GDP ratios when pricing equity and local-bond recovery curves.',
    pullQuoteCite: 'Euclidean Capital Sovereign Desk',
    sectionTwoTitle: 'II. Key institutional allocation principles',
    takeaways: [
      {
        num: '01',
        title: 'Local-currency versus Eurobond divergence',
        detail:
          'Monitor domestic treasury auction bid-to-cover ratios as an early leading indicator of currency stability prior to external restructuring milestones.',
      },
      {
        num: '02',
        title: 'Banking sector transmission buffers',
        detail:
          'Evaluate tier-one capital adequacy under stressed sovereign mark-to-market haircuts before allocating to regional financial equities.',
      },
      {
        num: '03',
        title: 'Fiscal reform catalysts',
        detail:
          'Prioritise sovereigns pairing tariff rationalisation and state-enterprise restructuring with credible primary surplus trajectories.',
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'style-agnostic-execution-high-return-dispersion',
    category: 'Listed Equities',
    date: '5 Oct 2026',
    title: 'Style-Agnostic Execution in High Return Dispersion',
    excerpt:
      'Why dogmatic adherence to conventional value or momentum factors leads to persistent benchmark underperformance during cyclical inflection regimes.',
    author: 'Sibo Khumalo',
    authorRole: 'Chief Executive Officer & CIO',
    readTime: '3 min read',
    deskLabel: 'Euclidean Capital Research · October 2026',
    referenceId: '#EC-2026-869',
    pagesLabel: 'Portfolio construction paper · 14 pages',
    tags: ['Listed Equities', 'Factor allocation'],
    leadParagraph:
      'Static style mandates force portfolio managers to hold deteriorating balance sheets in the name of value discipline or overpay for crowded duration in momentum regimes. When real-rate expectations shift abruptly, intra-market dispersion rewards mandates able to rotate across factor regimes without institutional friction.',
    sectionOneTitle: 'I. Decomposing multi-horizon return drivers',
    sectionOneBody: [
      'South African equity benchmarks exhibit pronounced sector concentration and episodic liquidity cliffs. A rigid factor box amplifies tracking error precisely when macro policy and commodity terms of trade pivot.',
      'By sizing every position to its underlying evidence horizon—tactical, fundamental, or structural—our desk preserves capital during drawdowns while compounding across idiosyncratic company catalysts.',
    ],
    pullQuote:
      'Style purity is a marketing convenience for asset gatherers; dispassionate capital stewardship demands fidelity to intrinsic cash flows across regimes.',
    pullQuoteCite: 'Euclidean Capital Investment Committee',
    sectionTwoTitle: 'II. Execution discipline takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Horizon-matched position sizing',
        detail:
          'Separate short-term catalyst trades from multi-year compounding mandates so tactical noise never forces premature exits from structural winners.',
      },
      {
        num: '02',
        title: 'Factor neutrality during regime shifts',
        detail:
          'Quantify unintended macro beta and currency sensitivity at the portfolio level before adding single-stock conviction.',
      },
      {
        num: '03',
        title: 'Discretionary cash optionality',
        detail:
          'Hold liquidity buffers deliberately during stretched valuation regimes to deploy decisively into forced market dislocations.',
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: 'critical-minerals-geopolitical-realignment',
    category: 'Geopolitics',
    date: '28 Sep 2026',
    title: 'Critical Minerals and Geopolitical Realignment',
    excerpt:
      'The impact of Western and Asian resource competition on African mining equity valuations and downstream beneficiation policy frameworks.',
    author: 'Langa Malimela',
    authorRole: 'Chief Research Officer',
    readTime: '3 min read',
    deskLabel: 'Euclidean Capital Research · September 2026',
    referenceId: '#EC-2026-852',
    pagesLabel: 'Policy archive note · 16 pages',
    tags: ['Geopolitics', 'Commodities'],
    leadParagraph:
      'Strategic competition over manganese, platinum group metals, copper, and rare-earth processing corridors is transforming resource nationalism from a headline risk into a structured capital-allocation framework across Southern and Central Africa.',
    sectionOneTitle: 'I. Downstream beneficiation and off-take security',
    sectionOneBody: [
      'Host governments increasingly condition mining license renewals and rail-port access on domestic processing commitments. Producers with secured power, low-cost quartile positioning, and diversified off-take agreements command widening valuation premia.',
      'We evaluate extractive equities not merely on spot commodity beta, but on infrastructure control, community licence durability, and capital-expenditure discipline.',
    ],
    pullQuote:
      'Resource sovereignty now determines equity multiples as decisively as ore-grade curves.',
    pullQuoteCite: 'Euclidean Capital Research Desk',
    sectionTwoTitle: 'II. Sector positioning takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Logistics bottlenecks as moats',
        detail:
          'Operators holding private rail-spur or dedicated port capacity capture superior realised margins regardless of benchmark price volatility.',
      },
      {
        num: '02',
        title: 'Energy self-sufficiency',
        detail:
          'Captive renewable generation has shifted from ESG optionality to a core operational margin shield.',
      },
      {
        num: '03',
        title: 'Contracted off-take structures',
        detail:
          'Prepayment and strategic equity partnerships de-risk expansion capex during tight global credit cycles.',
      },
    ],
  },
  {
    slug: 'forensic-balance-sheet-scrutiny-inflationary-environments',
    category: 'Listed Equities',
    date: '14 Sep 2026',
    title: 'Forensic Balance Sheet Scrutiny in Inflationary Environments',
    excerpt:
      'Detecting cash-flow distortion and inventory bloating in consumer goods stocks through rigorous restatements of capitalised lease commitments.',
    author: 'Sibo Khumalo',
    authorRole: 'Chief Executive Officer & CIO',
    readTime: '5 min read',
    deskLabel: 'Euclidean Capital Research · September 2026',
    referenceId: '#EC-2026-841',
    pagesLabel: 'Forensic accounting brief · 20 pages',
    tags: ['Listed Equities', 'Forensic audit'],
    leadParagraph:
      'Elevated input inflation flatters nominal revenue lines while masking deteriorating unit economics and working-capital strain. Forensic restatement of lease obligations, supplier financing, and inventory ageing separates genuine pricing power from accounting illusions.',
    sectionOneTitle: 'I. Cash conversion reality vs headline EBITDA',
    sectionOneBody: [
      'Across consumer retail and industrial distribution, aggressive capitalisation of software, store fit-outs, and right-of-use lease modifications can overstate sustainable operating cash flow by double-digit percentages.',
      'Our pre-allocation forensic screen rebuilds cash conversion from first principles, penalising companies whose dividend coverage relies on short-term working capital facilities.',
    ],
    pullQuote:
      'Headline EBITDA can be sculpted by accounting elections; free cash flow after maintenance capex and lease principal cannot.',
    pullQuoteCite: 'Euclidean Capital Forensic Desk',
    sectionTwoTitle: 'II. Forensic screening takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Inventory-to-payable divergence',
        detail:
          'Rapid inventory growth paired with stretched trade payables signals demand deceleration ahead of formal profit warnings.',
      },
      {
        num: '02',
        title: 'Lease-adjusted leverage',
        detail:
          'Restate net debt to include full economic lease commitments when stress-testing interest coverage under higher-for-longer rates.',
      },
      {
        num: '03',
        title: 'Pricing power verification',
        detail:
          'Cross-check gross margin stability against volume trends to distinguish structural brand strength from temporary pass-through inflation.',
      },
    ],
  },
  {
    slug: 'currency-volatility-cross-border-capital-flows',
    category: 'Sub-Saharan Africa',
    date: '2 Sep 2026',
    title: 'Currency Volatility and Cross-Border Capital Flows',
    excerpt:
      'Managing foreign exchange liquidity risks when investing in pan-African equity markets and evaluating central bank swap channel mechanisms.',
    author: 'Langa Malimela',
    authorRole: 'Chief Research Officer',
    readTime: '4 min read',
    deskLabel: 'Euclidean Capital Research · September 2026',
    referenceId: '#EC-2026-835',
    pagesLabel: 'Macro FX brief · 15 pages',
    tags: ['Sub-Saharan Africa', 'Macro FX'],
    leadParagraph:
      'Hard-currency repatriation queues and dual exchange-rate regimes can erode nominal local equity gains overnight. Institutional capital deployment across African markets requires integrating central bank reserve adequacy and FX clearing mechanics directly into position sizing.',
    sectionOneTitle: 'I. Repatriation liquidity as a primary risk factor',
    sectionOneBody: [
      'Traditional valuation frameworks assume frictionless currency conversion at quoted interbank rates. In practice, parallel-market spreads and central bank auction backlogs alter the true cost of capital.',
      'We track monthly import-cover ratios, remittance inflows, and sovereign swap maturities to price repatriation certainty alongside underlying enterprise quality.',
    ],
    pullQuote:
      'An attractive local-currency multiple offers little protection if capital cannot clear the foreign exchange window.',
    pullQuoteCite: 'Euclidean Capital Macro FX Desk',
    sectionTwoTitle: 'II. Cross-border execution takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Natural hard-currency revenue hedges',
        detail:
          'Favour issuers earning dollar or euro export receipts that self-fund imported input and debt obligations.',
      },
      {
        num: '02',
        title: 'Central bank orthodoxy signals',
        detail:
          'Positive real policy rates and unified FX windows consistently precede sustained foreign portfolio inflows.',
      },
      {
        num: '03',
        title: 'Dynamic liquidity haircuts',
        detail:
          'Apply explicit exit-window liquidity adjustments to target weights in shallow regional exchanges.',
      },
    ],
  },
  {
    slug: 'active-capital-mid-market-south-african-enterprises',
    category: 'Private Markets',
    date: '20 Sep 2026',
    title: 'Active Capital in Mid-Market South African Enterprises',
    excerpt:
      'A case study on operational capital deployment in unlisted commercial real assets, governance restructuring and working capital optimisation.',
    author: 'Bryan Shuping',
    authorRole: 'Executive Chairman',
    readTime: '5 min read',
    deskLabel: 'Euclidean Capital Private Markets · September 2026',
    referenceId: '#EC-2026-848',
    pagesLabel: 'Case note 12 · 22 pages',
    tags: ['Private Markets', 'Real Assets'],
    leadParagraph:
      'Mid-market South African industrial and commercial businesses frequently possess defensible customer relationships yet remain constrained by fragmented governance and suboptimal capital structures. Active board-level stewardship unlocks measurable cash yield expansion without relying on financial leverage.',
    sectionOneTitle: 'I. Governance stewardship and contracted cash flows',
    sectionOneBody: [
      'In unlisted capital deployment, alignment between institutional capital providers and operational founders begins with transparent reporting cadences, disciplined capex gating, and procurement credential optimisation.',
      'By embedding institutional financial controls and B-BBEE ownership alignment from inception, mid-market real assets convert operational resilience into predictable inflation-linked distributions.',
    ],
    pullQuote:
      'In private markets, governance is not an administrative overlay—it is the primary engine of compounding yield.',
    pullQuoteCite: 'Euclidean Capital Private Markets',
    sectionTwoTitle: 'II. Private capital execution takeaways',
    takeaways: [
      {
        num: '01',
        title: 'Board-level capital allocation discipline',
        detail:
          'Establish quarterly return-on-invested-capital thresholds before approving capacity expansions or bolt-on acquisitions.',
      },
      {
        num: '02',
        title: 'Contracted inflation escalation',
        detail:
          'Structure industrial and real-asset leases with CPI-linked escalations to defend real investor purchasing power.',
      },
      {
        num: '03',
        title: 'Transformation-aligned growth',
        detail:
          'Leverage verified B-BBEE ownership credentials to win multi-year tier-one corporate and public-sector supply contracts.',
      },
    ],
  },
];

export const REGULATORY_FAQS = [
  {
    id: 'fsca',
    num: '01',
    title: 'FSCA statutory disclosure & licensing credentials',
    badge: 'Category II FSP juristic rep',
    summary:
      'Euclidean Capital (Pty) Ltd is an authorised Juristic Representative operating under an approved Category II Financial Services Provider (FSP) licence regulated by the Financial Sector Conduct Authority (FSCA) of South Africa in terms of the Financial Advisory and Intermediary Services Act, 37 of 2002 (FAIS).',
    details: [
      'Mandate scope covers discretionary institutional portfolio management across listed public securities and structured unlisted private capital vehicles for qualified institutional and wholesale counterparties.',
      'Full licence verification, key individual appointments, and statutory compliance officer contact details are maintained at our Sandton registered office and available on written request prior to mandate onboarding.',
    ],
  },
  {
    id: 'fais',
    num: '02',
    title: 'FAIS general disclaimer & institutional notice',
    badge: 'Non-institutional viewers',
    summary:
      'All research briefings, strategy summaries, and commentary published on this website are provided strictly for informational and institutional discussion purposes and do not constitute financial, investment, tax, or legal advice.',
    details: [
      'Nothing contained herein constitutes a solicitation, recommendation, or offer to buy or sell any security or financial product in any jurisdiction where such distribution would be unlawful.',
      'Past performance is not indicative of future results. Institutional allocators should consult independent fiduciary, legal, and tax advisors before executing any capital commitment.',
    ],
  },
  {
    id: 'popia',
    num: '03',
    title: 'POPIA privacy, data governance & cookie framework',
    badge: 'Institutional view',
    summary:
      'Euclidean Capital (Pty) Ltd processes personal and corporate inquiry information strictly in compliance with the Protection of Personal Information Act, 4 of 2013 (POPIA).',
    details: [
      'Personal information submitted via our investor inquiry gateway is collected solely to evaluate mandate requests, perform statutory FICA/KYC onboarding checks, and communicate with authorised representatives.',
      'We do not sell, rent, or distribute personal data to third-party marketers. Data subjects may request access, correction, or deletion of personal records through our Information Officer at contact@euclideancapital.co.za.',
    ],
  },
  {
    id: 'paia',
    num: '04',
    title: 'PAIA section 51 compliance manual',
    badge: 'Access to information',
    summary:
      'In accordance with Section 51 of the Promotion of Access to Information Act, 2 of 2000 (PAIA), Euclidean Capital maintains a formal Information Manual detailing procedures to request access to statutory and operational records.',
    details: [
      'Requests for records held by Euclidean Capital (Pty) Ltd must be submitted on the prescribed form to the designated Information Officer at 1 Discovery Place, Sandton, Johannesburg, 2196, or electronically via email.',
      'Access requests are evaluated against statutory commercial confidentiality, client fiduciary privilege, and POPIA third-party protection safeguards.',
    ],
  },
  {
    id: 'coi',
    num: '05',
    title: 'Conflict of interest (COI) management policy',
    badge: 'Strict separation of interest',
    summary:
      'Pursuant to the FAIS General Code of Conduct (Board Notice 80 of 2003, as amended), Euclidean Capital enforces a strict Conflict of Interest Management Policy designed to prioritise client fiduciary interests above proprietary or personal incentives.',
    details: [
      'All partners, analysts, and key individuals are subject to pre-trade personal account dealing clearances, restricted list controls, and mandatory disclosure of any external directorships or financial interests.',
      'Euclidean Capital operates free from third-party product distribution commissions, soft-dollar inducements, or conflicted asset-gathering structures.',
    ],
  },
  {
    id: 'complaints',
    num: '06',
    title: 'Complaints resolution & treating customers fairly (TCF)',
    badge: 'FAIS Ombud escalation',
    summary:
      'Euclidean Capital is committed to the Treating Customers Fairly (TCF) regulatory framework and maintains a documented, transparent internal complaints resolution procedure.',
    details: [
      'Formal complaints may be submitted in writing to contact@euclideancapital.co.za and will be acknowledged within 48 business hours with an assigned compliance reference and resolution timeline.',
      'If a complaint is not resolved to the complainant’s satisfaction within six weeks, the matter may be referred directly to the Office of the Ombud for Financial Services Providers (FAIS Ombud), PO Box 41, Menlyn Park, 0063.',
    ],
  },
];
