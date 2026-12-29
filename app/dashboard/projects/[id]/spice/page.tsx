import Spice from "@/app/views/Spice";

export default async function SpicePage({ id }: { id: string }) {
  return <Spice projectData={{ id: id, title: "OP AMP CIRCUIT WRONG" }} />;
}
