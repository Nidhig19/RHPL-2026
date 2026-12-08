import iitdImage from '../images/iitd.jpg';

const Local_Information = () => {
  return (
    <div className="content">
      <p className="contain py-10 space-y-2">
        <h1 className="text-[27px] font-bold">Local Information</h1>
        <hr className="border-black pb-4" />
        <div className="paraLink text-justify">
          RHPL 2026 will be held at{" "}
          <a
            className="underline"
            href="https://home.iitd.ac.in/"
            target="_blank"
            rel="noreferrer"
          >
            IIT Delhi, New Delhi Campus
          </a>{" "}
          as a co-located workshop of FSTTCS 2026. The local information for
          the workshop including the accommodation details can be found at the FSTTCS 2026 local information page linked below.
        </div>
        <div className="paraLink text-justify">
          <a
            className="underline"
            href="https://fmindia.cmi.ac.in/fsttcs2026-local/index.html"
            target="_blank"
            rel="noreferrer"
          >
            Local information for FSTTCS 2026
          </a>
        </div>
        <div className="pt-2">
          <img
            src={iitdImage}
            alt="IIT Delhi Campus"
            className="w-full max-w-4xl rounded-lg drop-shadow-lg mb-6 h-auto"
          />
        </div>
      </p>
    </div>
  );
};

export default Local_Information;
