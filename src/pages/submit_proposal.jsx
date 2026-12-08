import {NavLink, Link} from 'react-router-dom';

const Submit_proposal = () => {
  return (
    <div className="content">
      <div className="contain py-8 sm:py-10 space-y-2 ">
        
       <h1>Submit a Proposal</h1>
        
       <hr className="border-black pb-4"/>
        
        <div>We invite proposals for:</div>

        <ul className="space-y-1 list-disc ml-7 text-justify">
          <li>
            Talks: based on recent work that has been published in reputed venues, or is mature in terms of approach and evaluation;
          </li>
          <li>
            Posters: 
              <ul className="space-y-1 list-disc ml-7 text-justify">
                <li> 
                  Regular: based on early ideas that are promising but have not been developed fully. Selections of these proposals will be made based on the promise of research possibilities and their novelty.
                </li>
                <li>
                  Student: Based on unpublished work at any stage. Selected proposals will be included in a <Link to="/poster_competition" className="underline hover:#14248a">Student Poster Competition</Link> that will be judged by a panel of experts.
                </li>
              </ul>
          </li>
        </ul>
        <div className='text-justify'>
          Proposals to the workshop may be submitted using the following form. The submission topics can be found <Link to="/" className="underline hover:#14248a">here</Link> and the submission deadline <Link to="/important_dates" className="underline hover:#14248a">here</Link>. The submission guidelines are mentioned below.
        </div>
        <div className="paraLink text-justify"><a className="underline" href="https://forms.fillout.com/t/7ePHh773f2us">Proposal submission to RHPL 2026</a></div>

        {/* <div>Please see <Link to="/" className="underline hover:#14248a">here</Link> for the submission topics, and <Link to="/important_dates" className="underline hover:#14248a">here</Link> for the submission deadline and other important dates.</div> */}

       <h3 className="pt-4 font-['Libre_Caslon_Text'] text-[24px] font-bold text-black  mb-6">Submission Guidelines</h3>

        <div className='text-justify'> 
          Proposals for talks may be based on published or unpublished work. Proposals for posters are only for unpublished work. For both formats, submissions may present either a single study, such as in an individual paper or an unpublished manuscript, or a body of research. Multiple proposal submissions are allowed.
        </div>

        <div className='text-justify'>
          Each proposal must be submitted as a single PDF file. Any reasonable style file can be chosen. The proposal page limits are as below; the page counts exclude references. Appendices are to be avoided, and references may contain pointers to papers, preprints, technical reports, or manuscripts under progress that the proposal is based on.
        </div>

        <ul className="pl-4 space-y-1 list-disc ml-7 text-justify">
          <li>
            Talks: 
              <ul className="space-y-1 list-disc ml-7">
                <li> 
                  Proposals based on works that are published: 2 pages
                </li>
                <li>
                  Proposals based solely on unpublished works: 4 pages
                </li>
              </ul>
          </li>
          <li>
            Posters: 
              <ul className="space-y-1 list-disc ml-7">
                <li> 
                  Regular (non-student) proposals: 2 pages
                </li>
                <li>
                  Student proposals: 4 pages
                </li>
              </ul>
          </li>
        </ul>

        <div className='text-justify'>
          Talk proposals based on unpublished work and student poster proposals will be provided short referee reports along with their decision notifications. 
        </div>
        <div className='text-justify'>
          There are no publications of the workshop. Accepted proposals may be compiled into a booklet of abstracts/proposals to be made available on this website.
        </div>
        {/* <h3 className="font-['Libre_Caslon_Text'] text-[22px] font-bold text-black mb-6">Submission Link</h3> */}

      

      </div>
    </div>
  );
};

export default Submit_proposal;
