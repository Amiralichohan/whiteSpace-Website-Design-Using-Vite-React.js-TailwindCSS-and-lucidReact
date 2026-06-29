import hero from "../assets/Pictures/Hero.jpeg";
import element from "../assets/Pictures/element.png";

const Hero = () => {
  return (
    <div className="back  " style={{ backgroundImage: `url(${element})`, backgroundSize: "cover" }}>
       <div className="Hero flex justify-between p-10 ">
      <div className="head p-10  ">
        <div className="heading text-white text-6xl font-bold  ">
          Get More Done with,
          <span className=" text-black">whitepace</span>
        </div>
       <p className="text-white text-lg mt-5  ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, ullam. Lorem ipsum dolor sit amet. </p>
       <button className="bg-blue-500 text-white px-4 py-2 mt-5 rounded hover:bg-blue-600 transition duration-300">
            Try whiteSpace Free 
            <span className="ml-2">→</span>
          </button>
      </div>
      

      <div className="image w-190 p-1 px-15 shadow-xl rounded-lg bg-white">
        <img src={hero} alt="Hero" />
      </div>
       
    </div>
    </div>
   
    
  );
};

export default Hero;
