import Logo from "../assets/Pictures/Logo.png";
import { ChevronDown } from 'lucide-react';

const Footer = () => {
  return (
    <div className=" footer bg-[#043873] text-white p-10  w-full mt-10 ">
      <div className="textfooter flex flex-col justify-center items-center gap-5">
        <h1 className="text-5xl font-bold  mt-10 "> Try WorkSpace Today </h1>
        <p className="text-center">
          lore ipsum dolor sit amet consectetur adipisicing elit. Omnis eos
          placeat corrupti officiis optio asperiores <br /> perspiciatis est
          laudantium? Dolor, laboriosam?
        </p>
        <button className="bg-[#00A3FF] text-white px-5 py-2 rounded-lg mt-5 ">
          Get Started
        </button>
        <h3>On a big team? Contact Sales</h3>
        <div className="icon flex justify-between gap-7 items-center">
          <h1>Apple</h1>
          <h1>Apple</h1>
          <h1>Apple</h1>
        </div>
      </div>

      <div className="footerContent flex justify-center  mt-30  gap-15 ">
        <div className="logocont flex flex-col justify-center gap-4 ">
          <div className="logo  w-fit ">
            <img src={Logo} alt="" />
          </div>
          <p className="  w-fit">Lorem ipsum dolor sit amet consectetur  <br />adipisicing elit. Deserunt
        omnis numquam nulla modi, <br /> veniam impedit consectetur quod dolorem sunt
        amet, !</p>
        </div> 

        <div className="logocont flex flex-col justify-center gap-4 ">
           <h1 className=" font-medium text-xl">Product</h1>
           <ol>Overview</ol>
           <ol>Pricing</ol>
           <ol>Customer Stories</ol>
        </div>

        <div className="logocont flex flex-col justify-center gap-4 ">
           <h1 className=" font-medium text-xl">Resources</h1>
           <ol>Blog</ol>
           <ol>Guides & Tutorial</ol>
           <ol>Help Center</ol>
        </div>

        <div className="logocont flex flex-col justify-center gap-4 ">
           <h1 className=" font-medium text-xl mb-6">Company</h1>
           <ol>About us</ol>
           <ol>Careers</ol>
           <ol>Media Kit</ol>
        </div>
        
        <div className="contfooter flex flex-col items-center  gap-4  w-56">
            <h1 className="text-2xl font-medium">Try it Today</h1>
            <p>Lorem ipsum dolor sit amet.</p>
            <button className="bg-blue-500 text-white w-fit px-3 py-1 rounded hover:bg-blue-600 transition duration-300">
                Start Today
                <span className="ml-1">→</span>
              </button>
        </div>
      </div>
      <br  /> <br  /> <br  />
      <hr  />

      <div className="lastfooter ">
        <div className="textlast flex justify-center gap-15  px-4 py-3 ">
           <a
          href="#"
          className="flex gap-1  text-gray-300 font-medium hover:text-gray-500 transition duration-300"
        >
         English
          <span className="mt-1 ">< ChevronDown  size={15}/></span>
        
        </a>
        <h1>Terms and  Privacy</h1>
        <h1> Security</h1>
        <h1> Status</h1>
        <h1>@ 2026 WhiteSpace LLC</h1>
        </div>
        
      </div>
    </div>
  );
};

export default Footer;
