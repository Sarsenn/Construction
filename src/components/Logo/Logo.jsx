import HeadLogo from "../../../public/logo.svg?react";

function Logo() {
  return (
    <div className="logo flex items-center gap-5 max-sm:gap-2">
      <div className="wrapper rounded-[10px] bg-green-400 min-h-16 min-w-16 px-2.5 flex items-center justify-items-center max-sm:min-w-10 max-sm:min-h-10">
        <HeadLogo />
      </div>
      <p className="text-3xl font-semibold  text-white max-sm:text-xl ">
        Constructopia
      </p>
    </div>
  );
}

export default Logo;
