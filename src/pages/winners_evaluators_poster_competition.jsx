import { Link } from 'react-router-dom';

/* ------------------------------------------------------------------
   WINNERS
   - SHOW_WINNERS switches the whole section on or off.
   - Photos go in /public/winners/ (portrait or square, at least 400px wide).
     If a photo is missing, the presenters' initials are shown instead.
   - `presenters` can hold one or more people (for joint posters).
   - `summary` (one or two sentences about the work) and `link`
     (e.g. '/talk_details/P12', the poster's page on this site) are optional:
     leave them as '' and that part simply isn't shown.
   - HONORABLE_MENTIONS is optional; leave it as [] to hide that card.
------------------------------------------------------------------- */
const SHOW_WINNERS = true;

const WINNERS = [
  {
    place: 1,
    title: 'PastaLean: Deterministic Transpilation from Python to Lean for Verification',
    presenters: [{ name: 'Anirudh Gupta', institution: 'IISc, Bengaluru' }],
    photo: '/winners/first.jpg',
    link: '/schedule/presentation-006',
  },
  {
    place: 1,
    title: 'Constraint-Guided Synthesis of Image-Integrated QR Codes',
    presenters: [{ name: 'Siddhi Sandesh Pevekar', institution: ' IIT Bombay' }],
    photo: '/winners/first.jpg',
    link: '/schedule/presentation-001',
  },
  {
    place: 2,
    title: 'Sound Bounds-Check Elision in the Naga WebGPU Compiler',
    presenters: [{ name: 'Bhuvan B', institution: 'Dayananda Sagar College of Engineering, Bengaluru' }],
    photo: '/winners/second.jpg',
    link: '/schedule/presentation-019',
  },
  {
    place: 3,
    title: 'DiagonaLean: Formalising Undecidability in Lean 4',
    presenters: [{ name: 'Akhilesh Balaji', institution: 'Ashoka University' }],
    photo: '/winners/third.jpg',
    link: '/schedule/presentation-002',
  },
];

const HONORABLE_MENTIONS = [
  {
    title: 'Multi-Level Obfuscation from MLIR to LLVM',
    presenters: [{ name: 'Deval Gupta', institution: ' Point Blank' }],
    link: ''
  },
];

/* ------------------------------------------------------------------
   EVALUATORS
   - Shown in an "Evaluation Panel" card below the competition details.
   - `href` (homepage) is optional: leave it as '' and the name is plain text.
   - Leave EVALUATORS as [] to hide the card.
------------------------------------------------------------------- */
const EVALUATORS = [
  { name: 'Deepak D\'Souza', affiliation: 'IISc Bengaluru', href: 'https://www.csa.iisc.ac.in/~deepakd/' },
  { name: 'Meenakshi D\'Souza', affiliation: 'IIIT Bangalore', href: 'https://www.iiitb.ac.in/faculty/meenakshi-dsouza' },
  { name: 'Inzemamul Haque', affiliation: 'Krea University', href: 'https://www.linkedin.com/in/inzemamul-haque-2a933471/' },
  { name: 'Ranjit Jhala', affiliation: 'UCSD, USA', href: 'https://ranjitjhala.github.io/' },
  { name: 'Raghavan Komondoor', affiliation: 'IISc Bengaluru', href: 'https://www.csa.iisc.ac.in/~raghavan/' },
  { name: 'Vadim Mutilin', affiliation: 'Ivannikov Institute for System Programming, RAS', href: 'https://www.linkedin.com/in/vadim-mutilin-670551268/' },
  { name: 'Suneel Sarswat', affiliation: 'University of Bristol Mumbai', href: 'https://www.linkedin.com/in/suneel-sarswat-3398a86/' },
  { name: 'Subodh Sharma', affiliation: 'IIT Delhi', href: 'https://subodhvsharma.github.io/' },
];

/* medal accents, used sparingly: the prize pill, the photo frame and the 1st-place card border */
const PLACE = {
  1: { label: '1st Prize', pill: 'bg-[#fbf1d6] text-[#7a5410] ring-[#e2c27a]', frame: 'ring-[#d4a944]', card: 'border-[#ea580c]/60 shadow-[0_10px_40px_-16px_rgba(180,61,0,0.35)]' },
  2: { label: '2nd Prize', pill: 'bg-[#eef1f5] text-[#3d4757] ring-[#b7c0cd]', frame: 'ring-[#a9b3c2]', card: 'border-slate-200' },
  3: { label: '3rd Prize', pill: 'bg-[#f8ebe0] text-[#7a3f17] ring-[#d6a07a]', frame: 'ring-[#c07a4a]', card: 'border-slate-200' },
};

const initials = (people) =>
  people.slice(0, 2).map((p) => p.name.trim()[0]).join('').toUpperCase();

const Label = ({ children }) => (
  <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#b43d00]">{children}</div>
);

const Medal = () => (
  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true">
    <path d="M4 1h3l1 4-2.2 1.2L4 1zm8 0H9L8 5l2.2 1.2L12 1z" fill="currentColor" opacity=".6" />
    <circle cx="8" cy="10.5" r="4.5" fill="currentColor" />
  </svg>
);

