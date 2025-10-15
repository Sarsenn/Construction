import { act, useState } from "react";
import LeftIcon from "../../../public/left.svg?react";
function Arrow({ active, setActive, head }) {
  return (
    <div
      onClick={() => setActive(!active)}
      className={`absolute rounded-full w-12 h-12 border-4 max-sm:w-8 max-sm:h-8 border-gray-500/20 p-1  ${
        head
          ? "right-5 rotate-180 hover:rotate-130 bg-white"
          : "left-3 hover:rotate-45 "
      } top-3.5 cursor-pointer hover:bg-green-400 hover:border-gray-500/50 transition duration-300 block lg:hidden`}
    >
      <LeftIcon />
    </div>
  );
}

export default Arrow;
