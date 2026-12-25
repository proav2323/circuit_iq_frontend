import Sidebar from "../components/Sidebar";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-full flex flex-row w-full">
      <Sidebar />
      <div
        className={`flex-1 ml-0 md:ml-[30vw] lg:ml-[25vw] xl:ml-[20vw] flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}
