"use client";
import { LucideIcon, Plus } from "lucide-react";
import Btn from "./Btn";

export default function Navbar({
  buttons,
  title,
  titleDesc,
}: {
  title: string;
  titleDesc?: string;
  buttons: { name: string; Icon: LucideIcon; onClick: () => void }[];
}) {
  return (
    <div className="h-[60px] w-full fixed ml-0 md:w-[70vw] lg:w-[75vw] xl:w-[80vw] bg-[var(--sidebar)] border-b border-[var(--border)] flex justify-between items-center">
      <div className="p-2 w-fit flex flex-row items-center justify-center gap-1">
        <span className="text-lg font-bold text-[var(--text-primary)]">
          {title}
        </span>

        {titleDesc ? (
          <span className="text-md font-semibold text-[var(--text-primary)]">
            {titleDesc}
          </span>
        ) : null}
      </div>

      <div className="p-2 flex flex-row items-center justify-center gap-1">
        {buttons.map((data, i) => {
          return (
            <Btn
              name={data.name}
              Icon={data.Icon}
              onClick={data.onClick}
              key={i}
            />
          );
        })}
      </div>
    </div>
  );
}
