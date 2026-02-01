import React from "react";

export default function Navbar() {
  return (
    <div>
      <nav className="border-b border-gray-200 p-3 text-black z-10 backdrop-blur-sm bg-white/30 fixed w-full top-0 left-0">
        <div className="grid grid-flow-col gap-4 ">
          <div className="col-span-2 text-center text-xl font-bold flex justify-center items-center">
            Travel Guide
          </div>
          <div className="grid grid-flow-col col-span-1 gap-4 justify-center items-center">
            <div className="w-fit px-2 font-semibold">Home</div>
            <div className=" max-w-fit px-2 font-semibold">Explore</div>
          </div>
          <div className="col-span-1 flex justify-center gap-2">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-4xl font-semibold hover:bg-blue-700 transition">
              Sign Up
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
