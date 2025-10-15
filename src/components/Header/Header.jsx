import { Container } from "lucide-react";
import Navigation from "../Nav/Navigation";
import { Button } from "@/components/ui/button";
import Logo from "../Logo/Logo";
import BurgerMenu from "../BurgerMenu/BurgerMenu";
import Arrow from "../Arrow/Arrow";
import { useEffect, useState } from "react";
import Subheader from "../Subheader/Subheader";
const data = [
  { menu: "About" },
  { menu: "Services", link: true, addres: ["Components", "Job"] },
  { menu: "Blog", link: true },
  { menu: "Rescourses" },
  { menu: "Contact Us" },
];
function Header() {
  const [active, setActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);

    // проверить сразу при загрузке
    handleResize();

    // слушатель изменения окна
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="min-h-screen bg-[url('/bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="container mx-auto max-sm:px-5">
        <div className="header  flex items-center justify-between max-lg:justify-center max-sm:justify-between pt-3">
          <Logo />

          <div className=" gap-2.5 hidden lg:flex">
            <Navigation data={data} />
            <Button
              className={
                "rounded-full w-fit p-5 bg-green-400 font-semibold sm:text-xs md:text-base lg:text-lg xl:text-xl cursor-pointer hover:bg-white hover:text-black"
              }
            >
              Let's Talk
            </Button>
          </div>

          {isMobile ? (
            <Arrow active={active} setActive={setActive} head={true} />
          ) : null}
        </div>
        <Subheader />
      </div>
      {isMobile ? (
        <BurgerMenu data={data} active={active} setActive={setActive} />
      ) : null}
    </div>
  );
}

export default Header;
