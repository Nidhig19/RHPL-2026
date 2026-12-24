
import { Link } from 'react-router-dom';
import tcsLogo from '../images/tcs_research_logo.png';
import iitdCseLogo from '../images/IITD_CSE_logo.jpg';

const Home = () => {
  return (
    <div className="content">
      
      <div className="contain py-8 sm:py-10 space-y-2">

      <h1 className="text-[27px] font-bold">About the Workshop</h1>
      
      <hr className="border-black pb-4"/>

        <div className="paraLink text-justify">
          The <a className="underline" href="https://www.iarcs.org.in/">Indian Association for Research in Computing Science (IARCS)</a> and the  <a className="underline" href="https://india.acm.org/chapters">India Chapter of ACM SIGPLAN (iPLAN)</a> are pleased to announce the fifth edition of the Workshop on Research Highlights in Programming Languages (RHPL). The workshop will be co-located with <a href="https://www.fsttcs.org.in/2026/"><span className="underline">FSTTCS 2026</span>.</a>
        </div>
 
        <div className='text-justify'>The focus of the workshop will be on all areas of Programming Languages (PL), including but not limited to the following:
        </div>

        <ul className="space-y-1 list-disc ml-7">
          <li>
            Applied formal methods
          </li>
          <li>
            Automated and interactive theorem provers
          </li>
          <li>
            Compilers
          </li>
          <li>
            Concurrency and memory models
          </li>
          <li>
            Domain and type theories
          </li>
          <li>
            Program analysis and verification
          </li>
          <li>
            Program sketching, synthesis and repair
          </li>
          <li>
            Programming language design and semantics
          </li>
          {/*  <li>
            Programming language semantics
          </li>
          <li>
            Programming language education
          </li>          
          <li>
            Auto-active verification, quantum programming languages and verification, LLM assisted verification, Correctness of LLM generated code, LLMs for formal specification generation, invariants and annotation
          </li>          
           <li>
            Probabilistic reasoning<br/>
          </li> */}
        </ul>

        <div className='text-justify'>
          Further, in view of the increasing role of Artificial Intelligence (AI) and Machine Learning (ML) in PL theory and practice, the workshop explicitly includes in its scope themes at this intersection. Of particular interest are the roles of Large Language Models (LLMs) in PL, such as in design and code synthesis, as well as broader mutual influences between AI/ML and PL; for instance, probabilistic programming languages. 
        </div>


      {/* <div className="paraLink">We invite you to participate in the workshop. The <Link to="/registration" className="underline hover:text-[#14248a]">registration</Link> for the workshop is open.</div> */}

        <div className="paraLink">
          We invite you to participate in the workshop. The <Link to="/registration" className="underline hover:#14248a">registration</Link> for the workshop is open. 

        {/* <div className="paraLink text-justify">
          We invite <Link to="/submit_proposal" className="underline hover:#14248a">talk and poster proposals</Link> for RHPL. We also welcome students to participate in the <Link to="/poster_competition" className="underline hover:#14248a">Student Poster Competition</Link> to be held during the workshop. The awards for the competition are sponsored by <a href="https://www.tcs.com/what-we-do/research" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#14248a]">TCS Research</a>. */}
          
          {/* <Link to="https://www.tcs.com/what-we-do/research" className="underline hover:#14248a">TCS Research</Link>. */}
          
          {/* Details of the competition can be found <Link to="/poster_competition" className="underline hover:#14248a">here</Link>, and information on submitting proposals can be found <Link to="/submit_proposal" className="underline hover:#14248a">here</Link>. */}
        </div>

          {/* Student poster proposals will be included in a <Link to="/poster_competition" className="underline hover:#14248a">student poster competition</Link>.</div>
          */}

        <div className='text-justify'>The objective of RHPL is to foster interactions between the attendees of the workshop, and more broadly researchers working on Programming Languages, and the traditional FSTTCS community of researchers working on Theoretical Computer Science and Formal Methods. In the long term, we hope that RHPL will evolve into a regular conference or a track integrated with the FSTTCS conference.</div>

        <h3 className="pt-4 font-['Libre_Caslon_Text'] text-[24px] font-bold text-black  mb-6">Sponsors</h3>
        {/* <div className="h-px bg-black mb-4" /> */}
        <hr className="border-t border-black pb-4" />
        {/* <h2 className="pt-8 text-[22px] font-bold">Sponsors</h2> */}

        <div className="pt-4 flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:justify-start sm:gap-x-14 sm:gap-y-6">
          <a href="https://www.tcs.com/what-we-do/research" target="_blank" rel="noopener noreferrer" className="inline-block w-fit shrink-0">
            <img
              src={tcsLogo}
              alt="TCS Research"
              className="h-12 sm:h-16 w-auto max-w-full object-contain"
            />
          </a>
          <a href="https://www.cse.iitd.ac.in/" target="_blank" rel="noopener noreferrer" className="inline-block w-fit shrink-0">
            <img
              src={iitdCseLogo}
              alt="Department of Computer Science and Engineering, IIT Delhi"
              className="h-16 sm:h-20 w-auto max-w-full object-contain sm:-translate-y-[12%]"
            />
          </a>
        </div>
        
        {/* <div className="paraLink">
          We are grateful to{" "}
          <a className="underline" href="https://www.tcs.com/what-we-do/research">
            TCS Research
          </a>{" "}
          for generously sponsoring the awards for the student poster competition.
        </div> */}

      </div>
    </div>
  )
};

export default Home;
