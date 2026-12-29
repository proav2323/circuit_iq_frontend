import { Pin, Send } from "lucide-react";

export default function AiAsk({
  query,
  setQuery,
  spice = false,
}: {
  query: string;
  setQuery: (int: string) => void;
  spice: boolean;
}) {
  return (
    <div
      className={`hidden md:flex flex-col justify-between items-center ${spice ? "md:w-[30vw] lg:w-[25vw] xl:w-[20vw]" : "md:w-[40vw] lg:w-[35vw] xl:w-[30vw]"} min-h-[calc(100vh-60px)]  border-r bg-[var(--sidebar)] fixed top-[60px]`}
    >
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
  );
}
