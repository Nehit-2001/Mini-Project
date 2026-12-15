import Goals from "./components/Goals";
import Grow from "./components/Grow";
import Result from "./components/Result";
import Turnover from "./components/Turnover";

function App() {
  return (
    <>
      {/* Body */}
      <div className="w-screen h-screen">
        {/* Top */}
        <div className="flex flex-col items-center h-[25%]">
          <p className="mt-1 text-xs text-green-500">
            Improve Manager Productivity
          </p>
          <h1 className="text-3xl font-semibold flex flex-col items-center text-black">
            Empowered Managers, <span>Higher Performing Teams</span>
          </h1>
          <p className="flex flex-col items-center text-xs text-gray-400 mt-1">
            Make manager your highest point of leverage with productive
            <span>meetings, clear expectations, and accountability.</span>
          </p>
        </div>

        {/* Bottom */}
        <div className="flex h-[75%]">
          {/* Bottom Left */}
          <div className="relative w-[40%] border border-gray-200 rounded-2xl mx-5 bg-gray-50">
            <div className="flex flex-col items-center w-full">
              {/* Top */}
              <div className="w-[60%] mt-2">
                <Goals />
              </div>

              {/* Bottom */}
              <div className="w-[70%] mr-4 mt-4 gap-5">
                <h1 className="text-green-400 text-shadow-2xs font-semibold text-2xl mb-2">
                  OKRs & Goals
                </h1>
                <p className="flex-1 text-xs text-gray-400">
                  Focus individuals and teams on your company's top priorities,
                  tracking progress and risks each step of the way.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Right */}
          <div className="w-[60%] rounded-2xl">
            {/* Bottom Right Top */}
            <div className="h-[40%] border border-gray-200 bg-gray-50 rounded-2xl flex">
              <div className="flex flex-col p-6 gap-3 w-[40%]">
                <h1 className="text-xl font-semibold text-gray-700">Analytics</h1>
                <p className="text-xs text-gray-400">
                  Seamlessly connect performance review cycle results into
                  compensation decisions. creating fair and equitable pay
                  outcomes.
                </p>
              </div>
              <div className="w-[60%] p-0.5 pr-4 bg-white"><Result/></div>
            </div>

            {/* Bottm Right Bottom */}
            <div className="flex w-full h-[57%] mt-2">
              {/* Bottom Right Bottom Left */}
              <Grow/>

              {/* Bottom right Bottom Right */}
              
                <Turnover/>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
