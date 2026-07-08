
import Vector from "../assets/Pictures/vector.png";
import work from "../assets/Pictures/Work Together Image.png";

const ProjectMan = () => {
  return (
    <div>
      <div className="Hero flex mt-10 justify-between    ">
        <div className="head  m-7 flex-col px-15 py-20 w-200 h-120  ">
          <div className="heading text-6xl font-bold    ">
            Project <br /> Management
            <img className="w-90 px-6" src={Vector} alt="" />
          </div>
          <p className="text-lg mt-4  ">
            Images, videos, PDFs and audio files are supported. Create math
            expressions and diagrams directly from the app. Take photos with the
            mobile app and save them to a note.
          </p>
          <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
            Get Started your Project
            <span className="ml-2">→</span>
          </button>
        </div>

        <div className="image w-200 h-100 m-15 ">
          <img className="rounded-3xl shadow-indigo-300 shadow-2xl  " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmXa7fcWBj5V_sE1QFLNERVujS4ejDquyhKWc6jB9MOg&s=10" alt="" />
        </div>
      </div>

      <div className="work flex   p-10  justify-between   ">
        <div className="image w-140 h-140 m-8 ">
          <img src={work} alt="Project" />
        </div>
        <div className="content px-20 py-40 w-3/6 h-150  ">
        <h3 className="text-6xl font-bold mb-5">Work together</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis eos placeat corrupti officiis optio asperiores perspiciatis est laudantium? Dolor, laboriosam?</p>
        <button className="mt-5 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
            Try Now
            <span className="ml-2">→</span>
          </button>
        </div>
        
      </div>
      
    </div>
  );
};

export default ProjectMan;
