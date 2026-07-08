import { Quote,Dot } from "lucide-react";
const Client = () => {
  return (
    <div className="clientSection-page ">
      <div className="content bg-[#043873] h-140 w-full mt-30">
        <div className="frame px-10 py-15 flex gap-4   ">
          <div className="image w-1/2 h-100 px-8  ">
          <img className="rounded-3xl shadow-indigo-700 shadow-2xl " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1PFrzWUyVE6UBo0QwMceSz3IK7DA-ySml-WbX4Xiq4g&s=10" alt="" />
          </div>
          <div className="image  w-1/2  p-10">
            <div className="content space-y-5">
              <h1 className="text-6xl font-medium mb-6 text-white  ">
                Work with your favorite Apps Using WhiteSapce
              </h1>
              <p className=" text-white  ">
                We take your data seriously. That's why we built our platform
                with security and privacy at the forefront Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Eum, nulla..
              </p>
              <button className="bg-blue-500 text-white px-4 py-2 mt-5 rounded hover:bg-blue-600 transition duration-300">
                Try whiteSpace Free
                <span className="ml-2">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="content  h-140 w-full mt-20">
        <div className="text flex justify-center text-6xl font-medium">
          <h1>What our Clients Says</h1>
        </div>
        <div className="containerCli flex justify-between gap-10 px-8 mt-10">
          <div className="cont1  w-1/3 h-100 p-10 rounded-2xl shadow-gray-600 shadow-lg">
            <div className="textContent">
              <div className="icon rotate-x-180  text-blue-800 flex justify-between">
                <Quote size={40} />
              </div>
              <div className="text">
                <p className="mt-4">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum,
                  nulla. Lorem ipsum dolor sit amet consectetur adipisicing
                  elit. Eum, nulla.
                </p>
              </div>{" "}
              <br />
              <hr />
              <div className="profile flex justify-center gap-10 mt-8">
                <div className="imag bg-red-300 w-20 h-20 rounded-full"></div>
                <div className="name mt-4">
                  <h3 className="text-xl font-bold">John Doe</h3>
                  <p className="text-gray-500">CEO, Company Name</p>
                </div>
              </div>
            </div>
          </div>
          <div className="cont2  w-1/3 h-100 p-10 rounded-2xl shadow-gray-600 shadow-lg bg-blue-500">
            <div className="textContent">
              <div className="icon rotate-x-180   flex justify-between">
                <Quote size={40} />
              </div>
              <div className="text">
                <p className="mt-4 text-white">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum,
                  nulla. Lorem ipsum dolor sit amet consectetur adipisicing
                  elit. Eum, nulla.
                </p>
              </div>{" "}
              <br />
              <hr />
              <div className="profile flex justify-center gap-10 mt-8">
                <div className="imag bg-red-300 w-20 h-20 rounded-full"></div>
                <div className="name mt-4">
                  <h3 className="text-xl font-bold text-white">John Doe</h3>
                  <p className="text-gray-900">CEO, Company Name</p>
                </div>
              </div>
            </div>
          </div>
          <div className="cont3  w-1/3 h-100 p-10 rounded-2xl shadow-gray-600 shadow-lg">
            <div className="textContent">
              <div className="icon rotate-x-180  text-blue-800 flex justify-between">
                <Quote size={40} />
              </div>
              <div className="text">
                <p className="mt-4">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum,
                  nulla. Lorem ipsum dolor sit amet consectetur adipisicing
                  elit. Eum, nulla.
                </p>
              </div>{" "}
              <br />
              <hr />
              <div className="profile flex justify-center gap-10 mt-8">
                <div className="imag bg-red-300 w-20 h-20 rounded-full"></div>
                <div className="name mt-4">
                  <h3 className="text-xl font-bold">John Doe</h3>
                  <p className="text-gray-500">CEO, Company Name</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
     <div className="   mt-1 flex justify-center  ">
      <Dot size={60} color="blue"  />
      <Dot size={60} color="red"  />
      <Dot size={60} color="green" />
     </div>
    </div>
  );
};

export default Client;
