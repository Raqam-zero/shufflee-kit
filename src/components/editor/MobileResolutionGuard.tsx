"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function MobileResolutionGuard() {
  return (
    <div className="fixed inset-0 z-[1020] flex min-h-screen w-full items-center justify-center bg-[#0F172A] px-5 py-8 md:hidden">
      <div className="relative w-full max-w-[350px] overflow-visible rounded-[14px] bg-white text-center shadow-shuffle-modal">
        {/* Top floating resize icon matching 07_mobile_390.png */}
        <div className="-mt-8 flex justify-center">
          <Image
            src="/assets/icons/resize.svg"
            alt="Resize browser window"
            width={64}
            height={64}
            unoptimized
            priority
          />
        </div>

        <div className="px-7 pb-7 pt-5">
          <h2 className="mb-3.5 text-[28px] font-bold leading-[1.2] tracking-tight text-[#111827]">
            Your browser resolution is too small
          </h2>
          <p className="text-[15px] leading-relaxed text-[#536387]">
            Try to use Shuffle Editor on higher resolution or&nbsp;change your&nbsp;device.
          </p>
        </div>

        <div className="border-t border-[#F1F5F9] bg-[#F8FAFC] px-6 py-4 rounded-b-[14px]">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1 text-[12.5px] font-semibold text-[#536387] transition-colors hover:text-[#3758F9]"
          >
            <span>&larr;</span>
            <span>Return to the homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
