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
import { useState } from "react";
import Arrow from "../Arrow/Arrow";

function BurgerMenu({ data, active, setActive }) {
  return (
    <div
      className={`transition duration-300 ${
        active ? "translate-x-0" : "translate-x-full"
      } fixed top-0 right-0 max-sm:w-full 
        w-md h-screen flex justify-center bg-green-400 z-10 rounded-b-2xl rounded-s-2xl `}
    >
      <Arrow active={active} setActive={setActive} />
      <NavigationMenu>
        <NavigationMenuList
          className={"flex flex-col text-white font-semibold sm:text-1xl"}
        >
          {data.map((item, i) => {
            return (
              <NavigationMenuItem key={i}>
                <NavigationMenuLink className={"text-4xl "}>
                  {item.menu}
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export default BurgerMenu;
