"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { Pin, Play, Save, Send } from "lucide-react";
import AiAsk from "../components/Ai_ask";

export default function Spice({ projectData }: { projectData: any }) {
  const [query, setQuery] = useState<string>("");
  return (
    <div className="flex flex-col justify-start items-start gap-1 w-full h-full">
      <Navbar buttons={[]} title={projectData.title} titleDesc={undefined} />
      <div className="mt-[60px] w-full flex flex-row-reverse gap-2 justify-start items-center">
        {/* spice run */}
        <div className="flex-1 p-2 mt-[10px]"></div>
        <AiAsk query={query} setQuery={setQuery} spice={true} />
      </div>
    </div>
  );
}
