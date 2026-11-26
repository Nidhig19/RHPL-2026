import tcsLogo from "../images/tcs_research_logo.png";

const Footer =() =>{
    return (
        <div className="sm:flex justify-between bg-[#1e293b] text-[#e5e5e5] py-5 text-sm">
            <div className="flex items-center px-4 w-max">&copy; IARCS and iPLAN, 2026</div>
            {/* Abhishek sir, Rajiv, Nidhi */}
            <br />

            {/* Sponsor logo - centred in the footer */}
            {/* <div className="flex justify-center py-3 sm:py-0">
                <div className="relative">
                    <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 w-max">
                        Sponsors:
                    </span>
                    <a
                        href="https://www.tcs.com/what-we-do/research"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={tcsLogo}
                            alt="TCS Research"
                            className="h-8 w-auto object-contain bg-white rounded px-2 py-1"
                        />
                    </a>
                </div>
            </div> */}

            <div className="px-4 grid grid-flow-col grid-rows-2 auto-cols-[fit-content(10px)]">
                <div className="row-span-2 flex justify-end pr-5 items-center">Contact:</div>
                <div className="w-max"> pankaj.kumar.kalita@ibm.com </div> 
                <div className="w-max"> abhisekh.sankaran@tcs.com </div>
            </div>

            
            {/* <div>
                <p className="py-10 space-y-2">
                    <div>Please write to any of the following organizers for any queries.</div>
                    <ul className="list-disc space-y-1 ml-7">
                    <li>Abhisekh Sankaran (abhisekh.sankaran@tcs.com)</li>
                    <li>Divyesh Unadkat (divyesh.unadkat@synopsis.com) </li>
                    </ul>
                </p>
            </div> */}
        </div>
    )
}
export default Footer;  
