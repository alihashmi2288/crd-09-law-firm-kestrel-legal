export type PracticeAreaId =
  | 'corporate-ma'
  | 'commercial-litigation'
  | 'real-estate'
  | 'ip-technology'
  | 'employment'
  | 'private-wealth';

export type PracticeArea = {
  id: PracticeAreaId;
  index: string;
  name: string;
  shortName: string;
  leadPartner: string;
  summary: string;
  mandate: string;
  metrics: {
    label: string;
    value: string;
  }[];
  capabilities: string[];
  representativeMatter: string;
};

export type MatterRecord = {
  id: string;
  year: string;
  matter: string;
  sector: string;
  practice: PracticeAreaId;
  practiceLabel: string;
  value: string;
  outcome: string;
  forum: string;
};

export type Partner = {
  id: string;
  name: string;
  initials: string;
  title: string;
  practice: PracticeAreaId;
  practiceLabel: string;
  barAdmissions: string;
  education: string;
  email: string;
  phone: string;
  summary: string;
  expandedBio: string[];
  selectedHonors: string[];
};

export type Endorsement = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  matterType: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FIRM_METRICS = [
  {
    value: '$4.2B+',
    label: 'Transactions Advised',
    detail: 'Cross-border M&A, buyouts, and recapitalizations since 2016',
  },
  {
    value: '38',
    label: 'Partners',
    detail: 'Senior trial lawyers and corporate deal counsel in Chicago',
  },
  {
    value: '94%',
    label: 'Dispute Resolution',
    detail: 'Matters favorably resolved prior to post-trial judgment',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corporate-ma',
    index: '01',
    name: 'Corporate & M&A',
    shortName: 'Corporate & M&A',
    leadPartner: 'Catherine Halvorsen',
    summary:
      'Disciplined buy-side and sell-side counsel for middle-market private equity sponsors, industrial strategics, and founder-led enterprises.',
    mandate:
      'From letter-of-intent structuring through closing mechanics and post-closing governance, our deal teams run tight timetables without delegating critical negotiation points.',
    metrics: [
      { label: 'Closed Deal Volume (5Y)', value: '$2.9B' },
      { label: 'Average Partner Tenure', value: '17 yrs' },
      { label: 'Repeat Sponsor Rate', value: '86%' },
    ],
    capabilities: [
      'Stock and asset acquisitions, carve-outs, and joint ventures',
      'Private equity platform add-ons and minority growth investments',
      'Fiduciary duty counseling for independent board committees',
      'Debt financing, senior credit facilities, and recapitalizations',
    ],
    representativeMatter:
      'Represented Northgate Precision Holdings in its $415M cross-border divestiture of three aerospace tooling divisions to a Zurich-listed industrial group.',
  },
  {
    id: 'commercial-litigation',
    index: '02',
    name: 'Commercial Litigation',
    shortName: 'Litigation',
    leadPartner: 'David Okafor',
    summary:
      'Trial-ready advocacy in high-stakes contract, shareholder, trade secret, and post-acquisition disputes across state, federal, and appellate dockets.',
    mandate:
      'Every matter is staffed from day one as though it will reach a jury. That rigor drives early dispositive motions, disciplined discovery budgets, and decisive leverage at the negotiating table.',
    metrics: [
      { label: 'Federal & State Trials', value: '140+' },
      { label: 'Dispositive Win Rate', value: '91%' },
      { label: 'Aggregate Exposure Defended', value: '$1.8B' },
    ],
    capabilities: [
      'Post-closing earnout, working capital, and R&W indemnity disputes',
      'Shareholder derivative actions and fiduciary litigation',
      'Emergency TROs, preliminary injunctions, and trade secret defense',
      'Domestic and international commercial arbitration (AAA, ICC, JAMS)',
    ],
    representativeMatter:
      'Secured complete summary judgment dismissal of a $128M breach-of-fiduciary-duty claim in the Northern District of Illinois for a Midwest manufacturing board.',
  },
  {
    id: 'real-estate',
    index: '03',
    name: 'Real Estate & Infrastructure',
    shortName: 'Real Estate',
    leadPartner: 'Margaret Kowalski',
    summary:
      'Transactional counsel for institutional developers, REITs, lenders, and logistics operators executing complex urban and corridor assets.',
    mandate:
      'We navigate zoning entitlements, TIF financing, ground leases, and multi-tiered capital stacks across Chicago, the Great Lakes logistics belt, and national portfolios.',
    metrics: [
      { label: 'Square Footage Closed', value: '19.4M' },
      { label: 'Construction Financings', value: '$1.1B' },
      { label: 'Active Institutional Funds', value: '24' },
    ],
    capabilities: [
      'Commercial acquisitions, dispositions, and portfolio roll-ups',
      'Joint venture equity waterfalls and preferred equity agreements',
      'Industrial cold-storage, data center, and adaptive-reuse leases',
      'Construction lending, mezzanine debt, and workout restructurings',
    ],
    representativeMatter:
      'Structured a $238M joint venture acquisition and phased redevelopment of a 1.6M sq. ft. rail-adjacent logistics campus in Joliet, Illinois.',
  },
  {
    id: 'ip-technology',
    index: '04',
    name: 'IP & Technology',
    shortName: 'IP & Tech',
    leadPartner: 'Rajesh Patel',
    summary:
      'Strategic protection, commercial licensing, and litigation defense for software platforms, industrial patents, data assets, and life sciences portfolios.',
    mandate:
      'Technology value lives in enforceable rights and clean chains of title. We advise engineering-led companies on commercial contracting, AI governance, and IP diligence prior to institutional exits.',
    metrics: [
      { label: 'Patents & Portfolios Audited', value: '620+' },
      { label: 'Commercial SaaS Deals', value: '340+' },
      { label: 'IP Disputes Resolved', value: '96%' },
    ],
    capabilities: [
      'Enterprise SaaS, API, and OEM licensing negotiations',
      'M&A intellectual property diligence and chain-of-title remediation',
      'Data privacy compliance, cyber incident response, and AI vendor terms',
      'Lanham Act, copyright, and patent infringement defense',
    ],
    representativeMatter:
      'Negotiated global licensing and joint-development rights valued at $92M for a Chicago medical imaging software provider entering European hospital networks.',
  },
  {
    id: 'employment',
    index: '05',
    name: 'Employment Advisory',
    shortName: 'Employment',
    leadPartner: 'Elena Morales',
    summary:
      'Board-level executive compensation, restrictive covenant enforcement, labor relations, and workplace investigation counsel for multi-state employers.',
    mandate:
      'We pair preventive policy architecture with rapid courtroom response when key executives depart or sensitive internal audits require privileged, defensible fact-finding.',
    metrics: [
      { label: 'Executive Agreements', value: '480+' },
      { label: 'Multi-State Audits Led', value: '95+' },
      { label: 'Non-Compete Injunctions', value: '42' },
    ],
    capabilities: [
      'C-suite employment, equity rollover, and severance packages',
      'Privileged internal investigations and whistleblower response',
      'Non-solicitation, confidentiality, and trade secret enforcement',
      'BIPA, Illinois Pay Transparency, and wage-and-hour class defense',
    ],
    representativeMatter:
      'Obtained an expedited preliminary injunction enforcing post-employment confidentiality covenants across four competing sales territories in under 19 days.',
  },
  {
    id: 'private-wealth',
    index: '06',
    name: 'Private Wealth',
    shortName: 'Private Wealth',
    leadPartner: 'Thomas Gallagher',
    summary:
      'Intergenerational estate architecture, closely held business succession, and fiduciary dispute counsel for principals and single-family offices.',
    mandate:
      'When personal balance sheets are intertwined with operating companies, succession demands coordinated corporate, tax, and trust planning built to endure across market cycles.',
    metrics: [
      { label: 'Estate Assets Structured', value: '$3.4B' },
      { label: 'Family Offices Advised', value: '52' },
      { label: 'Avg. Client Relationship', value: '14 yrs' },
    ],
    capabilities: [
      'Pre-liquidity trust structuring (GRATs, SLATs, IDGTs, charitable trusts)',
      'Governance charters and buy-sell agreements for family enterprises',
      'Probate, trust administration, and fiduciary accounting litigation',
      'Private foundation formation and cross-border asset coordination',
    ],
    representativeMatter:
      'Designed a multi-generational recapitalization and governance trust transferring a third-generation Great Lakes distribution group valued at $290M.',
  },
];

