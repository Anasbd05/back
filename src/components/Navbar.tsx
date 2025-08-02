import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <main className="w-full py-6 flex items-center border-b justify-between px-8">
      <h1 className=" text-4xl font-bold">
        Anas<span className=" text-orange-500">Bd</span>
      </h1>
      <div className="flex items-center gap-6">
        <Link href={"/"}>Home</Link>
        <Link href={"/"}>About</Link>
        <Link href={"/"}>Services</Link>
      </div>
      <button className=" bg-orange-500 py-2 px-6 text-white rounded-full">
        Contact
      </button>
    </main>
  );
};

export default Navbar;
