"use client";

import { useParams } from "next/navigation";
import Navbar from "../components/Navbar";
import { Pin, Play, Save, Send } from "lucide-react";
import { useState } from "react";
import AiAsk from "../components/Ai_ask";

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
        <AiAsk query={query} setQuery={setQuery} spice={false} />
      </div>
    </div>
  );
}
