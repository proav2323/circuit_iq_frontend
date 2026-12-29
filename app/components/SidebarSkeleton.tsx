export default function SidebarSkeleton() {
  return (
    <div className="hidden md:flex flex-col justify-between items-center md:w-[30vw] lg:w-[25vw] xl:w-[20vw] min-h-screen max-h-screen overflow-y-scroll scrollbar-none border-r bg-[var(--sidebar)] fixed top-0 animate-skeletonn">
      <div className="flex flex-col w-[98%] gap-2 p-2">
        <div className="w-[100px] h-[100px] flex items-center justify-center p-2 animate-skeleton"></div>
        <div className="h-[300px] w-[98%] animate-skeleton"></div>
      </div>

      {/* profile */}
      <div className="w-full h-fit p-2 flex flex-col gap-2">
        <div className="h-[1px] w-[98%] bg-[var(--border)]"></div>
        <div className="flex flex-row w-[98%] gap-2 w-[36px] h-[36px] animate-skeleton">
          <div className="flex-1 w-full flex flex-col items-start">
            <span className="text-sm font-medium w-[20px] animate-skeleton"></span>
            <span className="text-xs text-muted-foreground w-[30px] animate-skeleton"></span>
          </div>
        </div>
        <div className=" w-[98%] flex flex-row gap-2 items-center justify-start cursor-pointer p-2 rounded-md hover:bg-[var(--secondary)] transition-all duration-200 animate-skeleton h-[40px]"></div>
      </div>
    </div>
  );
}
