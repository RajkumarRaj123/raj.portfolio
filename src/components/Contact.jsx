const Contact = () => {
  const config = {
    phone: "+91 9080927743",
    email: "rajkumarviratraj07583@gmail.com",
  };
  return (
    <section id="contact" className="flex  flex-col bg-primary px-5 py-32 justify-center text-white">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl text-white mb-5 border-[#2b2d77] border-b-4 w-[140px]  font-bold">
          Contact
        </h1>
        <p className="pb-5">If you want discuss more in detail, contact me</p>
        <p className="py-2">
          <span className="font-bold">Email :</span>
        {config.email}
        </p>
        <p className="py-2">
          <span className="font-bold">Phone :</span>
          {config.phone}
        </p>
      </div>
    </section>
  );
};

export default Contact;
