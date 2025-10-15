import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

/* const data = [
  { menu: "About" },
  { menu: "Services", link: true, addres: ["Components", "Job"] },
  { menu: "Blog", link: true },
  { menu: "Rescourses" },
  { menu: "Contact Us" },
]; */

function Navigation({ data }) {
  return (
    <>
      <NavigationMenu viewport={false} className={"text-base "}>
        <NavigationMenuList>
          {data.map((item, i) => {
            if (item.link) {
              return (
                <NavigationMenuItem key={i}>
                  <NavigationMenuTrigger
                    className={`sm:text-xs md:text-base lg:text-lg xl:text-xlfont-light text-white bg-transparent font-light  focus:bg-green-400 cursor-pointer`}
                  >
                    {item.menu}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className={"focus:bg-green-400"}>
                    <ul
                      className={`grid w-[200px] gap-4 focus:bg-transparent `}
                    >
                      <li>
                        {item.addres ? (
                          item.addres.map((item, j) => {
                            if (item) {
                              return (
                                <NavigationMenuLink
                                  key={j}
                                  asChild
                                  className={` hover:bg-green-400 font-light sm:text-xs md:text-base lg:text-lg xl:text-xl `}
                                >
                                  <a
                                    href="#"
                                    className={
                                      " font-light  text-black sm:text-xs md:text-base lg:text-lg xl:text-xl "
                                    }
                                  >
                                    {item}
                                  </a>
                                </NavigationMenuLink>
                              );
                            }
                          })
                        ) : (
                          <>
                            <NavigationMenuLink
                              asChild
                              className={
                                "hover:bg-green-400 font-light sm:text-xs md:text-base lg:text-lg xl:text-xl"
                              }
                            >
                              <a
                                href="#"
                                className={
                                  "font-light text-black sm:text-xs md:text-base lg:text-lg xl:text-xl"
                                }
                              >
                                Documentation
                              </a>
                            </NavigationMenuLink>
                            <NavigationMenuLink
                              asChild
                              className={"hover:bg-green-400 font-light"}
                            >
                              <a
                                href="#"
                                className={
                                  "font-light  text-black sm:text-xs md:text-base lg:text-lg xl:text-xl"
                                }
                              >
                                Blocks
                              </a>
                            </NavigationMenuLink>
                          </>
                        )}
                      </li>

                      {/*                       <li>
                        <NavigationMenuLink asChild>
                          <a href="#">Documentation</a>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <a href="#">Blocks</a>
                        </NavigationMenuLink>
                      </li> */}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              );
            }

            return (
              <NavigationMenuItem key={i}>
                <NavigationMenuLink
                  className={`font-light  text-white cursor-pointer sm:text-xs md:text-base lg:text-lg xl:text-xl hover:bg-green-400`}
                >
                  {item.menu}
                </NavigationMenuLink>
                <NavigationMenuContent>
                  <NavigationMenuLink
                    className={
                      "text-white font-light hover:bg-green-400 cursor-pointer sm:text-xs md:text-base lg:text-lg xl:text-xl"
                    }
                  >
                    {item.menu}
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}

export default Navigation;