export const REPRESENTATIVE_MATTERS: MatterRecord[] = [
  {
    id: 'm-01',
    year: '2026',
    matter: 'Northgate Precision Holdings — Cross-Border Divestiture',
    sector: 'Aerospace & Defense',
    practice: 'corporate-ma',
    practiceLabel: 'Corporate & M&A',
    value: '$415M',
    outcome: 'Closed on schedule',
    forum: 'Chicago / Zurich',
  },
  {
    id: 'm-02',
    year: '2025',
    matter: 'Midwest Valve & Foundry — Shareholder Fiduciary Defense',
    sector: 'Industrial Mfg.',
    practice: 'commercial-litigation',
    practiceLabel: 'Litigation',
    value: '$128M',
    outcome: 'Summary judgment granted',
    forum: 'N.D. Ill.',
  },
  {
    id: 'm-03',
    year: '2025',
    matter: 'Heartland Rail Logistics — Intermodal Campus JV',
    sector: 'Infrastructure',
    practice: 'real-estate',
    practiceLabel: 'Real Estate',
    value: '$238M',
    outcome: 'Closed & entitled',
    forum: 'Will County, IL',
  },
  {
    id: 'm-04',
    year: '2025',
    matter: 'Clearline Diagnostics — EU Hospital Software Licensing',
    sector: 'Healthcare Tech',
    practice: 'ip-technology',
    practiceLabel: 'IP & Tech',
    value: '$92M',
    outcome: 'Executed multi-year',
    forum: 'Chicago / Munich',
  },
  {
    id: 'm-05',
    year: '2024',
    matter: 'Alderbrook Capital — Platform Acquisition & Add-Ons (4x)',
    sector: 'Private Equity',
    practice: 'corporate-ma',
    practiceLabel: 'Corporate & M&A',
    value: '$310M',
    outcome: 'Closed (4 tranches)',
    forum: 'Delaware / IL',
  },
  {
    id: 'm-06',
    year: '2024',
    matter: 'Great Lakes Distribution Group — Generational Succession',
    sector: 'Private Wealth',
    practice: 'private-wealth',
    practiceLabel: 'Private Wealth',
    value: '$290M',
    outcome: 'Governance ratified',
    forum: 'Cook County, IL',
  },
  {
    id: 'm-07',
    year: '2024',
    matter: 'Harborview Cold Storage — Post-Closing Earnout Arbitration',
    sector: 'Cold-Chain Logistics',
    practice: 'commercial-litigation',
    practiceLabel: 'Litigation',
    value: '$64M',
    outcome: 'Award for claimant (98%)',
    forum: 'AAA Commercial',
  },
  {
    id: 'm-08',
    year: '2023',
    matter: 'Veridian Foods — Multi-State Executive Covenant Injunction',
    sector: 'Consumer Goods',
    practice: 'employment',
    practiceLabel: 'Employment',
    value: 'Undisclosed',
    outcome: 'Injunction entered (19 days)',
    forum: 'Chancery Div., IL',
  },
];

