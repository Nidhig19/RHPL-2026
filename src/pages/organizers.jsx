const organizers = [
  { name: "Pankaj Kumar Kalita", affiliation: "IBM Software Innovation Lab", href: "https://pkalita595.github.io/", role: "Co-Chair" },
  { name: "Abhisekh Sankaran", affiliation: "TCS Research", href: "https://abhisekhs.github.io/", role: "Co-Chair" },
  { name: "Deepak D'Souza", affiliation: "IISc Bangalore", href: "https://www.csa.iisc.ac.in/~deepakd/" },
  { name: "Uday Khedker", affiliation: "IIT Bombay", href: "https://www.cse.iitb.ac.in/~uday/" },
  { name: "Kumar Madhukar", affiliation: "IIT Delhi", href: "https://kumarmadhukar.github.io/" },
  { name: "Kartik Nagar", affiliation: "IIT Madras", href: "https://kartiknagar.github.io/" },
  { name: "Ganesan Ramalingam", affiliation: "Microsoft", href: "https://www.microsoft.com/en-us/research/people/grama/" },
  { name: "Abhik Roychoudhury", affiliation: "National University of Singapore", href: "https://abhikrc.com/" },
  { name: "Divyesh Unadkat", affiliation: "Synopsys", href: "https://divyeshunadkat.github.io/" },
];
const Organizers = () => {
  return (
    <div className="content">
      <p className="contain py-10 space-y-2">
       <h1 className="text-[27px] font-bold">Organizers</h1>
       <hr className="border-black pb-4"/>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {organizers.map(({ name, affiliation, href, role }, i) => (
              <div key={name}
                className="flex items-start gap-3 px-4 py-1 rounded-lg
                hover:bg-[#f2f4f6] transition-colors group">
                <span className="text-[#ea580c] text-[11px] shrink-0 mt-1.5">■</span>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="text-[36px]! font-medium text-black underline
                      decoration-[#2563eb] decoration-1 underline-offset-[3px]
                      group-hover:text-[#b43d00] transition-colors">
                      {name}
                    </a>
                    {role && (
                      <span className="text-[16px] text-black">({role})</span>
                    )}
                  </div>
                  <span className="text-[16px] text-[#45464d]">{affiliation}</span>
                </div>
              </div>
            ))}
          </div>
      </p>
    </div>
  );
};
export default Organizers;

// #ea580c