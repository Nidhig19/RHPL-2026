const Local_Information = () => {
  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-2">
        <h1>Local Information</h1>
        <hr className="border-black pb-4" />

        <p>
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
          the workshop along with the accomodation details can be found at the FSTTCS 2026 local information page
          linked below.
        </p>

        <p className="mt-4">
          <a
            className="underline"
            href="https://www.fsttcs.org.in/2026/#local"
            target="_blank"
            rel="noreferrer"
          >
            Local information for FSTTCS 2026
          </a>
        </p>
      </div>
    </main>
  );
};

export default Local_Information;
