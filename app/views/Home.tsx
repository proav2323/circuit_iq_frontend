"use client";

import { Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import SidebarBtn from "../components/SidebarBtn";
import ProjectCard from "../components/ProjectCard";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-start items-start gap-1 w-full h-full">
      <Navbar
        buttons={[{ name: "Add Project", Icon: Plus, onClick: () => {} }]}
        title="Projects"
        titleDesc={undefined}
      />
      <div className="mt-[60px] w-full flex flex-col gap-2 justify-start items-center">
        {/* search */}
        <div className="w-[98%] p-2 flex flex-col lg:flex-row gap-2 sticky top-[60px] bg-[var(--background)]">
          <div className="flex-1">
            <input
              className="w-full rounded-md outline-none border-1 border-[var(--border)] focus:outline-none p-2"
              placeholder="Search Projects"
            />
          </div>
          <div className="flex flex-row gap-2 items-center justify-center">
            <SidebarBtn
              Icon={undefined}
              activeRoute="/"
              name="All"
              onClick={() => {}}
            />
            <SidebarBtn
              Icon={undefined}
              activeRoute="/query=analog"
              name="Analog"
              onClick={() => {}}
            />
            <SidebarBtn
              Icon={undefined}
              activeRoute="/?query=review"
              name="Needs Review"
              onClick={() => {}}
            />
          </div>
        </div>

        {/* projects */}
        <div className="w-[98%] flex flex-row flex-wrap gap-2">
          <ProjectCard
            title="invertion OP-AMP"
            desc="inverting op-apm is created at oppsoite connections"
            createdOn={"17-10-2026"}
            updatedAt={"10-29-2026"}
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhIdFwQUpqF_0CBKX_GCIEjaLasR-gaQKYwlh5BNJvM1whVwlv6gXH86w&s=10"
          />
          <ProjectCard
            title="invertion OP-AMP"
            desc="inverting op-apm is created at oppsoite connections"
            createdOn={"18-10-2026"}
            updatedAt={"10-27-2026"}
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhIdFwQUpqF_0CBKX_GCIEjaLasR-gaQKYwlh5BNJvM1whVwlv6gXH86w&s=10"
          />
          <ProjectCard
            title="invertion OP-AMP"
            desc="inverting op-apm is created at oppsoite connections"
            createdOn={"19-10-2026"}
            updatedAt={"10-24-2026"}
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhIdFwQUpqF_0CBKX_GCIEjaLasR-gaQKYwlh5BNJvM1whVwlv6gXH86w&s=10"
          />
          <ProjectCard
            title="invertion OP-AMP"
            desc="inverting op-apm is created at oppsoite connections"
            createdOn={"19-10-2026"}
            updatedAt={"10-21-2026"}
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhIdFwQUpqF_0CBKX_GCIEjaLasR-gaQKYwlh5BNJvM1whVwlv6gXH86w&s=10"
          />
        </div>
      </div>
    </div>
  );
}
