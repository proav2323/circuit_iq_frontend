"use client";

import Image from "next/image";
import Logo from "../../public/logo.png";
import { useState } from "react";
import { Cross, Eye, Lock, Mail, Person } from "lucide-react";

export default function Auth() {
  const [type, setType] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [show, setShow] = useState<boolean>(false);

  return (
    <div className="w-full h-screen justify-center items-center flex gap-2 flex-col">
      {/* info  */}
      <div className="flex flex-col justify-center items-center gap-[2px]">
        <Image width={300} height={300} src={Logo} alt="logo" />
        <span className="text-center mt-[-35px]">
          Ai powered circuit recognition, SPICE simulation, and guided
          diagnostics for engineering students
        </span>
      </div>

      {/* login/sign up  */}
      <div className="flex flex-col items-center rounded-md mt-5 p-2 w-[95vw] md:w[75vw] lg:w-[50vw] xl:w-[40vw] bg-[var(--sidebar)] gap-2 border-1 border-[var(--border)]">
        <div className="flex flex-row w-[95%] justify-center items-center gap-2 p-1 bg-[var(--surface-lowest)] rounded-md border-1 border-[var(--border)]">
          <div
            onClick={() => setType("login")}
            className={`flex-1 flex font-bold flex-row items-center justify-center cursor-pointer transition-all ease-in-out duration-500 p-2 rounded-md  ${type === "login" ? "bg-[var(--card)] text-green-400" : "bg-transparent"}`}
          >
            <span className="text-sm">Login</span>
          </div>
          <div
            onClick={() => setType("signup")}
            className={`flex-1 flex font-bold flex-row items-center justify-center cursor-pointer  transition-all ease-in-out duration-500 p-2 rounded-md ${type === "signup" ? "bg-[var(--card)] text-green-400" : "bg-transparent"}`}
          >
            <span className="text-sm">Sign Up</span>
          </div>
        </div>
        <div className="flex flex-col gap-4 justify-start items-start w-[98%] mt-2">
          {type === "signup" ? (
            <div className="flex flex-col justify-start items-start w-full gap-[2px]">
              <span className="text-sm font-semibold text-muted-foreground">
                Name
              </span>
              <div className="flex flex-row gap-[2px] w-full border-1 border-[var(--border)] bg-[var(--background)] items-center justify-center rounded-md p-2">
                <Person />
                <input
                  type="text"
                  value={name}
                  placeholder="Name"
                  className="p-2 flex-1 font-bold w-full rounded-md text-sm focus:outline-none outline-none bg-transparent"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          ) : null}
          <div className="flex flex-col justify-start items-start w-full gap-[2px]">
            <span className="text-sm font-semibold text-muted-foreground">
              Email
            </span>
            <div className="flex flex-row gap-[2px] w-full border-1 border-[var(--border)] bg-[var(--background)] items-center justify-center rounded-md p-2">
              <Mail />
              <input
                type="email"
                value={email}
                placeholder="Email"
                className="p-2 flex-1 font-bold w-full rounded-md text-sm focus:outline-none outline-none bg-transparent"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-full gap-[2px]">
            <span className="text-sm font-semibold text-muted-foreground">
              Password
            </span>
            <div className="flex flex-row gap-[2px] w-full border-1 border-[var(--border)] bg-[var(--background)] items-center justify-center rounded-md p-2">
              <Lock />
              <input
                type={show === false ? "password" : "text"}
                value={password}
                placeholder="Password"
                className="p-2 flex-1 w-full rounded-md text-sm focus:outline-none outline-none"
                onChange={(e) => setPassword(e.target.value)}
              />
              {show === false ? (
                <Eye className="" onClick={() => setShow(true)} />
              ) : (
                <Cross className="" onClick={() => setShow(false)} />
              )}
            </div>
          </div>
          <div className="h-[1px] w-full bg-[var(--border)]"></div>
          <button className="p-2 text-lg font-bold rounded-md w-full text-center bg-[var(--primary)] cursor-pointer hover:bg-[var(--card)] transition-all ease-in-out duration-500">
            {type === "login" ? "Login" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}
