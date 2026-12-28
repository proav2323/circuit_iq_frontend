import Project from "@/app/views/Project";

export default async function ProjectPage({ id }: { id: string }) {
  return <Project projectData={{ id: id, title: "OP AMP CIRCUIT WRONG" }} />;
}
