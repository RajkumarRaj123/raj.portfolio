import WebsiteImg1 from "../assets/ecommerce.jpg";
import WebsiteImg2 from "../assets/food.jpg";
import WebsiteImg3 from "../assets/website.jpg";

const Projects = () => {
  const config = {
    projects: [
      {
        image: WebsiteImg1,
        description: " A Ecommerce website.Build with MERN Stack.",
        link: "https://github.com/RajkumarRaj1/ProductsApi",
      },
      {
        image: WebsiteImg2,
        description: "A food ecommerce website swiggy.Built with Node.js",
        link: "",
      },
      {
        image: WebsiteImg3,
        description: "Basic blog website.Build with node.js and monoDB",
        link: "",
      },
    ],
  };
  return (
    <section
      id="projects"
      className="flex flex-col px-20 py-20 justify-center bg-primary text-white"
    >
      <div className="w-1/2">
        <div className="flex  flex-col px-10 py-5">
          <h1 className="text-4xl text-white mb-5 border-[#2b2d77]  border-b-4 w-[150px]  font-bold">
            Projects
          </h1>
          <p>
            These are some of my projects.I have build these with react,MERN and
            css check them out
          </p>
        </div>
      </div>
      <div className="w-full ">
        <div className="flex flex-col md:flex-row gap-5 px-10">
          {config.projects.map((project) => (
            <div className="relative">
              <img
                className="h-[200px] w-[500px] rounded"
                src={project.image}
              />
              <div className="absolute  left-0 right-0 bottom-0 top-0 bg-secondary duration-600  opacity-0 hover:opacity-100">
                <p className="text-center px-5 py-5">{project.description}</p>
                <div className="flex justify-center">
                  <a
                    className="bg-primary py-3 px-5 font-bold  border-white hover:border-2  rounded"
                    target="_blank"
                    href={project.link}
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
