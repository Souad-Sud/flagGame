"use client";
import { CountryType } from "@/utils/types";

interface CountryProps {
  name: string
  updateFunction: (name: string) => void;
}

const Country = ({ name, updateFunction }: CountryProps) => {
  return (
    <button
      onClick={() => updateFunction(name)}
      className="basis-[30%] border border-white p-4 rounded-2xl hover:bg-white hover:text-gray-900 mt-10 cursor-pointer"
    >
      {name}
      {/* <img alt={name} src={`/${image}`} /> */}
    </button>
  );
};
export default Country;
