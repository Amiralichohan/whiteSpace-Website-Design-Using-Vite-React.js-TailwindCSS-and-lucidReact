import extension from "../assets/Pictures/Extension.png";

export const Custome = () => {
  return (
    <div className="section">
      <div className="Container  w-full h-135 flex mt-10">
        <div className="picture w-160 px-18 py-15   rounded-md ">
          <img
            className=" rounded-2xl shadow-2xs"
            src={extension}
            alt="Extension"
          />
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
