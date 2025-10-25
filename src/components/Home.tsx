import { Mail } from "lucide-react"

import img from '../assets/IMG-20241118-WA0006.jpg'
import TypedText from "./TypedText"

const Home = ()=> {
  return (
    <header className="">
    <div className=" flex flex-col-reverse md:flex-row justify-center items-center
     md:my-32 my-10">
        <div className="flex flex-col">
            <h1 className="text-5xl md:text-5xl fond-bold text-center md:text-left mt-4 md:mt-0">
              <TypedText/>
            </h1>
            <p className="my-4 text-md text-center md: text-left">je suis un dévéloppeur full-stack depuis 3 ans,
            maitrissant SpringBoot,React,Angular,CSS,HTML et Django.
            </p>
            <a href="mailto: tangoua8@gmail.com" className="btn btn-warning md:w-fit">
              <Mail className="w-5 h-5"/>
              Contactez-moi
            </a>
        </div>
        <div className="md: ml-60">
          <img src={img} alt="" className="w-80 h-80 object-cover border-8 
          border-warning shadow-xl" 
          style={{
            borderRadius : "30% 70% 70% 30% / 67% 62% 38% 33%"
          }}/>
        </div>
    </div>
  </header>
  )
}
export default Home
