import Title from "./Title"
import img from '../assets/IMG-20241118-WA0006.jpg'
import { CalendarSync, LetterText, Paintbrush } from "lucide-react"

const aboutSections = [
    {
        id: 1,
        title: "Licence professionnelle en Technologies Option Génie Logiciel",
        description: "éffectuer à ISPISA situé derrière usine bastos, j'ai réalisé plusieurs project pendant mon cursus en 2025 ",
        icon: <LetterText className="text-warning scale-150"/>,
    },
    {
        id: 2,
        title: "Prepa 2",
        description: "éffectuer à l'IUSM de yaoundé, j'ai appris approfondis mes bases en programmation et du web en 2024",
        icon: <CalendarSync className="text-warning scale-150"/>,
    },
        {
        id: 3,
        title: "Prepa 1",
        description: "éffectuer à l'IUSM de yaoundé, j'ai appris le langage utilisé par ordinateur et les bases de la programmation en 2023",
        icon: <CalendarSync className="text-warning scale-150"/>,
    },
    {
        id: 4,
        title: "Formation en Programmation",
        description: "pendant cette formation en 2022, j'ai appris à concevoir les sites web statiques",
        icon: <Paintbrush className="text-warning scale-150"/>,
    },
        {
        id: 5,
        title: "Formation en Architecture des ordinateurs",
        description: "pendant cette formation en 2021, j'ai appris l'architecture des ordinateurs",
        icon: <Paintbrush className="text-warning scale-150"/>,
    },
];
const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md: mb-32">
        <Title title="A propos"/>
        <div className="mb-10 md:h-screen flex judtify-center items-center">
            <div className="hidden md:block">
               <img src={img} alt="" className="w-96 object-cover rounded-xl"/>
            </div>
            <div className="md:ml-4 space-y-4 mt-48">
                {aboutSections.map((section) =>(
                    <div key={section.id} className="flex flex-col flex-row 
                     items-center bg-base-100 p-2 rounded-xl md:w-96 shadow-xl">
                        <div className="mb-2 md:mb-0">
                            {section.icon}
                        </div>
                        <div className="md:ml-4 text-center md:text-left">
                            <h2 className="text-xl font-bold mb-1">
                                {section.title}
                            </h2>
                            <p className="text-sm">
                                {section.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default About