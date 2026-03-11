import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-red-200 w-full justify-center   flex-col h-screen">
      <div className="bg-white w-full h-20 scroll-behavior: smooth; fixed  justify-end items-center flex">
         <div className="w-20 h-11 me-310 text-2xl text-black font-extrabold">
          <h1>JS</h1>
          </div> 

          


          <div className=" font-bold hover:bg-gray-100 rounded-xl scroll-mt-20 text-black w-20 h-11 me-2 justify-center items-center flex">
            <a href="#Home"><h1>Home</h1></a>
           </div>
    

        <div className="font-bold  hover:bg-gray-100 rounded-xl scroll-behavior: smooth; text-black w-20 h-11 me-2 justify-center items-center flex">
         <a href="#Sobre"> <h1>Sobre</h1></a>
        </div>

        <div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
         <a href="#Skills"> <h1>Skills</h1> </a>

        </div><div className="font-bold  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-2 justify-center items-center flex">
         <a href="#Projetos"> <h1>Projetos</h1> </a>
        </div>

          
            <div className="font-bold scroll-mt-20  hover:bg-gray-100 rounded-xl text-black w-20 h-11 me-20 justify-center items-center flex">
             <a href="#Contato"> <h1>Contato</h1> </a>
            </div>
      </div>

      

        {/*Home*/}
        <section id="Home">
       <div className="bg-amber-200 h-228 w-full ">

            <Image
  src="/joker.jpg"
  alt="Foto do perfil"
  width={20000}
  height={900}
  className="w-full"
/>

       </div>
       </section>

          {/*Sobre*/}
          <section id="Sobre">
          <div className="bg-amber-600 h-227 w-full"></div>
          </section>

          {/*Skills*/}
          <section id="Skills">
            <div className="bg-amber-900 h-227 w-full"></div>
            </section>   

                {/*Projetos*/} 
              <section id="Projetos">           
              <div className="bg-amber-800 h-227 w-full"></div>
              </section>

                  {/*Contato*/}
                  <section id="Contato">              
                  <div className="bg-amber-700 h-227 w-full scroll-smooth"></div>
                  </section>





    </div>
  );
}
