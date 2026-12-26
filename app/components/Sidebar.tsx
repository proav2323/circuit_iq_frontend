"use client";
import { File, FileSpreadsheet, Folder, LogOut, Upload } from "lucide-react";
import Image from "next/image";
import Logo from "@/public/logo.png";
import SidebarBtn from "./SidebarBtn";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <div className="hidden md:flex flex-col justify-between items-center md:w-[30vw] lg:w-[25vw] xl:w-[20vw] min-h-screen max-h-screen overflow-y-scroll scrollbar-none border-r bg-[var(--sidebar)] fixed top-0">
      {/* navigation */}
      <div className="flex flex-col w-[98%] gap-2 p-2">
        {/* logo */}
        <div className="w-full h-full flex items-center justify-center p-2">
          <Image src={Logo} alt="logo" width={100} height={100} />
          <div className="flex-1 flex flex-col cursor-pointer">
            <span className="text-md">CricuitIQ</span>
            <span className="text-xs text-muted-foreground">
              Electronics Lab
            </span>
          </div>
        </div>

        {/* buttons */}
        <div className="flex flex-col gap-2 w-full mt-5">
          <SidebarBtn
            name="Projects"
            Icon={Folder}
            onClick={() => {}}
            activeRoute="/dashbaord"
          />
          <SidebarBtn
            name="Upload"
            Icon={Upload}
            onClick={() => router.push("/dashboard/upload")}
            activeRoute="/dashboard/upload"
          />
          <SidebarBtn
            name="Reports"
            Icon={FileSpreadsheet}
            onClick={() => {}}
            activeRoute="/dashboard/reports"
          />
        </div>
      </div>

      {/* profile */}
      <div className="w-full h-fit p-2 flex flex-col gap-2">
        <div className="h-[1px] w-[98%] bg-[var(--border)]"></div>
        <div className="flex flex-row w-[98%] gap-2">
          <Image
            className="rounded-full"
            src={Logo}
            height={36}
            width={36}
            alt="profile-photo"
          />
          <div className="flex-1 w-full flex flex-col items-start">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">
              john.doe@example.com
            </span>
          </div>
        </div>
        <div className=" w-[98%] flex flex-row gap-2 items-center justify-start cursor-pointer p-2 rounded-md hover:bg-[var(--secondary)] transition-all duration-200">
          <LogOut className="text-sm text-muted-foreground" size={16} />
          <span className="ml-2 text-sm text-muted-foreground">Sign Out</span>
        </div>
      </div>
    </div>
  );
}
