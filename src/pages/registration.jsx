const Registration = () => {
  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-2">
        <h1>Registration</h1>
        <hr className="border-black pb-4" />

        <p>
          Registration for RHPL 2026 is included in the registration for
          FSTTCS 2026. Please register for FSTTCS 2026 at the link below to
          register for RHPL 2026.
        </p>

        <p className="my-4">
          <a
            className="underline"
            href="https://www.fsttcs.org.in/2026/#about"
            target="_blank"
            rel="noreferrer"
          >
            Registration for FSTTCS 2026
          </a>
        </p>

        {/* <p>
          Early registration deadline: <strong>November 30, 2025</strong>.
        </p> */}
      </div>
    </main>
  );
};

export default Registration;
