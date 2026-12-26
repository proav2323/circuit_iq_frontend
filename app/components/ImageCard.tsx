import { Delete, Trash } from "lucide-react";

export default function ImageCard({ url }: { url: string }) {
  return (
    <div className="h-full w-fit shrink-0 rounded-md bg-transparent relative">
      <img src={url} className="h-full rounded-md" />
      <Trash className="absolute top-2 right-2 cursor-pointer" />
    </div>
  );
}
