"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  CloudRain,
  Sun,
  Leaf,
  FileText,
} from "lucide-react";

import { useLanguage } from "@/lib/LanguageContext";

export default function Sidebar() {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <aside
      className="
        w-72
        min-h-screen
        text-white
        p-6
        shadow-2xl
        bg-gradient-to-b
        from-blue-950
        via-blue-800
        to-sky-500
      "
    >
      {/* ================= LOGO ================= */}

      <Link
        href="/"
        className="flex flex-col items-center mb-8"
      >
        <Image
          src="/logo-capc-ac.png"
          alt="CAPC-AC"
          width={220}
          height={220}
          priority
          className="object-contain w-auto h-auto"
        />

        <div className="w-full border-t border-white/20 mt-4 pt-4">
          <p className="text-sm text-blue-100 text-center leading-relaxed">
            {t.title}
          </p>
        </div>
      </Link>

      {/* ================= MENU ================= */}

      <nav className="flex flex-col gap-2">

        <Link
          href="/dashboard"
          className={`
            flex items-center gap-3 p-3 rounded-xl
            transition-all duration-200
            ${
              pathname === "/dashboard"
                ? "bg-white/20 font-semibold shadow-lg"
                : "hover:bg-white/15"
            }
          `}
        >
          <LayoutDashboard size={20} />
          <span>{t.dashboard}</span>
        </Link>

        <Link
          href="/rainfall"
          className={`
            flex items-center gap-3 p-3 rounded-xl
            transition-all duration-200
            ${
              pathname === "/rainfall"
                ? "bg-blue-500/40 font-semibold shadow-lg"
                : "hover:bg-blue-500/30"
            }
          `}
        >
          <CloudRain size={20} />
          <span>{t.rainfall}</span>
        </Link>

        <Link
          href="/drought"
          className={`
            flex items-center gap-3 p-3 rounded-xl
            transition-all duration-200
            ${
              pathname === "/drought"
                ? "bg-amber-500/40 font-semibold shadow-lg"
                : "hover:bg-amber-500/30"
            }
          `}
        >
          <Sun size={20} />
          <span>{t.drought}</span>
        </Link>

        <Link
          href="/vegetation"
          className={`
            flex items-center gap-3 p-3 rounded-xl
            transition-all duration-200
            ${
              pathname === "/vegetation"
                ? "bg-green-500/40 font-semibold shadow-lg"
                : "hover:bg-green-500/30"
            }
          `}
        >
          <Leaf size={20} />
          <span>{t.vegetation}</span>
        </Link>

        <Link
          href="/bulletins"
          className={`
            flex items-center gap-3 p-3 rounded-xl
            transition-all duration-200
            ${
              pathname === "/bulletins"
                ? "bg-slate-500/40 font-semibold shadow-lg"
                : "hover:bg-slate-500/30"
            }
          `}
        >
          <FileText size={20} />
          <span>{t.bulletins}</span>
        </Link>

      </nav>

      {/* ================= FOOTER ================= */}

      <div className="mt-12 pt-6 border-t border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>

          <span className="text-xs text-blue-100">
            Système opérationnel
          </span>
        </div>

        <p className="text-xs text-blue-200 mt-3">
          CAPC-AC © 2025
        </p>
      </div>
    </aside>
  );
}