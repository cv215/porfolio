import { Container } from "lucide-react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-center md:justify-start">
      <nav
        className="bag-slate-800 shadow-lg bg-black
        flex items-center justify-around py-3 px-32 fixed top-0 left-0 w-full"
      >
          <a
            href="#"
            className="flex items-center text-white font-bold text-6xl md:text-xl"
          >
            <Container className="mr-2 text-white-300" />
            PORT <span className="text-warning">FOLIO</span>
          </a>
        <ul className="hidden md:flex space-x-4">
          <li>
            <Link to="/" className=" font-light text-sky-300 rounded-2xl text-lg py-1 px-3">
              <a href="" className="btn btn-sm btn-ghost">
                Acceuil
              </a>
            </Link>
          </li>
          <li>
            <Link to="/about" className=" font-light text-sky-300 rounded-2xl text-lg py-1 px-3">
              <a href="" className="btn btn-sm btn-ghost">
                A propos
              </a>
            </Link>
          </li>
          <li>
            <Link to="/experiences" className=" font-light text-sky-300 rounded-2xl text-lg py-1 px-3">
              <a href="" className="btn btn-sm btn-ghost">
                Mes experiences
              </a>
            </Link>
          </li>
          <li>
            <Link to="/project" className=" font-light text-sky-300 rounded-2xl text-lg py-1 px-3">
              <a href="" className="btn btn-sm btn-ghost">
                Mes projects
              </a>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};
export default Navbar;
