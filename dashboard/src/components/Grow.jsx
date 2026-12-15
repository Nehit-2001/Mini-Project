import { UserRound } from "lucide-react";
import React from "react";

function Grow() {
  return (
    <div className="relative flex flex-col h-62 border border-green-400 rounded-2xl">
      <div className="ml-2">
        <h1 className="text-xl font-semibold">Grow</h1>

      <p className="text-xs mt-1.5 text-gray-400 w-80">
        Increase growth and engagement with HireSphere's dynamic employee
        development tools.
      </p>
      </div>

      {/* Employee card */}
      <div className="relative flex gap-2 top-4 rounded-t-xl p-1.5 border-t-2 border-green-400 mb-2">

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-200">
            <UserRound size={13}/>
        </div>

        <div>
            <h2 className="text-xs">Mohit Negi</h2>
            <p className="text-[10px] text-gray-400">People Operations</p>
        </div>
      </div>

      {/* Goals */}
      <div className="flex gap-3 mt-3">
         <div className="w-1/3 border-r border-gray-200 pr-2">

                <p className="rounded bg-green-100 p-1 text-[10px] text-green-800">
                  Career Goals
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  Milestones
                </p>

                <p className="text-[10px] text-gray-400">
                  Strengths
                </p>

              </div>

              {/* Content */}
              <div className="flex-1">
                 <h3 className="text-xs font-semibold">
                  Career Goals
                </h3>

                <p className="mt-2 text-[9px] text-gray-400">
                  Develop professional skills and
                  improve leadership abilities.
                </p>

                <ul className="mt-1 list-disc pl-3 text-[9px] text-gray-400">
                  <li>Improve leadership skills</li>
                  <li>Complete professional training</li>
                  <li>Develop communication skills</li>
                  <li>Achieve performance targets</li>
                </ul>
              </div>
      </div>
    </div>
  );
}

export default Grow;
