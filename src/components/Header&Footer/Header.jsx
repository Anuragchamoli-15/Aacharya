import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { CircleUserRound, House, Info } from "lucide-react";

function HeaderBar() {
  return (
    <header className="fixed top-0 left-0 z-[1000] w-full bg-[#1c1c1c] shadow-[0_2px_10px_rgba(0,0,0,0.3)] border-b border-[#d4af37]">

      <nav className="flex !h-[77px] w-[94%] max-w-[1400px] mx-auto items-center justify-between md:h-[55px] md:w-[90%]   ">

        {/* Logo and Heading */}
        <div className="flex items-center">

          {/* <div className="mb-1 w-[80px]">
            <img src={logo} alt="logo" className="w-full" />
          </div> */}

          <div className="mb-1 flex flex-col items-center justify-center">
            <h1 className="m-0 font-['Cinzel'] !text-[30px] font-semibold !text-[#d4af37] ">
              Acharya
            </h1>

            <p className="m-0 text-[10px] text-[#f5e6c8]">
              || यतो धर्म ततो जय ||
            </p>
          </div>

        </div>

        {/* Navigation Links */}
        <ul className="m-0 flex list-none items-center gap-[18px] p-0 md:gap-[50px]">

          <li className="flex flex-col items-center justify-center group">
            <House size={22}  className=" group-hover:!text-[#e0ba3f] text-[#f5e6c8]" />
            <Link
              to="/"
              className="text-[13px] font-medium !text-[#f5e6c8] !no-underline transition-colors duration-300 group-hover:!text-[#e0ba3f] md:text-base"
            >
              Home
            </Link>
          </li>

          <li className="flex flex-col group items-center">
            <CircleUserRound size={22}className=" group-hover:!text-[#e0ba3f] text-[#f5e6c8]" />
            <Link
              to="/contact"
              className="text-[13px] font-medium !text-[#f5e6c8] !no-underline transition-colors duration-300 group-hover:!text-[#e0ba3f] md:text-base"
            >
              Contact
            </Link>
          </li>

          <li className="flex group flex-col items-center">
            <Info size={22} className=" group-hover:!text-[#e0ba3f] text-[#f5e6c8]"/>
            <Link
              to="/about"
              className="text-[13px] font-medium !text-[#f5e6c8] !no-underline transition-colors duration-300 group-hover:!text-[#e0ba3f] md:text-base"
            >
              About
            </Link>
          </li>

        </ul>

      </nav>
    </header>
  );
}

export default HeaderBar;