import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-red-200 w-screen justify-center  flex-col h-screen">
      <div className="bg-white w-screen h-20  justify-end items-center flex">
        <div className=" font-bold hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
          <h1>Home</h1>
        </div>
        <div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
          <h1>Sobre</h1>
        </div><div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
          <h1>Skills</h1>
        </div><div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
          <h1>Projetos</h1>
        </div><div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-20 justify-center items-center flex">
          <h1>Contato</h1>
        </div>
      </div>
      <div className="bg-amber-200 h-207 w-screen "></div>
        <div className="bg-amber-600 h-227 w-screen"></div>
        <div className="bg-amber-900 h-227 w-screen"></div>
        <div className="bg-amber-800 h-227 w-screen"></div>
        <div className="bg-amber-700 h-227 w-screen"></div>





    </div>
  );
}
