import { Button } from "@/components/ui/button";
import { LogIn } from "@hugeicons/core-free-icons/index";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-br from-orange-300 via-red-200 to-orange-300">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200  ">
      <div className="max-w-7xl mx-auto px-2 py-4 flex items-center justify-between">
        <div className="flex item-center gap-3">
            <Image
            src={"/logo.png"}
            alt="logo"
            width={600}
            height={200}
            className="h-10 w-auto"
            />
        </div>
        {/* auth button */}
         <Button variant="outline" size="sm"
         className="rounded-lg cursor-pointer px-4 py-2 bg-orange-500 hover:bg-orange-600">
          
          Sign in</Button>
      </div>

      </header>
    </main>
  );
}
