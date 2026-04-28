import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
interface Props {
  className?: string;
}

const Logo = ({ className }: Props) => {
  return (
    <Link href={"/"}>
      <div className={cn("flex flex-col leading-none group cursor-pointer", className)}>
        <h2 className="text-2xl text-darkColor font-black tracking-widest uppercase hoverEffect group-hover:text-darkRed font-sans">
          J<span className="text-darkRed group-hover:text-darkColor hoverEffect">&</span>M
        </h2>
        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-lightColor group-hover:text-darkRed hoverEffect">
          Importados Bazar
        </span>
      </div>
    </Link>
  );
};

export default Logo;
