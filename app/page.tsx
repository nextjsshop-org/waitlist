import Features from "@/components/Features";
import Navbar from "@/components/Navbar";
import { WaitlistDialog } from "@/components/waitlist-dialog";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="sm:p-10 p-6 flex flex-col justify-between max-w-144 w-full h-screen">
        <Navbar />
         <WaitlistDialog />
        <Features />
      </div>
      <div className="lg:block hidden h-screen flex-grow bg-stone-200 relative overflow-hidden">
        <Image
          alt="Dashboard screenshot"
          width={1289}
          height={833}
          className="absolute top-50 left-60 2xl:top-1/2 2xl:-translate-y-1/2  2xl:-translate-x-1/2 2xl:left-1/2 rounded-2xl border border-gray-200"
          style={{
            color: "transparent",
            boxShadow: "-56px 48px 88px 0 rgba(0, 0, 0, 0.05)",
          }}
          src="/screenshot-01.jpg"
        />
      </div>
    </>
  );
}
