const Previous_editions = () => {
  return (
    <div className="content">

      <div className="contain py-8 sm:py-10 space-y-2 listLink">
        <h1 className="text-[27px] font-bold">Previous Editions</h1>
        <hr className="border-black pb-6" />
        <ul className="list-disc space-y-1 ml-8">
          <li>
            <a href="https://fmindia.cmi.ac.in/rhpl2025/" className="underline">RHPL 2025</a> (Fourth edition)
          </li>
          <li>
            <a href="https://fmindia.cmi.ac.in/rhpl2024/" className="underline">RHPL 2024</a> (Third edition)
          </li>
          <li>
            <a href="https://fmindia.cmi.ac.in/rhpl/" className="underline">RHPL 2023</a> (Second edition)
          </li>
          <li>
            <a href="https://www.microsoft.com/en-us/research/event/research-highlights-in-programming-languages-fsttcs-2020/" className="underline">RHPL 2020</a> (Inaugural edition)
          </li>
        </ul>
      </div>
    </div>
  )
};

export default Previous_editions;