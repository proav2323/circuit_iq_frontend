import { redirect } from "next/navigation";
import HomePage from "./views/Home";

export default function Home() {
  return redirect("/dashboard");
}
