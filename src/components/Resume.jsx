import ResumeImg from "../assets/resume.jpg";

const Resume = () => {
  const config = {
    link: "https://doc-0o-as-apps-viewer.googleusercontent.com/viewer/secure/pdf/60aj9ono874pqe8jqkl0iltqcv009aac/te6pk2jhhoghht8m39afres3snrer1j4/1754732775000/drive/08425364319179551133/ACFrOgC8Zpafff5PdKoXc_1GWYcXWjjJ5SfeiTdjoDrEZW7dksiN-_NRf3HcQtofpvswnH6i6V1zh8YrjQ6PbrTHrkUNm43mfmlL0FqQk-VerqANIsVbez-xkQcZ0j8zl_oyzkbfhDl1BXxq5y6kJ2o8_mSGEw3nVLelvbgfgRMYmaJU-DBdseNiadIZT13sD3AqOqYFjxlPPAXgRjxqzyYsWV8P1y-m3oGaMU2cQw==?print=true",
  };
  return (
    <section id="resume" className="flex  md:flex-row flex-col bg-secondary px-5">
      <div className="py-5 md:w-1/2 flex justify-center md:justify-end  ">
        <img className="w-[300px] rounded-lg" src={ResumeImg} />
      </div>
      <div className=" md:w-1/2 flex  justify-center">
        <div className="flex flex-col justify-center text-white">
          <h1 className="text-4xl text-white mb-5 border-[#5155e3]  border-b-4 w-[140px]  font-bold">
            Resume
          </h1>
          <p className="pb-5">
            You can show me my resume{" "}
            <a
              className="bg-primary py-3 px-5 font-bold  border-white hover:border-2  rounded"
              href={config.link}
            >
              Download
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Resume;
