import {NavLink, Link} from 'react-router-dom';

const Poster_competition = () => {
  return (
    <div className="content">
       <p className="contain py-10 space-y-2">

       <h1 className="text-[27px] font-bold">Student Poster Competition</h1>
       <hr className="border-black pb-4"/>
        
       <div classname="pl-4 text-justify">
        RHPL 2026 will feature a Student Poster Competition where selected students, from undergraduate to PhD, will present their unpublished work through posters. The list of accepted posters can be found <Link to="/accepted_proposals" className="underline hover:#14248a">here</Link>.
       </div>
       <div classname="pl-4 text-justify">
        For graduate students, it is expected that only individual work/contribution is presented in their posters. Undergraduates can present their individual work and also work done in (undergraduate) team projects.
       </div>
       <div className = "text-justify">
        The posters will be evaluated by a panel of experts. The evaluation of the posters will be on the basis of the technical strength of the work, the presenter's awareness of related literature, and the quality of the poster and presentation. Awards will be given to the top posters, and the results will be announced on this website following the competition.
       </div>
       {/* <div>
        Proposals for student posters can be submitted <Link to="/submit_proposal" className="underline hover:#14248a">here</Link>.
       </div> */}
       <div className='text-justify'>
        We gratefully acknowledge <Link to="https://www.tcs.com/what-we-do/research" className="underline hover:#14248a">TCS Research</Link> for sponsoring the awards for the competition.
        </div>


       </p>
    </div>
);
};

export default Poster_competition;
