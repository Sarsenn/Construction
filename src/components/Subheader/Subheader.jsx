import Experts from "../Experts/Experts";
import Progress from "../Progress/Progress";
import Prosseblock from "../Progress/Prosseblock";
function Subheader() {
  return (
    <>
      <div className="subheader">
        <h1 className="font-bold text-7xl text-white text-center mt-30">
          We are Buildind a <br />{" "}
          <span className="bg-gradient-to-r from-[#04dd7e] via-[#69e186] to-[#d9e49f] bg-clip-text text-transparent">
            Sustainable Future
          </span>
        </h1>
        <p className="text-white text-lg font-extralight text-center mt-7">
          Commited to innovative practies and eco-friendly solutions.
        </p>
      </div>
      <Prosseblock />
      <Experts />
    </>
  );
}

export default Subheader;
