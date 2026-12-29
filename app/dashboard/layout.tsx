import { Suspense } from "react";
import Sidebar from "../components/Sidebar";
import SidebarSkeleton from "../components/SidebarSkeleton";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-full flex flex-row w-full">
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>
      <div
        className={`flex-1 ml-0 md:ml-[30vw] lg:ml-[25vw] xl:ml-[20vw] flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}
