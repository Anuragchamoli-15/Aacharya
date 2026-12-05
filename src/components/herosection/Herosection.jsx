import style from "./Herosection.module.css";
import mobileStyle from "./HerosectionMobie.module.css";
import logo from "../../assets/logo.png";
import swastik from "../../assets/swastik.png";
import saturn from "../../assets/saturn.png";
import Rashi from "../../assets/12-Rashi.png";
import starsing from "../../assets/starsing.png";
import mandal from "../../assets/mandal.png";
import { Link } from "react-router-dom";

function Herosection() {
  return (
    <>
      <div className={`${style.Container} ${mobileStyle.Container}`}>
        <div className={`${style.heroLogo} ${mobileStyle.heroLogo}`}>
          <div className={`${style.logo} ${mobileStyle.logo}`}>
            <img src={logo} alt="logo" />
          </div>

          <h1>Acharya</h1>
          <p>|| श्रद्धा से संस्कार ||</p>
        </div>
        <div
          className={`${style.rotateBackground} ${mobileStyle.rotateBackground}`}
        >
          <img src={swastik} alt="" />
          <img src={swastik} alt="" />
          <img src={swastik} alt="" />
          <img src={swastik} alt="" />
          <img src={swastik} alt="" />
        </div>
        <h2 className={`${style.tagLine} ${mobileStyle.tagLine}`}>
          वैदिक ज्ञान एवं सनातन संस्कृति का दिव्य संगम
        </h2>
        <p className="text-[#f5e6c8] absolute top-[27em] ">
          "वैदिक पूजन एवं ज्योतिष का संगम"
        </p>
        <div className={`${style.saturnBg} ${mobileStyle.saturnBg}`}>
          <img src={saturn} alt="" />
        </div>
        <div
          className={`${style.saturnBg} ${style.rashi} ${mobileStyle.saturnBg} ${mobileStyle.rashi}`}
        >
          <img src={Rashi} alt="" />
        </div>
        <div className={`${style.starsing} ${mobileStyle.starsing}`}>
          <img src={starsing} alt="" />
        </div>

        <div className="absolute top-[18em] right-[28em] w-[300px] opacity-[0.08] pointer-events-none">
          <img src={mandal} alt="" className="w-full h-full object-contain" />
        </div>

        <div className="flex justify-center items-center gap-5 mt-8 absolute top-[33em]">
          <Link
            to="/services"
            className="!px-8 !py-3 rounded-full bg-[#d4af37] !text-[#171717] 
    font-semibold text-lg border-2 border-[#d4af37]
    hover:bg-transparent hover:text-[#d4af37]
    transition-all duration-300 shadow-lg hover:-translate-y-1 !no-underline"
          >
            हमारी सेवाएँ देखें
          </Link>

          <Link
            to="/contact"
            className="!px-8 !py-3 rounded-full bg-transparent !text-[#f5e6c8]
    font-semibold text-lg border-2 border-[#d4af37]
    hover:!bg-[#d4af37] hover:!text-[#171717]
    transition-all duration-300 hover:-translate-y-1 !no-underline"
          >
            संपर्क करें
          </Link>
        </div>
      </div>
    </>
  );
}

export default Herosection;
