import data from "../assets/Pictures/Data.png"
const Sponser = () => {
  return (
    <div className="Sponser mt-20 ">
      <div
        className="Datasection  mt-37 flex justify-between h-120 w-full p-10 gap-2.5 
      "
      >
        <div className="text Container w-1/2 h-full p-10">
          <div className="content space-y-5">
            <h1 className="text-6xl font-medium mb-4 ">
              100% Your Data
            </h1>
            <p className="text-gray-600  ">
              We take your data seriously. That's why we built our platform with
              security and privacy at the forefront Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum, nulla..
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 mt-5 rounded hover:bg-blue-600 transition duration-300">
              Try whiteSpace Free
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
        

        <div className="image  w-1/2 h-full p-10">
         <div className="image">
            <img src={data} alt="" />
          </div>
        </div>
      </div>

      <div className="sponserContent mt-10 ">
        <div className="textspon flex justify-center">
          <h1 className="text-5xl font-medium">Our Sponsers</h1>
        </div>

        <div className="imageslogo mt-20 flex justify-center gap-30 ">
          <img className="w-50 px-6" src="https://static-www.adweek.com/wp-content/uploads/files/new-google-logo-final-ep.jpg?w=600&h=315&crop=1" alt="" />
          <img className="w-50 px-6" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxwUGMThSMYygZoRtiJEmrL-06o0HboKs5IdnHgn73Sg&s=10" alt="" />
          <img className="w-50 px-6" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGPifIZBR01RSnT9Shln7tW-KOI0r_EBTNgGCqktvWXQ&s=10" alt="" />
          <img className="w-50 px-6" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-0g12n87eqjkgYZgNSCokzGLY8MtQ2lL4K1z6nAbUEA&s=10" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Sponser;
