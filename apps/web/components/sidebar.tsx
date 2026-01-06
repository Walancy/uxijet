"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, UserCircle, Settings, Folder, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./sidebar.module.css";
import { clsx } from "clsx";

const items = [
  {
    title: "Visão Geral",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Projetos",
    url: "/projects",
    icon: Folder,
  },
  {
    title: "Membros",
    url: "/members",
    icon: Users,
  },
  {
    title: "Clientes",
    url: "/clients",
    icon: UserCircle,
  },
  {
    title: "Configurações",
    url: "/settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={clsx(styles.sidebar, isCollapsed && styles.sidebarCollapsed)}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logoContainer}>
          <Image src="/logo.svg" alt="UXUI Jet Logo" width={140} height={70} className={styles.logoImage} priority />
        </div>
        <button className={styles.collapseBtn} onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      <div className={styles.headerDivider} />

      <div className={styles.sidebarContent}>
        <nav className="sidebar-nav">
          <div className={styles.navSection}>
            <span className={styles.navLabel}>Menu</span>
            {items.map((item) => {
              const isActive = pathname === item.url;
              return (
                <Link
                  key={item.url}
                  href={item.url}
                  className={clsx(styles.navItem, isActive && styles.navItemActive)}
                >
                  <item.icon size={18} strokeWidth={2} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userProfile}>
            <div className={styles.avatar}>U</div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>User Name</span>
              <span className={styles.userRole}>Admin</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
