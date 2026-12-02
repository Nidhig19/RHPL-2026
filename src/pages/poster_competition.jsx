import {NavLink, Link} from 'react-router-dom';

const Poster_competition = () => {
  return (
    <div className="content">
       <div className="contain py-8 sm:py-10 space-y-2">

       <h1 className="text-[27px] font-bold">Student Poster Competition</h1>
       <hr className="border-black pb-4"/>
        
       <div classname="pl-4 text-justify">
        We invite students at all stages, from undergraduate to PhD, to submit poster proposals based on their unpublished work.
       </div>
       <div classname="pl-4 text-justify">
       For graduate students, only individual work is allowed to be presented. If the work is being done as part of a group, then the presenters must focus on their individual contributions. Undergraduates can present their individual work and also work done in (undergraduate) team projects.
       </div>
       <div className='text-justify'>
        The evaluation of the posters will be on the basis of the technical strength of the work, the presenter's awareness of related literature, and the quality of the poster and presentation. Awards will be given to the top posters, and the results will be announced on this website following the competition.
       </div>
       <div className='text-justify'>
        Proposals for student posters can be submitted <Link to="/submit_proposal" className="underline hover:#14248a">here</Link>.
       </div>
       <div className='text-justify'>
        We gratefully acknowledge <Link to="https://www.tcs.com/what-we-do/research" className="underline hover:#14248a">TCS Research</Link> for sponsoring the awards for the competition.
        </div>


       </div>
    </div>
);
};

export default Poster_competition;
