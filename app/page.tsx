"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  const rect = stageRef.current?.getBoundingClientRect();

  const centerX = rect ? rect.left + rect.width / 2 : 0;
  const centerY = rect ? rect.top + rect.height / 2 : 0;

  const rawOffsetX = isPasswordFocused ? -4 : (mouse.x - centerX) / 120;
  const rawOffsetY = isPasswordFocused ? -1 : (mouse.y - centerY) / 120;

  const pupilOffsetX = Math.max(-4, Math.min(4, rawOffsetX));
  const pupilOffsetY = Math.max(-4, Math.min(4, rawOffsetY));

  return (
    <main className="flex min-h-screen">
      <section
        ref={stageRef}
        className="relative flex w-1/2 items-center justify-center bg-gradient-to-br from-gray-500 to-gray-700"
      >
        <div className="absolute left-6 top-6 text-2xl font-bold text-white">
          智能停车管理系统
        </div>

        <div className="relative h-[520px] w-[520px]">
          {/* 紫色高个 */}
          <div
            className="absolute left-[150px] top-[40px] h-[340px] w-[150px] rounded-[28px] bg-[#5B2EFF]"
            style={{
              transform: isPasswordFocused
                ? "translateX(-8px) rotate(2deg)"
                : "rotate(8deg)",
            }}
          >
            <div className="absolute left-[52px] top-[58px] h-5 w-5 rounded-full bg-white" />
            <div className="absolute right-[52px] top-[58px] h-5 w-5 rounded-full bg-white" />
            <div
              className="absolute left-[58px] top-[64px] h-2 w-2 rounded-full bg-black"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
            <div
              className="absolute right-[58px] top-[64px] h-2 w-2 rounded-full bg-black"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
          </div>

          {/* 黑色中间 */}
          <div
            className="absolute left-[250px] top-[170px] h-[320px] w-[120px] rounded-[18px] bg-[#222222]"
            style={{
              transform: isPasswordFocused ? "translateX(-10px) rotate(-6deg)" : "none",
            }}
          >
            <div className="absolute left-[34px] top-[42px] h-6 w-6 rounded-full bg-white" />
            <div className="absolute right-[34px] top-[42px] h-6 w-6 rounded-full bg-white" />
            <div
              className="absolute left-[41px] top-[49px] h-3 w-3 rounded-full bg-black"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
            <div
              className="absolute right-[41px] top-[49px] h-3 w-3 rounded-full bg-black"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
          </div>

          {/* 黄色右侧 */}
          <div
            className="absolute left-[320px] top-[280px] h-[210px] w-[160px] rounded-t-[90px] rounded-b-none bg-[#DCCF4B]"
            style={{
              transform: isPasswordFocused ? "translateX(-10px) rotate(-5deg)" : "none",
            }}
          >
            <div
              className="absolute left-[42px] top-[36px] h-5 w-5 rounded-full bg-[#2A2A2A]"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
            <div
              className="absolute right-[42px] top-[36px] h-5 w-5 rounded-full bg-[#2A2A2A]"
              style={{
                transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
              }}
            />
            <div className="absolute left-[36px] top-[98px] h-[5px] w-[88px] rounded-full bg-[#2A2A2A]" />
          </div>

          {/* 橙色左下 */}
          <div
            className="absolute left-[40px] top-[310px] h-[180px] w-[220px] rounded-t-[120px] rounded-b-none bg-[#F29062]"
            style={{
              transform: isPasswordFocused ? "translateX(-12px) rotate(-4deg)" : "none",
            }}
          >
          <div
            className="absolute left-[72px] top-[92px] h-5 w-5 rounded-full bg-[#2A2A2A]"
            style={{
              transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
            }}
          />
          <div
            className="absolute right-[72px] top-[92px] h-5 w-5 rounded-full bg-[#2A2A2A]"
            style={{
              transform: `translate(${pupilOffsetX}px, ${pupilOffsetY}px)`,
            }}
          />
          </div>
        </div>
      </section>

      <section className="flex w-1/2 items-center justify-center bg-[#f5f5f5]">
        <div className="w-[420px] rounded-2xl bg-white p-10 shadow-sm">
          <h1 className="text-center text-4xl font-bold text-black">系统登录</h1>
          <p className="mt-4 text-center text-gray-500">使用您的管理员账号继续</p>

          <div className="mt-10 space-y-5">
            <input
              type="text"
              placeholder="请输入账号"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-lg outline-none"
            />
            <input
              type="password"
              placeholder="请输入密码"
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-lg outline-none"
            />
            <button className="w-full rounded-xl bg-black py-4 text-xl font-semibold text-white">
              登录
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}