export const PARTNERS: Partner[] = [
  {
    id: 'catherine-halvorsen',
    name: 'Catherine Halvorsen',
    initials: 'CH',
    title: 'Managing Partner, Corporate & M&A',
    practice: 'corporate-ma',
    practiceLabel: 'Corporate & M&A',
    barAdmissions: 'Illinois, Delaware, New York',
    education: 'J.D., University of Chicago Law School',
    email: 'c.halvorsen@kestrellegal.example',
    phone: '(312) 555-0142',
    summary:
      'Advises private equity sponsors and industrial boards on leveraged buyouts, divestitures, and complex cross-border acquisitions.',
    expandedBio: [
      'Catherine founded Kestrel Legal’s Chicago corporate practice after fourteen years representing institutional sponsors and Fortune 500 boards on mid- to upper-market transactions.',
      'She routinely serves as outside general counsel to family-owned manufacturing groups preparing for institutional recapitalizations, focusing on clean risk allocation, indemnity caps, and post-closing governance.',
    ],
    selectedHonors: [
      'Chambers USA — Corporate/M&A (Illinois), Band 1',
      'Leading Lawyers — Mergers & Acquisitions (2020–2026)',
    ],
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    initials: 'DO',
    title: 'Chair, Commercial Litigation',
    practice: 'commercial-litigation',
    practiceLabel: 'Commercial Litigation',
    barAdmissions: 'Illinois, Seventh Circuit, U.S. Supreme Court',
    education: 'J.D., Northwestern Pritzker School of Law',
    email: 'd.okafor@kestrellegal.example',
    phone: '(312) 555-0188',
    summary:
      'First-chair trial lawyer defending boards and enterprises in fiduciary duty, post-M&A indemnity, and bet-the-company contract disputes.',
    expandedBio: [
      'David has tried more than 35 commercial cases to verdict or arbitral award across Illinois federal courts, Delaware Chancery, and ICC tribunals.',
      'A former Assistant U.S. Attorney in the Northern District of Illinois, he brings crisp evidentiary discipline to emergency injunctions, internal investigations, and contested valuation proceedings.',
    ],
    selectedHonors: [
      'Benchmark Litigation — Local Litigation Star (Illinois)',
      'Fellow, American College of Trial Lawyers',
    ],
  },
  {
    id: 'margaret-kowalski',
    name: 'Margaret Kowalski',
    initials: 'MK',
    title: 'Partner, Real Estate & Infrastructure',
    practice: 'real-estate',
    practiceLabel: 'Real Estate & Infrastructure',
    barAdmissions: 'Illinois, Wisconsin, Indiana',
    education: 'J.D., University of Michigan Law School',
    email: 'm.kowalski@kestrellegal.example',
    phone: '(312) 555-0165',
    summary:
      'Structures institutional joint ventures, logistics corridor developments, and complex commercial credit facilities across the Midwest.',
    expandedBio: [
      'Margaret leads Kestrel’s real estate capital markets team, guiding REITs, pension fund advisors, and industrial developers from land assembly through permanent refinancing.',
      'She has closed over 19 million square feet of industrial, cold-storage, and mixed-use urban assets, with deep fluency in Cook County entitlements and TIF negotiations.',
    ],
    selectedHonors: [
      'Best Lawyers in America — Real Estate Law (2019–2026)',
      'Crain’s Chicago Business — Notable Women in Law',
    ],
  },
  {
    id: 'rajesh-patel',
    name: 'Rajesh Patel',
    initials: 'RP',
    title: 'Partner, IP & Technology',
    practice: 'ip-technology',
    practiceLabel: 'IP & Technology',
    barAdmissions: 'Illinois, USPTO Registered',
    education: 'J.D., Stanford Law School; B.S. Electrical Engineering',
    email: 'r.patel@kestrellegal.example',
    phone: '(312) 555-0174',
    summary:
      'Counsels software, healthcare tech, and industrial automation companies on global licensing, AI governance, and IP dispute defense.',
    expandedBio: [
      'Combining electrical engineering training with two decades of commercial law, Rajesh structures strategic technology partnerships and clears high-value IP portfolios for institutional exit.',
      'He frequently advises corporate legal departments on vendor risk allocation, cross-border data flows, and defensive patent positioning prior to Series B through buyout rounds.',
    ],
    selectedHonors: [
      'IAM Patent 1000 — Recommended Transactions Counsel',
      'Chambers USA — Technology & Privacy (Illinois)',
    ],
  },
  {
    id: 'elena-morales',
    name: 'Elena Morales',
    initials: 'EM',
    title: 'Partner, Employment Advisory',
    practice: 'employment',
    practiceLabel: 'Employment Advisory',
    barAdmissions: 'Illinois, California',
    education: 'J.D., Georgetown University Law Center',
    email: 'e.morales@kestrellegal.example',
    phone: '(312) 555-0151',
    summary:
      'Advises audit committees and CHROs on executive compensation, privileged investigations, restrictive covenants, and Illinois statutory compliance.',
    expandedBio: [
      'Elena acts as a trusted counselor to boards navigating sensitive leadership transitions, whistleblower complaints, and post-acquisition workforce integration.',
      'She has defended multi-state employers against BIPA and wage-and-hour class actions while securing rapid Chancery injunctions when proprietary data is placed at risk.',
    ],
    selectedHonors: [
      'Chambers USA — Labor & Employment (Illinois)',
      'Chicago Bar Association — Leadership Fellow',
    ],
  },
  {
    id: 'thomas-gallagher',
    name: 'Thomas Gallagher',
    initials: 'TG',
    title: 'Partner, Private Wealth',
    practice: 'private-wealth',
    practiceLabel: 'Private Wealth',
    barAdmissions: 'Illinois, Florida',
    education: 'J.D., LL.M. (Taxation), New York University School of Law',
    email: 't.gallagher@kestrellegal.example',
    phone: '(312) 555-0193',
    summary:
      'Architects tax-efficient estate structures, family office governance, and business succession plans for founders and multi-generational owners.',
    expandedBio: [
      'Thomas collaborates closely with corporate partners ahead of major liquidity events to align trust design, charitable vehicles, and corporate equity rollovers.',
      'His clients include principals of privately held industrial firms, hedge fund founders, and institutional trustees seeking quiet, durable stewardship.',
    ],
    selectedHonors: [
      'ACTEC Fellow — American College of Trust & Estate Counsel',
      'Chambers High Net Worth — Private Wealth Law',
    ],
  },
];