const PosterButton = ({ to, children = 'Poster details' }) => (
  <Link
    to={to}
    className="group/btn inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold !text-white hover:!text-white visited:!text-white bg-[#0e6ba8] hover:bg-[#06152c] rounded transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e6ba8] focus-visible:ring-offset-2"
  >
    {children}
    <svg viewBox="0 0 16 16" className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true">
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </Link>
);

const Photo = ({ w, cfg }) => (
  <div className={`relative shrink-0 w-24 sm:w-32 md:w-36 aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 ring-2 ring-offset-[3px] ring-offset-white ${cfg.frame}`}>
    {w.photo ? (
      <img
        src={w.photo}
        alt={w.presenters.map((p) => p.name).join(' and ')}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
      />
    ) : null}
    <div
      className="w-full h-full items-center justify-center bg-gradient-to-br from-[#0e1b38] to-[#0e6ba8] text-2xl sm:text-3xl font-bold text-white/90"
      style={{ display: w.photo ? 'none' : 'flex' }}
    >
      {initials(w.presenters)}
    </div>
  </div>
);

const WinnerCard = ({ w }) => {
  const cfg = PLACE[w.place];
  const people = w.presenters;
  const sameInstitution = people.every((p) => p.institution === people[0].institution);
  return (
    <article className={`group rhpl-rise rounded-2xl border bg-white ${cfg.card}`} style={{ animationDelay: `${(w.place - 1) * 0.12}s` }}>
      {/* header: prize pill + poster title */}
      <header className="px-6 pt-5 pb-4 sm:px-8">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ring-1 ${cfg.pill}`}>
          <Medal /> {cfg.label}
        </span>
        <h3 className={`mt-3 font-bold text-[#0e1b38] leading-snug [text-wrap:balance] ${w.place === 1 ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl'}`}>
          {w.title}
        </h3>
      </header>

      {/* body: photo beside presenter details */}
      <div className="relative overflow-hidden flex items-center gap-5 sm:gap-7 border-t border-slate-200 px-6 py-6 sm:px-8">
        {/* large faint place numeral, bottom-right */}
        <span className="pointer-events-none select-none absolute -bottom-8 right-6 text-[8rem] font-black leading-none text-slate-100 hidden md:block" aria-hidden="true">
          {w.place}
        </span>
        <Photo w={w} cfg={cfg} />
        <div className="relative min-w-0 flex-1">
          <Label>{people.length > 1 ? 'Presented by' : 'Presenter'}</Label>
          <div className="mt-1.5 space-y-1.5">
            {people.map((p) => (
              <div key={p.name}>
                <div className="text-lg sm:text-xl font-bold text-[#0e1b38] leading-tight">{p.name}</div>
                {(!sameInstitution || p === people[people.length - 1]) && (
                  <div className="mt-0.5 text-sm sm:text-base text-slate-600">{p.institution.trim()}</div>
                )}
              </div>
            ))}
          </div>
          {w.summary ? (
            <p className="mt-3 max-w-2xl text-slate-700 leading-relaxed">{w.summary}</p>
          ) : null}
          {w.link ? (
            <div className="mt-4"><PosterButton to={w.link} /></div>
          ) : null}
        </div>
      </div>
    </article>
  );
};

const HonorableMentions = () => (
  <article className="rhpl-rise rounded-2xl border border-slate-200 bg-white" style={{ animationDelay: '0.36s' }}>
    <header className="px-6 pt-5 pb-4 sm:px-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-slate-600 ring-1 ring-slate-200">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true"><path d="M8 1.5l1.9 4 4.3.5-3.2 3 .9 4.3L8 11.2l-3.9 2.1.9-4.3-3.2-3 4.3-.5z" fill="currentColor" /></svg>
        Honorable Mentions
      </span>
      <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#0e1b38]">Posters that stood out</h3>
    </header>
    <ol className="border-t border-slate-200 divide-y divide-slate-200">
      {HONORABLE_MENTIONS.map((m, i) => (
        <li key={m.title} className="flex gap-4 px-6 py-5 sm:px-8">
          <span className="pt-0.5 text-sm font-semibold text-[#b43d00] tabular-nums">{i + 1}</span>
          <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <div className="font-bold text-[#0e1b38] leading-snug">{m.title}</div>
              <div className="mt-1 text-sm text-slate-600">
                {m.presenters.map((p, j) => (
                  <span key={p.name}>
                    {j > 0 && <span className="mx-1.5 text-slate-300">|</span>}
                    {p.name}<span className="text-slate-400"> · {p.institution.trim()}</span>
                  </span>
                ))}
              </div>
            </div>
            {m.link ? <div className="mt-3 sm:mt-0 shrink-0"><PosterButton to={m.link} /></div> : null}
          </div>
        </li>
      ))}
    </ol>
  </article>
);

const Evaluators = () => (
  <section className="@container mt-10 rounded-2xl border border-slate-200 bg-white" aria-labelledby="evaluators-heading">

    <header className="flex flex-col gap-3 px-6 pt-6 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf0e8] px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#b43d00] ring-1 ring-[#f3c9ae]">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true">
            <path d="M2 8.5l3.5 3.5L14 3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Evaluation Panel
        </span>
        <h2 id="evaluators-heading" className="mt-3 text-xl sm:text-2xl font-bold text-[#0e1b38]">Poster Evaluators</h2>
      </div>
      <p className="max-w-sm text-sm text-slate-600 sm:text-right">
        Thank you to the experts who gave their time to evaluate the posters.
      </p>
    </header>
    {/* 1px gaps over a slate background draw the grid lines. 4 columns only from 1280px up, so long
        affiliations get enough width; 2 columns below that, 1 on phones. 8 names fill each layout evenly. */}
    <ul className="grid grid-cols-1 @xl:grid-cols-2 @6xl:grid-cols-4 gap-px bg-slate-200 border-t border-slate-200 rounded-b-2xl overflow-hidden">
      {EVALUATORS.map(({ name, affiliation, href }) => (
        <li
          key={name}
          className="group flex items-start gap-3 bg-white px-5 py-4 @xl:px-6 transition-colors hover:bg-[#f2f4f6]"
        >
          <span className="text-[#ea580c] text-[11px] leading-none shrink-0 mt-2" aria-hidden="true">■</span>
          <div className="min-w-0">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold  leading-snug text-black underline decoration-[#2563eb] decoration-1 underline-offset-[3px] group-hover:text-[#b43d00] transition-colors"
              >
                {name}
              </a>
            ) : (
              <span className="font-semibold leading-snug text-[#0e1b38] transition-colors group-hover:text-[#b43d00]">{name}</span>
            )}
            <div className="mt-1 text-sm leading-snug text-[#45464d] [text-wrap:balance]">{affiliation}</div>
          </div>
        </li>
      ))}
    </ul>

  </section>
);

