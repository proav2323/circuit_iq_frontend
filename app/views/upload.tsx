"use client";

import { Info, Send } from "lucide-react";
import Navbar from "../components/Navbar";
import { useState } from "react";
import ImageCard from "../components/ImageCard";

export default function Upload() {
  const [prompt, setPrompt] = useState<string>("");

  const send = () => {};
  return (
    <div className="flex flex-col justify-start items-center gap-1 w-full h-full">
      <Navbar
        buttons={[{ Icon: Send, name: "Send Project", onClick: () => send() }]}
        title="Uplaod Images for Scanning"
        titleDesc={undefined}
      />
      <div className="mt-[70px] w-[95%] flex flex-col lg:flex-row gap-2 justify-center items-start">
        <input className="hidden" type="file" />
        <div className="flex-1 rounded-md p-2 bg-[var(--sidebar)] flex flex-row gap-2 justify-start items-center">
          <div className="flex-1 flex flex-col gap-[2px] justify-start items-start">
            <span className="text-lg font-bold text-white">
              Upload your Images
            </span>
            <span className="text-sm font-normal text-muted-foreground">
              Supports PNG, JPGS upto 25MB
            </span>
          </div>
          <button className="bg-transparent p-2 rounded-md border-1 border-[var(--border)] cursor-pointer hover:bg-[var(--background)] transition-all ease-in-out duration-300">
            Choose File
          </button>
        </div>
        <div className="flex-1 rounded-md p-2 bg-[var(--sidebar)] flex flex-col gap-2 justify-start items-center">
          <span className="w-full text-left font-bold text-lg">
            Circuits For Processing
          </span>
          <div className="flex flex-row overflow-x-scroll overflow-y-hidden scrollbar-none h-[200px] w-[95%] gap-2">
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
            <ImageCard
              url={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9jD5zDIaLYCTTcERMpf_4Mu72P_3EUtrQo05EZWgp5g&s=10"
              }
            />
          </div>
          <div className="flex flex-row gap-[2px] w-full border-1 border-[var(--border)] bg-[var(--background)] items-center justify-center rounded-md p-2">
            <Info />
            <input
              type="email"
              value={prompt}
              placeholder="How can we help you"
              className="p-2 flex-1 font-bold w-full rounded-md text-sm focus:outline-none outline-none bg-transparent"
              onChange={(e) => setPrompt(e.target.value)}
            />
            <Send className="cursor-pointer" onClick={() => send()} />
          </div>
        </div>
      </div>
    </div>
  );
}
