"use client";
import { useEffect, useState } from "react";
import { timeAgo } from "../utils";

export default function ProjectCard({
  imageUrl,
  title,
  desc,
  createdOn,
  updatedAt,
}: {
  imageUrl: string;
  title: string;
  createdOn: string | Date;
  updatedAt: string | Date;
  desc: string;
}) {
  const [timeAgoS, setTimeAgo] = useState("");

  useEffect(() => {
    setTimeAgo(timeAgo(updatedAt));
  }, []);
  return (
    <div
      className="flex flex-col w-[280px] bg-[var(--card)] rounded-md gap-2 items-center justify-start cursor-pointer"
      onClick={() => {}}
    >
      <img src={imageUrl} className="w-full rounded-t-md" />
      <div className="flex flex-col w-[95%] gap-[0px]">
        <span className="font-bold text-black dark:text-white">{title}</span>
        <span className="text-sm">
          {desc.length > 20 ? desc.slice(0, 39) + "..." : desc}
        </span>
      </div>

      <div className="h-[3px] w-[95%] bg-[var(--input)]"></div>
      <div className="w-[95%] flex flex-row justify-between mb-2">
        <div></div>
        <span className="text-sm">Updated {timeAgoS}</span>
      </div>
    </div>
  );
}
