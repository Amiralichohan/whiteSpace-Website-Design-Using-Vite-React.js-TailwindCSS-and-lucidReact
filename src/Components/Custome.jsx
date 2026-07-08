

export const Custome = () => {
  return (
    <div className="section">
      <div className="Container  w-full h-135 flex mt-10 px-5 gap-6 ">
        <div className="picture w-160 px-18 py-15   rounded-md ">
          <img className="rounded-3xl shadow-indigo-700 shadow-2xl " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1PFrzWUyVE6UBo0QwMceSz3IK7DA-ySml-WbX4Xiq4g&s=10" alt="" />
        </div>
        <div className="head  flex-col  px-22 py-40 ">
          <div className="heading text-6xl font-bold  ">Custome it Your needs</div>
          <p className="text-lg mt-6   ">
            Images, videos, PDFs and audio files are supported. <br /> Create
            math expressions and diagrams directly from the app. Take photos
          </p>
          <button className="mt-6 bg-blue-500  px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
            Let's Go
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    
    </div>
  );
};
