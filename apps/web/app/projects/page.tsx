"use client";

import Link from "next/link";
import { useProjects } from "../../lib/projects-store";
import { Plus, Folder, Calendar, User } from "lucide-react";
import styles from "./projects.module.css";

export default function ProjectsPage() {
    const { projects } = useProjects();

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Projetos</h1>
                    <p className={styles.subtitle}>Gerencie seus projetos de UX/UI</p>
                </div>
                <Link href="/projects/new" className={styles.createButton}>
                    <Plus size={20} />
                    Novo Projeto
                </Link>
            </div>

            <div className={styles.grid}>
                {projects.map((project) => (
                    <Link key={project.id} href={`/projects/${project.id}`} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.iconWrapper}>
                                <Folder size={24} />
                            </div>
                            <span className={`${styles.status} ${styles[project.status]}`}>
                                {project.status === "active" ? "Em andamento" : project.status === "completed" ? "Concluído" : "Arquivado"}
                            </span>
                        </div>

                        <h3 className={styles.cardTitle}>{project.name}</h3>
                        <p className={styles.cardDescription}>{project.description}</p>

                        <div className={styles.cardFooter}>
                            <div className={styles.metaItem}>
                                <User size={14} />
                                <span>{project.client}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <Calendar size={14} />
                                <span>{new Date(project.startDate).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
