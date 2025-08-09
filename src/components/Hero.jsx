import HeroImg from "../assets/hero.png";
import { AiOutlineTwitter,AiOutlineFacebook,AiOutlineLinkedin } from "react-icons/ai";

export default function Hero() {
  const config = {
    subtitle: "I am a full stack developer and designer",
    twitter: "https://www.twitter.com/@Rajkumar05919485/",
    facebook: "https://www.facebook.com/profile.php?id=100020993929993",
    linkedin: "https://www.linkedin.com/in/rajkumar-sekar-92598a188",
  };
  return (
    <section className="flex flex-col md:flex-row bg-primary px-5 py-32 justify-center">
      <div className="md:w-1/2 flex flex-col">
        <h1 className=" text-white text-6xl font-display">
          Hi,
          <br /> I am <span className="text-black">LS</span> Rajkumar
          <p className="text-2xl">{ config.subtitle}</p>
        </h1>
        <div className="flex">
          <a href="#" className="pr-5 hover:text-white">
            <AiOutlineTwitter size={40} />
          </a>
          <a href="#" className="pr-5 hover:text-white">
            <AiOutlineFacebook size={40} />
          </a>
          <a href="#" className="pr-5 hover:text-white">
            <AiOutlineLinkedin size={40} />
          </a>
        </div>
      </div>
      <img className="md:w-1/3  background:none" src={HeroImg} />
    </section>
  );
}
