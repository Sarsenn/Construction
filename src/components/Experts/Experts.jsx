function Experts() {
  return (
    <div className="w-40 absolute top-[70%]">
      <div className="flex relative">
        <a
          href="#"
          className="absolute block border-2 overflow-hidden rounded-full w-20 transition-transform duration-300 hover:-translate-y-2 h-20"
        >
          <img src="/public/expert.webp" alt="expert" />
        </a>
        <a
          href="#"
          className="absolute block border-2 left-15 overflow-hidden rounded-full transition-transform duration-300 hover:-translate-y-2  w-20 h-20 "
        >
          <img src="/public/expert1.webp" alt="expert" />
        </a>
      </div>
      <a
        href="#"
        className="block absolute top-20 left-3 text-white text-sm text-center font-extralight"
      >
        Contacs our expert
      </a>
    </div>
  );
}

export default Experts;
