'use client';

import { useState, useEffect, useRef } from 'react';
import SubPageFooter from '@/components/artemis/SubPageFooter';

interface UndergraduateStudyProps {
  goToPage: (page: string) => void;
}

/* ─── Data ─── */
const stats = [
  { value: '100+', label: 'Majors & Concentrations', detail: 'Spanning every discipline' },
  { value: '6', label: 'Continents', detail: 'Global deployment opportunities' },
  { value: '100%', label: 'Need Met', detail: 'Financial aid for admitted students' },
  { value: '20:1', label: 'Student-Faculty', detail: 'Intimate learning environment' },
];

const timelineYears = [
  {
    year: 'Year 1',
    title: 'Inception & Core',
    desc: 'Foundational Core + Interdisciplinary Exposure. Students learn to learn, think, and act — building the intellectual scaffolding that will support every subsequent year. Core seminars challenge assumptions, writing workshops sharpen expression, and guild taster sessions open doors to fields never before considered.',
    tag: 'Foundation',
  },
  {
    year: 'Year 2',
    title: 'Concentration & Orientation',
    desc: 'Concentration Courses + Guild Orientation. Students declare a primary concentration while continuing to explore across disciplines. Integration with real-world problems begins through project-based studios, and each student selects a Guild — a cross-cutting community of practice that anchors their Artemis identity.',
    tag: 'Deepening',
  },
  {
    year: 'Year 3',
    title: 'Advanced Work & Deployment',
    desc: 'Advanced Coursework + Studio Work + Global Deployment. Students pursue advanced electives, join research studios embedded in Centers of Inquiry, and complete a mandatory global deployment — a semester abroad at one of 20 micro-college nodes, working on locally grounded, globally relevant challenges.',
    tag: 'Expansion',
  },
  {
    year: 'Year 4',
    title: 'Capstone & Contribution',
    desc: 'Capstone + Embedded Inquiry/Internship + Public Contribution. The final year culminates in a capstone project that demonstrates real competency — not just seat time. Students deliver open IP, co-author research, or launch ventures, and every project is publicly presented at the annual Artemis Symposium.',
    tag: 'Mastery',
  },
];

const competencies = [
  {
    title: 'Systems Thinking',
    desc: 'Understanding how parts interact within wholes — from ecosystems to economies to social movements — and designing interventions that account for feedback loops and emergent behavior.',
  },
  {
    title: 'Ethical Reasoning',
    desc: 'Navigating moral complexity with intellectual humility. Students learn to weigh competing values, interrogate power structures, and make principled decisions under uncertainty.',
  },
  {
    title: 'Commons Literacy',
    desc: 'Grasping how shared resources — knowledge, infrastructure, culture — are governed, sustained, and enriched through collective stewardship rather than extraction.',
  },
  {
    title: 'Empirical Inquiry',
    desc: 'Designing rigorous investigations, gathering and interpreting evidence, and distinguishing signal from noise in a world saturated with information and misinformation.',
  },
  {
    title: 'Communicative Precision',
    desc: 'Expressing complex ideas with clarity and force across media — written, spoken, visual, and computational — while listening with equal discipline.',
  },
  {
    title: 'Reflective Practice',
    desc: 'Cultivating the habit of examining one\'s own assumptions, methods, and outcomes — turning experience into insight and failure into fuel for growth.',
  },
];

const exploreCards = [
  {
    title: 'Artemis College',
    desc: 'All undergraduates attend Artemis College, an intimate liberal arts environment where small seminars, close faculty mentorship, and interdisciplinary exploration are the norm — not the exception.',
    image: 'https://images.unsplash.com/photo-1523050335102-c3250d857224?auto=format&fit=crop&q=80&w=800',
    linkText: 'Explore Artemis College',
    linkTarget: 'colleges',
  },
  {
    title: 'Undergraduate Research',
    desc: 'With access to Artemis\'s extensive collections and research infrastructure, our undergraduates have discovered new species, patented products, and co-authored original research published in peer-reviewed journals.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800',
    linkText: 'Research Opportunities',
    linkTarget: 'research',
  },
  {
    title: 'Global Experiences',
    desc: 'From studying abroad at micro-college nodes to international internships and directed research across six continents, Artemis undergraduates graduate as genuinely global citizens.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    linkText: 'Global Programs',
    linkTarget: 'collegium-alliance',
  },
  {
    title: 'Programs of Study',
    desc: 'Browse over 100 majors, concentrations, and interdisciplinary programs — from Computational Humanities to Bio-Regenerative Design to Neo-Economics and beyond.',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800',
    linkText: 'Browse Programs',
    linkTarget: 'programs',
  },
];

