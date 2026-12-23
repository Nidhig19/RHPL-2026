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
    link: 'http://localhost:5173/rhpl2026/schedule/presentation-006',
  },
    {
    place: 1,
    title: 'Constraint-Guided Synthesis of Image-Integrated QR Codes',
    presenters: [{ name: 'Siddhi Sandesh Pevekar', institution: ' IIT Bombay' }],
    photo: '/winners/first.jpg',
    link: 'http://localhost:5173/rhpl2026/schedule/presentation-001',
  },
  {
    place: 2,
    title: 'Sound Bounds-Check Elision in the Naga WebGPU Compiler',
    presenters: [{ name: 'Bhuvan B', institution: 'Dayananda Sagar College of Engineering, Bengaluru' }],
    photo: '/winners/second.jpg',
    link: 'http://localhost:5173/rhpl2026/schedule/presentation-019',
  },
  {
    place: 3,
    title: 'DiagonaLean: Formalising Undecidability in Lean 4',
    presenters: [{ name: 'Akhilesh Balaji', institution: 'Ashoka University' }],
    photo: '/winners/third.jpg',
    link: 'http://localhost:5173/rhpl2026/schedule/presentation-002',
  },
];

const HONORABLE_MENTIONS = [
  // { title: 'Poster title', presenters: [{ name: 'Name', institution: 'Institute' }], link: '' },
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

const PillLink = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-2 rounded-full border border-[#0e1b38]/70 px-3.5 py-1.5 text-sm font-medium text-[#0e1b38] transition-colors hover:bg-[#0e1b38] hover:text-white"
  >
    {children}
    <span className="flex w-4 h-4 items-center justify-center rounded-full bg-current" aria-hidden="true">
      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5"><path d="M3.5 2l3 3-3 3" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  </Link>
);

const Photo = ({ w, cfg }) => (
  <div className={`relative w-full max-w-[10rem] md:max-w-[13rem] aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 ring-2 ring-offset-4 ring-offset-white ${cfg.frame}`}>
    {w.photo ? (
      <img
        src={w.photo}
        alt={w.presenters.map((p) => p.name).join(' and ')}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
      />
    ) : null}
    <div
      className="w-full h-full items-center justify-center bg-gradient-to-br from-[#0e1b38] to-[#0e6ba8] text-4xl font-bold text-white/90"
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
      <header className="px-6 pt-6 pb-5 sm:px-8">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ring-1 ${cfg.pill}`}>
          <Medal /> {cfg.label}
        </span>
        <h3 className={`mt-3 font-bold text-[#0e1b38] leading-snug [text-wrap:balance] ${w.place === 1 ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl'}`}>
          {w.title}
        </h3>
      </header>

      <div className="grid border-t border-slate-200 md:grid-cols-[15rem_1fr]">
        {/* left: photo + names */}
        <div className="flex flex-col items-center md:items-start px-6 py-6 sm:px-8 md:border-r border-slate-200">
          <Photo w={w} cfg={cfg} />
          <div className="mt-5 text-center md:text-left">
            {people.map((p) => (
              <div key={p.name} className="text-lg font-bold text-[#0e1b38] leading-tight">{p.name}</div>
            ))}
          </div>
        </div>

        {/* right: details */}
        <div className="relative overflow-hidden px-6 pb-7 md:py-6 sm:px-8 space-y-5">
          {/* large faint place numeral, bottom-right */}
          <span className="pointer-events-none select-none absolute -bottom-10 right-4 text-[10rem] font-black leading-none text-slate-100 hidden md:block" aria-hidden="true">
            {w.place}
          </span>
          <div className="relative">
            <Label>{people.length > 1 && !sameInstitution ? 'Institutions' : 'Institution'}</Label>
            {sameInstitution ? (
              <p className="mt-1.5 text-slate-700">{people[0].institution}</p>
            ) : (
              <ul className="mt-1.5 space-y-0.5 text-slate-700">
                {people.map((p) => (
                  <li key={p.name}><span className="font-medium text-[#0e1b38]">{p.name}</span> · {p.institution}</li>
                ))}
              </ul>
            )}
          </div>
          {w.summary ? (
            <div className="relative max-w-2xl">
              <Label>About the work</Label>
              <p className="mt-1.5 text-slate-700 leading-relaxed">{w.summary}</p>
            </div>
          ) : null}
          {w.link ? (
            <div className="relative">
              <Label>See the poster</Label>
              <div className="mt-2"><PillLink to={w.link}>Poster details</PillLink></div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
};

const HonorableMentions = () => (
  <article className="rhpl-rise rounded-2xl border border-slate-200 bg-white" style={{ animationDelay: '0.36s' }}>
    <header className="px-6 pt-6 pb-5 sm:px-8">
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
          <div className="min-w-0 flex-1 sm:flex sm:items-start sm:justify-between sm:gap-6">
            <div>
              <div className="font-bold text-[#0e1b38] leading-snug">{m.title}</div>
              <div className="mt-1 text-sm text-slate-600">
                {m.presenters.map((p, j) => (
                  <span key={p.name}>
                    {j > 0 && <span className="mx-1.5 text-slate-300">|</span>}
                    {p.name}<span className="text-slate-400">, {p.institution}</span>
                  </span>
                ))}
              </div>
            </div>
            {m.link ? <div className="mt-3 sm:mt-0 shrink-0"><PillLink to={m.link}>Poster details</PillLink></div> : null}
          </div>
        </li>
      ))}
    </ol>
  </article>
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
          <WinnerCard key={w.place} w={w} />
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

        {SHOW_WINNERS && <Winners />}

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
      </div>
    </div>
  );
};

export default Poster_competition;
