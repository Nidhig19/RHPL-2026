import React, { useState, useEffect, useRef } from 'react';

import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Banner from './components/banner.jsx';
import Navbar from './components/navbar.jsx';
import Home from './pages/home.jsx';
import Venue from './pages/venue.jsx';
import Local_Information from './pages/local_information.jsx';
import Submit_proposal from './pages/submit_proposal.jsx';
import Poster_competition from './pages/poster_competition.jsx';
import Accepted_Proposals from './pages/accepted_proposals.jsx'
import Contact from './pages/contact.jsx';
import Previous_Editions from './pages/prev_editions.jsx';
import Registration from './pages/registration.jsx';
// import Schedule from './pages/schedule.jsx';
// import Schedule from './pages/global_toggle_merged_schedule.jsx';
import Schedule from './pages/slot_toggle_merged_schedule.jsx';
import Talk_Details from './pages/talk_details.jsx' 
import Organizers from './pages/organizers.jsx';
import Important_dates from './pages/imp_dates.jsx';
import Gallery from './pages/gallery.jsx';
import ContactButton from './components/contactButton.jsx';
import Footer from './components/footer.jsx';
import Panel from './pages/panel_discussion';
//import Special_session from './pages/special_session.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import { Link, Element } from 'react-scroll';

function App() {

  const [isButtonVisible, setIsButtonVisible] = useState(true);
  const footerRef = useRef(null);

  const handleScroll = () => {
    if (footerRef.current) {
      const footerPosition = footerRef.current.getBoundingClientRect();
      console.log('Footer Position:', footerPosition);
      if (footerPosition.top <= window.innerHeight) {
        setIsButtonVisible(false);
      } else {
        setIsButtonVisible(true);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    
    // <Router basename='/rhpl2026'>
    <Router>
      <Banner />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/venue" element={<Venue />}/>
        <Route path="/local_information" element={<Local_Information />}/>
        <Route path="/organizers" element={<Organizers />}/>
        <Route path="/registration" element={<Registration />}/>
        <Route path="/submit_proposal" element={<Submit_proposal />}/>
        <Route path="/poster_competition" element={<Poster_competition />}/>
        <Route path="/accepted_proposals" element={<Accepted_Proposals />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/previous_editions" element={<Previous_Editions />}/>
        {/* <Route path="/programme" element={<Programme />}/>  */}
        <Route path="/registration" element={<Registration />}/>
        <Route path="/important_dates" element={<Important_dates />}/>
        <Route path="/gallery" element={<Gallery />}/>
        <Route path="/panel_discussion" element={<Panel/>}/>
        <Route path="/schedule" element={<Schedule/>}/>
        <Route path="/schedule/:talkId" element={<Talk_Details/>}/>
        {/* <Route path="/special_session" element={<Special_session/>}></Route> */}
      </Routes>
      <Link to="footer" className={`transition ease-in-out duration-[50] ${isButtonVisible?'opacity-100':' opacity-0 pointer-events-none'}`} smooth={true} duration={500}>
        <ContactButton />
      </Link>
      <Element name="footer">
        <div ref={footerRef}>
          <Footer />
        </div>
      </Element>
    </Router>
  );
}

export default App


