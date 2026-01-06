"use client";

import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronLeft } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { useProjects } from "../lib/projects-store";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { getProject } = useProjects();
  const isMainPage = ["/", "/projects", "/members", "/clients"].includes(pathname);

  const getPageTitle = () => {
    if (pathname.startsWith("/projects/")) {
      const projectId = pathname.split("/")[2];
      if (projectId) {
        const project = getProject(projectId);
        if (project) {
          return (
            <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
              <span style={{ fontSize: "1rem", fontWeight: 600 }}>{project.name}</span>
              <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 400 }}>{project.client}</span>
            </div>
          );
        }
      }
    }

    switch (pathname) {
      case "/":
        return "Dashboard";
      case "/projects":
        return "Projetos";
      case "/members":
        return "Membros";
      case "/clients":
        return "Clientes";
      default:
        return pathname.split("/").pop() || "Page";
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        {!isMainPage && (
          <button onClick={() => router.back()} className="icon-button">
            <ChevronLeft size={20} />
          </button>
        )}
        <div className="page-title">{getPageTitle()}</div>
      </div>

      <div className="header-right">
        <button className="icon-button">
          <Bell size={20} />
        </button>
        <ThemeToggle />
      </div>

      <style jsx>{`
        .header {
          height: var(--header-height);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--padding-lg);
          background-color: var(--background);
          position: sticky;
          top: 0;
          z-index: 40;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: var(--gap-md);
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: var(--gap-md);
        }
        .page-title {
          font-size: 1rem;
          font-weight: 600;
        }
        .icon-button {
          background: transparent;
          border: none;
          color: var(--muted);
          cursor: pointer;
          padding: var(--padding-xs);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s, background-color 0.2s;
        }
        .icon-button:hover {
          color: var(--foreground);
          background-color: var(--surface-hover);
        }
      `}</style>
    </header>
  );
}
