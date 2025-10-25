import { useEffect, useRef } from "react"
import Typed from "typed.js";


const TypedText: React.FC = () => {
    const el = 
    useRef<HTMLSpanElement>(null);
    const typed = useRef<Typed | null>(null);
    useEffect(()=>{
        if(el.current){
            typed.current = new Typed(el.current, {
                strings: ['Bonjour et bienvenue dans mon portfolio', "je m'appelle GAETAN"],
                typeSpeed: 50,
            });
        }
          return ()=>{
    typed.current?.destroy();
  };
    }, []);
    return <span ref={el} className="text-orange-500"/>;
};

export default TypedText;