export const ENDORSEMENTS: Endorsement[] = [
  {
    id: 'e-01',
    quote:
      'Kestrel gave our board unvarnished judgment during a compressed three-jurisdiction carve-out. Their partners personally ran every late-night negotiation call and protected our post-closing indemnity position without stalling the deal.',
    author: 'Martin Lindholm',
    role: 'Executive Vice President & General Counsel',
    company: 'Northgate Precision Holdings',
    matterType: '$415M Divestiture',
  },
  {
    id: 'e-02',
    quote:
      'Opposing counsel expected a protracted war of attrition. David Okafor framed the dispositive motion with surgical clarity, cutting discovery costs by half and securing complete dismissal before depositions began.',
    author: 'Sandra Chen',
    role: 'Chief Financial Officer',
    company: 'Midwest Valve & Foundry',
    matterType: '$128M Fiduciary Defense',
  },
  {
    id: 'e-03',
    quote:
      'Unlike large national firms that hand relationships to junior associates after the pitch, Kestrel staffs lean teams where the partners know our leases, lenders, and capital partners by heart.',
    author: 'Gregory Novak',
    role: 'Managing Director',
    company: 'Heartland Rail Logistics',
    matterType: '$238M Campus JV',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'How does Kestrel Legal initiate a conflict check and consultation?',
    answer:
      'Submit a brief, non-confidential summary of your matter through our consultation request form. Our intake desk completes a formal conflict check within one business day and schedules a direct 30-minute call with the relevant practice partner. Please do not include privileged or sensitive documents in the initial inquiry.',
  },
  {
    id: 'faq-02',
    question: 'How are legal fees and alternative billing structures arranged?',
    answer:
      'We match fee structures to the predictability of the mandate. While complex litigation is typically billed hourly with phased budgeting, many M&A diligence reviews, commercial contract negotiations, and estate architectures are offered under fixed-fee, capped-phase, or blended-rate arrangements established in writing prior to engagement.',
  },
  {
    id: 'faq-03',
    question: 'Do you handle matters outside Illinois and the Midwest?',
    answer:
      'Yes. Although our sole headquarters is on LaSalle Street in Chicago, our partners are admitted across Delaware, New York, Wisconsin, Indiana, Florida, California, and federal appellate courts, and regularly coordinate cross-border transactions with vetted local counsel in Europe and Canada.',
  },
  {
    id: 'faq-04',
    question: 'Who staffs a typical transaction or litigation matter?',
    answer:
      'Every engagement is anchored by a named partner who stays actively involved in drafting, negotiation, and courtroom advocacy. Depending on complexity, we assemble lean teams of 2 to 4 senior associates and specialists to eliminate redundant layers and preserve institutional context.',
  },
  {
    id: 'faq-05',
    question: 'Can your team serve as outside general counsel for growth-stage companies?',
    answer:
      'We act as outside general counsel to a select roster of privately held enterprises and sponsor-backed platforms—covering board minutes, executive agreements, vendor contracting, and pre-exit readiness under quarterly retainer arrangements.',
  },
];

export const OFFICE_DETAILS = {
  firmName: 'Kestrel Legal LLP',
  street: '190 S LaSalle St, Suite 2400',
  cityStateZip: 'Chicago, IL 60603',
  phone: '(312) 555-0100',
  fax: '(312) 555-0199',
  email: 'intake@kestrellegal.example',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:30 PM CST' },
    { days: 'Saturday', time: 'By appointment' },
    { days: 'Emergency Injunctions', time: '24/7 Partner Desk' },
  ],
};
