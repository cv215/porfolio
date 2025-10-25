import Title from "./Title";
import img1 from "../assets/projects/Creer-site-gratuit-896x596.webp";
import img2 from "../assets/projects/Capture d’écran 2025-10-21 233543.png";
import img3 from "../assets/projects/cropped-ispisa (1).png";
import { Github, Video } from "lucide-react";
import v1 from "../assets/video/WhatsApp Video 2025-10-21 at 09.16.19.mp4"
const projects = [
    {
        id: 1,
        title: "realisation d'un site web d'étude ",
        description: "réalisé pour aider les jeunes camerounais à facilement reussir à l'école",
        technologies: ['php', 'laravel', 'mysql'],
        demoLink: v1,
        repoLink: "https://mabiblioth.com",
        image: img1,
    },
        {
        id: 2,
        title: "realisation d'un site web de gestion bancaire",
        description: "j'ai realisé ce site web dans le but d'aider les banque à la gesion de leurs clients",
        technologies: ['SpringBoot en back-end ', 'Angular en front-end'],
        demoLink: "#",
        repoLink: "#",
        image: img2,
    },
        {
        id: 3,
        title: "realisation d'un site web de gestion de stock",
        description: "j'ai realisé ce site dans le but de gerer la gestion de stock dans une entreprise",
        technologies: ['SpringBoot', 'Angular'],
        demoLink: "#",
        repoLink: "#",
        image: img3
    },
];

const Project = () => {
  return (
    <div className="mt-10">
        <Title title="Mes Projects"/>
        <div className="grid md:grid-cols-3 gap-4">
            {
                projects.map((project) =>(
                    <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl
                    shadow-lg">
                        <img src={project.image} alt={project.title} 
                        className="w-full rounded-xl h-56 object-cover"/>
                        <div>
                            <h1 className="my-2 font-bold">
                                {project.title}
                            </h1>
                            <p className="text-sm">
                                {project.description}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 my-3">
                            {project.technologies.map((tech) =>(
                                <span className="badge badge-warning badge-sm">
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex">
                            <a className="btn btn-warning w-2/3" href={project.demoLink}>
                                Demo
                                <Video className="w-4"/>
                            </a>

                              <a className="btn btn-neutral w-1/3 ml-2" href={project.repoLink}>
                                <Github className="w-4"/>
                            </a>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Project