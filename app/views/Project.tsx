"use client";

import { useParams } from "next/navigation";
import Navbar from "../components/Navbar";
import { Pin, Play, Save, Send } from "lucide-react";
import { useState } from "react";

export default function Project({ projectData }: { projectData: any }) {
  const [query, setQuery] = useState<string>("");
  return (
    <div className="flex flex-col justify-start items-start gap-1 w-full h-full">
      <Navbar
        buttons={[
          { name: "Save Project", Icon: Save, onClick: () => {} },
          { name: "Run Spice", Icon: Play, onClick: () => {} },
        ]}
        title={projectData.title}
        titleDesc={undefined}
      />
      <div className="mt-[60px] w-full flex flex-row-reverse gap-2 justify-start items-center">
        {/* add images/ video from ai/ user uplaoded after backend */}
        <div className="flex-1 p-2 mt-[10px]"></div>
        <div className="hidden md:flex flex-col justify-between items-center md:w-[40vw] lg:w-[35vw] xl:w-[30vw] min-h-[calc(100vh-60px)]  border-r bg-[var(--sidebar)] fixed top-[60px]">
          <div className="overflow-y-scroll scrollbar-none flex-1 flex flex-col gap-2 w-full items-center mt-2">
            <div className="w-[95%] text-start flex justify-start items-center p-2 rounded-md bg-transparent border-1 border-[var(--border)]">
              hello
            </div>
            <div className="w-[95%] text-start flex justify-start items-center p-2 rounded-md bg-[var(--background)]">
              hello gpt
            </div>
          </div>
          <div className="p-2 w-[95%] flex flex-row gap-2">
            <div className="flex flex-row gap-[2px] w-full border-1 border-[var(--border)] bg-[var(--background)] items-center justify-center rounded-md p-2">
              <Pin />
              <input
                type="text"
                value={query}
                placeholder="How Can I Help You"
                className="p-2 flex-1 font-bold w-full rounded-md text-sm focus:outline-none outline-none bg-transparent"
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button className="p-2 rounded-md bg-[var(--primary)] flex items-center justify-center cursor-pointer">
              <Send />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
