
const Important_dates = () => {
  return (
    <div className="content">
    <p className="contain py-10 space-y-2">
        <h1 className="text-[27px] font-bold">Important Dates</h1>
        <hr className="border-black pb-6" />
        <div className="paraLink">All dates below are in <a className="underline" href="https://en.wikipedia.org/wiki/Indian_Standard_Time">Indian Standard Time (IST)</a>.</div> 
        <ul className="list-disc space-y-1 ml-8">
          <li>
            Submission portal opens: August 21, 2026
          </li>
          <li>
            Submission deadline: October 4, 2026 (firm) &nbsp;<strike className="text-gray-500">September 28, 2026</strike> 
          </li>
          <li>
            Notification: October 16, 2026 &nbsp;<strike className="text-gray-500">October 14, 2026</strike> 
          </li>
          <li>
            Early registration deadline: December 3, 2026
          </li>
          <li>
            RHPL@FSTTCS: December 16 - 18, 2026
          </li>
       </ul>

      </p>
    </div>
  )
};

export default Important_dates;
