import Title from "./Title"
import imgCSS from "../assets/maitrise/css.png";
import imgHTML from "../assets/maitrise/html.png";
import imgREACT from "../assets/maitrise/react.png";
import imgANGULAR from "../assets/maitrise/angular.png";
import imgSPRINTBOOT from "../assets/maitrise/springboot.png";
import imgDJANGO from "../assets/maitrise/django.png";
import Pipa from "../assets/maitrise/images.png"
const skills = [
    {
        id: 1, 
        name: "CSS",
        image: imgCSS
    },
    {
        id: 2,
        name: "HTML",
        image: imgHTML
    },
    {
        id: 3,
        name: "ANGULAR",
        image: imgANGULAR
    },
        {
        id: 4,
        name: "REACT",
        image: imgREACT
    },
        {
        id: 5,
        name: "SPRINTBOOT",
        image: imgSPRINTBOOT
    },
        {
        id: 6,
        name: "DJANGO",
        image: imgDJANGO
    },
];

const experiences = [
        {
        id: 1,
        role: " Stage académique en sécurité des systèmes bancaire",
        company: "CCA-BANK",
        period: "septembre 2024 novembre 2024",
        description: [
            "j'ai commencé à dévélopper une application bancaire dans le but de proposer à la banque",
            "j'avai pour mission l'installation des systèmes d'exploitation, la connection des ordinateurs en réseau et la mise à jour complet des ordinateurs",
        ],
        image: Pipa,
    },
]
const Experiences = () => {
  return (
    <div className="my-20" id="experiences">
        <Title title="Experiences"/>
        <div className="flex flex-col-reverse md:flex-row justify-center items-center">
            <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3 mt-4 md:mt-0" >
                {
                    skills.map((skill) =>(
                        <div key={skill.id} className="flex justify-center items-center 
                        flex-col">
                            <div className="w-24 h-24 p-2 rounded-full border-2 border-warning ">
                                <img src={skill.image} alt={skill.name} 
                                className="object-cover rounded-full h-full w-full" />
                            </div>
                            <span className="mt-2 text-sm">{skill.name}</span>
                        </div>
                    ))
                }
            </div>
            <div className="md:ml-4 flex flex-col space-y-4">
                {experiences.map((experience) => (
                    <div key={experience.id} className="flex flex-col bg-base-200 p-5
                     rounded-xl shadow-lg">
                        <div className="flex items-center">
                            <img src={experience.image} alt={experience.company} 
                            className="object-cover h-10 w-10"/>
                            <div className="ml-4">
                                <h1 className="text-xl text-warning font-bold">
                                    {experience.role}, {experience.company}
                                </h1>
                                <span className="text-sm">
                                    {experience.period}
                                </span>
                            </div>
                        </div>
                        <ul className="list-disc ml-16 mt-2">
                            {
                                experience.description.map((desc, index) => (
                                    <li key={index}>
                                        {desc}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Experiences