import React from "react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-center gap-4">
      <Link href="/">
        <Image
          alt="Autosend - Send better emails"
          width={140}
          height={24}
          className="w-auto h-6"
          src="logo.svg"
        />
      </Link>
      <div className="h-px flex-grow bg-stone-200" />
      <p className="italic cooperltbt_8c331330-module__MFYLva__className">
        Design better.
      </p>
    </nav>
  );
};

export default Navbar;