const Winners = () => (
  <section className="mt-8" aria-labelledby="winners-heading">
    <style>{`
      @keyframes rhpl-rise { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
      .rhpl-rise { animation: rhpl-rise .7s ease-out both }
      @media (prefers-reduced-motion: reduce) { .rhpl-rise { animation: none } }
    `}</style>

    <div className="rounded-3xl bg-slate-50 border border-slate-200/70 px-3 py-10 sm:px-8 lg:px-10">
      <div className="text-center">
        <div className="text-xs font-semibold tracking-[0.25em] uppercase text-[#b43d00]">Competition Winners</div>
        <h2 id="winners-heading" className="mt-2 text-3xl sm:text-4xl font-bold text-[#0e1b38]">RHPL 2026 Student Posters</h2>
        <div className="mx-auto mt-4 h-1 w-14 rounded bg-[#ea580c]" />
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Congratulations to the winners of the Student Poster Competition, and thank you to every student who presented.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {WINNERS.slice().sort((a, b) => a.place - b.place).map((w) => (
          <WinnerCard key={`${w.place}-${w.title}`} w={w} />
        ))}
        {HONORABLE_MENTIONS.length > 0 && <HonorableMentions />}
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">Awards sponsored by TCS Research.</p>
    </div>
  </section>
);

const Poster_competition = () => {
  return (
    <div className="content">
      <div className="contain py-10 space-y-2">
        <h1 className="text-[27px] font-bold">Student Poster Competition</h1>
        <hr className="border-black pb-4" />
        <div className={`space-y-2 ${SHOW_WINNERS ? 'pt-8' : ''}`}>
          <div className="text-justify">
            RHPL 2026 will feature a Student Poster Competition where selected students, from undergraduate to PhD, will present their unpublished work through posters. The list of accepted posters can be found{' '}
            <Link to="/accepted_proposals" className="underline hover:text-[#14248a]">here</Link>.
          </div>
          <div className="text-justify">
            For graduate students, it is expected that only individual work/contribution is presented in their posters. Undergraduates can present their individual work and also work done in (undergraduate) team projects.
          </div>
          <div className="text-justify">
            The posters will be evaluated by a panel of experts. The evaluation of the posters will be on the basis of the technical strength of the work, the presenter's awareness of related literature, and the quality of the poster and presentation. Awards will be given to the top posters, and the results will be announced on this website following the competition.
          </div>
          {/* <div>
            Proposals for student posters can be submitted <Link to="/submit_proposal" className="underline hover:text-[#14248a]">here</Link>.
          </div> */}
          <div className="text-justify">
            We gratefully acknowledge{' '}
            <a href="https://www.tcs.com/what-we-do/research" target="_blank" rel="noreferrer" className="underline hover:text-[#14248a]">TCS Research</a>{' '}
            for sponsoring the awards for the competition.
          </div>
        </div>

        {SHOW_WINNERS && <Winners />}



        {EVALUATORS.length > 0 && <Evaluators />}
      </div>
    </div>
  );
};

export default Poster_competition;
