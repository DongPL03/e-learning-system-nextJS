"use client";
import { TActiveLinkProps } from "@/app/tyoes";
import { usePathname } from "next/dist/client/components/navigation";
import Link from "next/link";
import React from "react";

const ActiveLink = ({ url, children }: TActiveLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === url;
  return (
    <div>
      <Link
        href={url}
        className={`p-3 rounded-md flex items-center gap-3  transition-all ${
          isActive
            ? "text-white bg-primary svg-animate"
            : "hover:text-primary hover:bg-primary hover:bg-opacity-10"
        } `}>
        {children}
      </Link>
    </div>
  );
};

export default ActiveLink;
