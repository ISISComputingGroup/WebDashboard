"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ShowHideBeamInfo() {
  const [date, setDate] = useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => {
      // Update the date, used by the beam image to get a fresh image, every 60 seconds.
      // Don't use Date.now() directly in the src as this re-requests the image on every render and floods their server.
      setDate(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="beampic" className="flex flex-col items-center justify-center">
      <label>
        <input className="peer/showLabel absolute scale-0" type="checkbox" />
        <span className="block max-h-14 overflow-hidden rounded-lg bg-zinc-600 hover:bg-gray-800 px-4 py-0 mb-2  shadow-lg transition-all duration-300 peer-checked/showLabel:max-h-fit cursor-pointer">
          <h3 className="flex h-14 cursor-pointer items-center font-bold justify-center text-white ">
            Show/hide beam graph
          </h3>
          <Image
            src={`https://www.isis.stfc.ac.uk/wp-content/uploads/beam-status/isis-status.jpg?t=${date}`}
            alt="beam graph"
            height={400}
            width={0}
            className={"w-auto"}
          />
        </span>
      </label>
    </div>
  );
}
