import extension from "../assets/Pictures/Extension.png";

const Extension = () => {
  return (
    <div className="section">

        <div className="Container bg-[#043873] w-full h-130 flex" >
            <div className="head  flex-col  px-18 py-40      ">
                      <div className="heading text-6xl font-bold text-white    ">
                        Use as Extension
                        
                      </div>
                      <p className="text-lg mt-6 text-white  ">
                        Images, videos, PDFs and audio files are supported. <br /> Create math
                        expressions and diagrams directly from the app. Take photos 
                      </p>
                      <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
                        Let's Go
                        <span className="ml-2">→</span>
                      </button>
                    </div>

                    <div className="picture h-100 w-110 m-10 mt- shadow-2xl rounded-md">
                        <img className=" rounded-2xl shadow-2xs" src={extension} alt="Extension" />
                    </div>
          
        </div>

        
        
    </div>
  )
}

export default Extension