const sidebarLinks = [
  { label: 'Undergraduate Study', page: 'undergraduate' },
  { label: 'Graduate & Professional Study', page: 'graduate-coming-soon' },
  { label: 'Departments & Programs', page: 'programs' },
  { label: 'Global Education', page: 'collegium-alliance' },
  { label: 'Summer Session', page: 'undergraduate' },
  { label: 'Non-Degree Offerings', page: 'admissions' },
  { label: 'Online Learning', page: 'programs' },
  { label: 'Academic Calendar', page: 'application-deadlines' },
];

/* ─── Hook: animate on scroll ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Component ─── */
export default function UndergraduateStudy({ goToPage }: UndergraduateStudyProps) {
  const aboutAnim = useInView();
  const timelineAnim = useInView();
  const competenciesAnim = useInView();
  const exploreAnim = useInView();

  /* Active section tracker for "On This Page" nav */
  const [activeSection, setActiveSection] = useState('about');
  useEffect(() => {
    const sectionIds = ['about', 'journey', 'competencies', 'explore'];
    const handleScroll = () => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom > 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col bg-white w-full">

      {/* ═══════════════════════════════════════════
          1. HERO — Wider-than-content landscape rectangle
          Image container: max-w-[1800px] — extends ~400px wider than content
          Shape: h-[45vh] — clear landscape rectangle (wider than tall)
          Text: absolute inset-0 with max-w-[1400px] mx-auto px-8 lg:px-20
                → IDENTICAL container spec to content sections below
          ═══════════════════════════════════════════ */}
      <section className="w-full">
        <div className="max-w-[1800px] mx-auto">
          <div className="relative h-[45vh] min-h-[340px] overflow-hidden bg-[#0a0a0a]">
            <img
              src="https://images.unsplash.com/photo-1523050335102-c3250d857224?auto=format&fit=crop&q=80&w=2560"
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-40"
              alt="Undergraduate Study at Artemis"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
            {/* Text overlay — same container spec as content sections below */}
            <div className="absolute inset-0 flex flex-col justify-end max-w-[1400px] mx-auto px-8 lg:px-20 pb-16">
              <div className="mb-6 flex items-center space-x-3">
                <span className="w-8 h-[1px] bg-[#8A0000]"></span>
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A0000]">
                  Homo Eruditus
                </span>
              </div>
              <h1 className="text-[48px] md:text-[64px] font-extrabold leading-[1.05] tracking-tighter text-white mb-5">
                Undergraduate<br />Study
              </h1>
              <p className="text-[18px] text-white/60 max-w-xl leading-relaxed font-light">
                At Artemis, college is a time to explore, exercise curiosity, and discover new
                interests and abilities. We provide an immersive, collaborative, and inspiring
                environment where a broadly informed, highly disciplined intellect can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS ROW — Full-width crimson band
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#8A0000]">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20 py-10 lg:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <div className="text-[36px] lg:text-[44px] font-black text-white leading-none mb-2 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/70 leading-tight mb-1">
                  {stat.label}
                </div>
                <div className="text-[13px] text-white/50 leading-snug">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ON THIS PAGE — sticky section navigation
          ═══════════════════════════════════════════ */}
      <div className="sticky top-[50px] z-40 bg-white border-b border-gray-200 w-full">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20">
          <div className="flex items-center h-[52px] gap-8 overflow-x-auto hide-scrollbar">
            <button
              onClick={() => goToPage('education')}
              className="text-[13px] font-bold text-[#8A0000] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
            >
              Education at Artemis
            </button>
            <span className="w-px h-4 bg-gray-200"></span>
            {[
              { id: 'about', label: 'About' },
              { id: 'journey', label: 'The Journey' },
              { id: 'competencies', label: 'Competencies' },
              { id: 'explore', label: 'Explore' },
            ].map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 pb-1 ${
                  activeSection === s.id
                    ? 'text-[#8A0000] border-[#8A0000]'
                    : 'text-gray-500 border-transparent hover:text-[#8A0000] hover:border-[#8A0000]'
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          2. ABOUT — 8/4 sidebar grid
          Background: full-width white
          Content: centered in max-w-[1400px]
          ═══════════════════════════════════════════ */}
      <section id="about" className="scroll-mt-[110px] w-full bg-white">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20 py-16 lg:py-24">
          <div
            ref={aboutAnim.ref}
            className={`transition-all duration-700 ${aboutAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Section label */}
            <div className="relative flex items-center mb-14">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-4 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400">
                About Undergraduate Study
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Main content — 8 cols */}
            <div className="lg:col-span-8">
              <div className="mb-8 flex items-center space-x-3">
                <span className="w-8 h-[1px] bg-[#8A0000]"></span>
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A0000]">
                  Artemis College
                </span>
              </div>
              <h2 className="text-[38px] lg:text-[46px] font-extrabold leading-[1.05] tracking-tighter text-[#141414] mb-6">
                Learning to learn,<br />thinking to act
              </h2>
              <p className="text-[17px] text-gray-600 leading-[1.75] mb-4">
                All undergraduates attend Artemis College, an intimate learning environment
                offering instruction in the liberal arts and sciences. Rather than training
                students for a single career, we equip them with the intellectual frameworks
                and adaptive capacity to thrive in any field — and to create fields that
                do not yet exist.
              </p>
              <p className="text-[17px] text-gray-600 leading-[1.75] mb-4">
                Our students graduate with the values and knowledge they need to pursue
                meaningful work, find passion in life-long learning, and lead successful
                and purposeful lives. The curriculum is designed around the concept of
                &lsquo;Homo Eruditus&rsquo;&mdash;the lifelong learner&mdash;and every
                course, studio, and deployment is calibrated to develop meta-competencies
                that transcend any single discipline.
              </p>
              <p className="text-[17px] text-gray-600 leading-[1.75] mb-8">
                From the first semester, students are challenged to question assumptions,
                construct arguments, and build things that matter. By the final year, they
                are contributing original research, launching ventures, and presenting their
                work to the world at the annual Artemis Symposium.
              </p>

              {/* Feature image */}
              <div className="relative w-full aspect-[16/9] bg-gray-100 overflow-hidden mb-8">
                <img
                  src="https://images.unsplash.com/photo-1523050335102-c3250d857224?auto=format&fit=crop&q=80&w=1200"
                  alt="Artemis College campus"
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                    Artemis College &mdash; Valletta Node
                  </span>
                </div>
              </div>

              <button
                onClick={() => goToPage('colleges')}
                className="flex items-center gap-3 py-2 border-b-2 border-[#141414] text-[#141414] text-[13px] font-bold uppercase tracking-[0.2em] hover:text-[#8A0000] hover:border-[#8A0000] transition-all group"
              >
                <span>Artemis College Website</span>
                <svg
                  className="group-hover:translate-x-2 transition-transform"
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>

            {/* Sidebar — 4 cols */}
            <div className="lg:col-span-4">
              <div className="bg-gray-50 border border-gray-200 p-6 sticky top-[170px]">
                <h3 className="text-[14px] font-bold uppercase tracking-widest text-[#8A0000] mb-4">
                  Related Links
                </h3>
                <nav className="space-y-0">
                  {sidebarLinks.map((link, i) => (
                    <button
                      key={i}
                      onClick={() => goToPage(link.page)}
                      className={`block w-full text-left py-3 border-b border-gray-100 text-[14px] font-medium transition-all ${
                        i === 0
                          ? 'text-[#8A0000] font-bold border-l-[3px] border-l-[#8A0000] pl-3'
                          : 'text-gray-700 hover:text-[#8A0000] hover:pl-2'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Sidebar callout */}
              <div className="mt-8 bg-white border-t-[4px] border-[#8A0000] p-6 shadow-sm">
                <h4 className="text-[18px] font-bold text-[#141414] mb-3 leading-tight tracking-tight">
                  Faculty of Arts and Sciences
                </h4>
                <p className="text-[14px] text-gray-600 mb-5 leading-relaxed">
                  The FAS is composed of the departments and academic programs that provide
                  instruction in Artemis College and the Graduate School of Arts and Sciences.
                </p>
                <button
                  onClick={() => goToPage('colleges')}
                  className="w-full bg-transparent border border-gray-300 text-[#141414] px-6 py-3 text-[12px] font-bold uppercase tracking-widest hover:bg-[#8A0000] hover:text-white hover:border-[#8A0000] transition-colors"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. VERTICAL TIMELINE — 4-Year Journey
          Background: full-width gray-50
          Content: centered in max-w-[1400px]
          ═══════════════════════════════════════════ */}
      <section id="journey" className="scroll-mt-[110px] w-full bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20 py-16 lg:py-24">
          <div
            ref={timelineAnim.ref}
            className={`transition-all duration-700 ${timelineAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Section label */}
            <div className="mb-8 flex items-center space-x-3">
              <span className="w-8 h-[1px] bg-[#8A0000]"></span>
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A0000]">
                The 4-Year Journey
              </span>
            </div>

            <h2 className="text-[38px] lg:text-[46px] font-extrabold leading-[1.05] tracking-tighter text-[#141414] mb-4">
              Four years of<br />deliberate transformation
            </h2>
            <p className="text-[17px] text-gray-600 leading-[1.75] max-w-2xl mb-16">
              The Artemis undergraduate journey is not a straight line — it is a spiral of
              deepening inquiry, expanding horizons, and accelerating contribution. Each year
              builds on the last, and every phase has a distinct character and purpose.
            </p>

            {/* Vertical timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[23px] lg:left-[31px] top-0 bottom-0 w-px bg-gray-300"></div>

              <div className="space-y-0">
                {timelineYears.map((item, i) => (
                  <div key={i} className="relative flex gap-6 lg:gap-10 pb-12 last:pb-0">
                    {/* Timeline dot */}
                    <div className="shrink-0 relative z-10">
                      <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white border-2 border-[#8A0000] flex items-center justify-center shadow-sm">
                        <span className="text-[10px] lg:text-[11px] font-black text-[#8A0000] uppercase tracking-wider">
                          Y{i + 1}
                        </span>
                      </div>
                    </div>

                    {/* Content card */}
                    <div className="flex-1 bg-white border border-gray-200 p-6 lg:p-8 hover:border-[#8A0000] transition-colors group">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A0000] bg-[#8A0000]/10 px-3 py-1">
                          {item.tag}
                        </span>
                        <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-[22px] lg:text-[26px] font-bold text-[#141414] mb-3 group-hover:text-[#8A0000] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-gray-600 leading-[1.75]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA below timeline */}
            <div className="mt-14 pl-[72px] lg:pl-[104px]">
              <button
                onClick={() => goToPage('undergraduate_curriculum')}
                className="flex items-center gap-3 py-2 border-b-2 border-[#8A0000] text-[#8A0000] text-[13px] font-bold uppercase tracking-[0.2em] hover:text-black hover:border-black transition-all group"
              >
                <span>View Full Curriculum</span>
                <svg
                  className="group-hover:translate-x-2 transition-transform"
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. CORE COMPETENCIES — 2-column layout
          Background: full-width white
          Content: centered in max-w-[1400px]
          ═══════════════════════════════════════════ */}
      <section id="competencies" className="scroll-mt-[110px] w-full bg-white">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20 py-16 lg:py-24">
          <div
            ref={competenciesAnim.ref}
            className={`transition-all duration-700 ${competenciesAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Section label */}
            <div className="relative flex items-center mb-14">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-4 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400">
                Core Meta-Competencies
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              {/* Left — Heading + intro */}
              <div>
                <div className="mb-8 flex items-center space-x-3">
                  <span className="w-8 h-[1px] bg-[#8A0000]"></span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A0000]">
                    Homo Eruditus Framework
                  </span>
                </div>
                <h2 className="text-[38px] lg:text-[46px] font-extrabold leading-[1.05] tracking-tighter text-[#141414] mb-6">
                  Six pillars of<br />adaptive expertise
                </h2>
                <p className="text-[17px] text-gray-600 leading-[1.75] mb-4">
                  Artemis centers its curriculum on meta-learning: the skill of learning
                  how to learn, sense, decide, and act in complex environments. These
                  six competencies are not subjects — they are lenses through which every
                  subject is examined.
                </p>
                <p className="text-[17px] text-gray-600 leading-[1.75]">
                  They are woven into every course, studio, and deployment, ensuring that
                  graduates do not merely know things — they know how to know, how to act,
                  and how to adapt when the rules change.
                </p>
              </div>

              {/* Right — 2-column competency grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {competencies.map((comp, i) => (
                  <div
                    key={i}
                    className="group bg-gray-50 border border-gray-200 p-5 hover:border-[#8A0000] hover:bg-white transition-all cursor-default"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-[#8A0000] flex items-center justify-center text-white font-bold text-[11px] shrink-0">
                        0{i + 1}
                      </div>
                      <h4 className="text-[15px] font-bold text-[#141414] group-hover:text-[#8A0000] transition-colors leading-tight">
                        {comp.title}
                      </h4>
                    </div>
                    <p className="text-[13px] text-gray-500 leading-[1.65]">
                      {comp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. EXPLORE — 2x2 cards with images
          Background: full-width gray-50
          Content: centered in max-w-[1400px]
          ═══════════════════════════════════════════ */}
      <section id="explore" className="scroll-mt-[110px] w-full bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-20 py-16 lg:py-24">
          <div
            ref={exploreAnim.ref}
            className={`transition-all duration-700 ${exploreAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Section label */}
            <div className="mb-8 flex items-center space-x-3">
              <span className="w-8 h-[1px] bg-[#8A0000]"></span>
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A0000]">
                Explore Further
              </span>
            </div>

            <h2 className="text-[38px] lg:text-[46px] font-extrabold leading-[1.05] tracking-tighter text-[#141414] mb-4">
              Beyond the classroom
            </h2>
            <p className="text-[17px] text-gray-600 leading-[1.75] max-w-2xl mb-14">
              Artemis undergraduates do not just study — they build, research, travel, and
              contribute. These four pathways are where theory meets practice and
              potential becomes impact.
            </p>

            {/* 2x2 card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {exploreCards.map((card, i) => (
                <div
                  key={i}
                  className="group bg-white border border-gray-200 hover:border-[#8A0000] transition-all cursor-pointer shadow-sm hover:shadow-lg overflow-hidden"
                  onClick={() => goToPage(card.linkTarget)}
                >
                  <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-[10px] font-bold text-[#8A0000] tracking-widest mb-3 uppercase">
                      0{i + 1} &mdash; {card.title.toUpperCase()}
                    </div>
                    <h3 className="text-[20px] font-bold text-[#141414] mb-2 group-hover:text-[#8A0000] transition-colors leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-[14px] text-gray-600 leading-[1.6] mb-4">
                      {card.desc}
                    </p>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A0000] border-b-2 border-[#8A0000] pb-0.5 group-hover:text-black group-hover:border-black transition-all inline-flex items-center gap-2">
                      <span>{card.linkText}</span>
                      <span>&rarr;</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. CRIMSON CTA BAR — full-width
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#8A0000] py-16 px-8 lg:px-20">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-[28px] md:text-[36px] font-extrabold text-white leading-tight tracking-tight mb-2">
              Ready to begin your journey?
            </h3>
            <p className="text-[17px] text-white/70 leading-[1.75] max-w-lg">
              Applications for the Class of 2030 are now open. Explore our admissions
              process, financial aid programs, and campus visit opportunities.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <button
              onClick={() => goToPage('apply')}
              className="bg-white text-[#8A0000] px-8 py-4 text-[13px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors shadow-lg"
            >
              Apply Now
            </button>
            <button
              onClick={() => goToPage('admissions')}
              className="border border-white text-white px-8 py-4 text-[13px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#8A0000] transition-colors"
            >
              Admissions &amp; Aid
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. FOOTER
          ═══════════════════════════════════════════ */}
      <SubPageFooter goToPage={goToPage} />
    </div>
  );
}
