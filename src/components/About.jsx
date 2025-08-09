import AboutImg from "../assets/about.png";

const About = () => {
  const config = {
    line1:"Hi,my name is Rajkumar, I am a fullstack developer.I built in beautiful websites with tailwindcss and react.js",
    line2:"I am proficient in Frontend skills like React.js, Redux Tool Kit,Axios, Tailwind CSS,css3 and etc",
    line3:"In backend I know Node.js, Express.js,MongoDB and Mongoose"

  }
  return (
    <section id="about" className="flex  md:flex-row flex-col bg-secondary px-5">
      <div className="py-5 md:w-1/2  ">
        <img src={AboutImg} />
      </div>
      <div className=" md:w-1/2 flex  justify-center">
        <div className="flex flex-col justify-center text-white">
          <h1 className="text-4xl text-white mb-5 border-[#5155e3]  border-b-4 w-[170px]  font-bold">
            About Me
          </h1>
          <p className="pb-5">
            {config.line1}
          </p>
          <p className="pb-5">
           {config.line2}
          </p>
          <p className="pb-5">
        {config.line3}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
