"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProjects } from "../../../lib/projects-store";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import styles from "./new-project.module.css";

export default function NewProjectPage() {
    const router = useRouter();
    const { addProject } = useProjects();
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        client: "",
        startDate: new Date().toISOString().split("T")[0] || "",
        status: "active" as const,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addProject(formData);
        router.push("/projects");
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Link href="/projects" className={styles.backLink}>
                    <ArrowLeft size={20} />
                    Voltar
                </Link>
                <h1 className={styles.title}>Novo Projeto</h1>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Nome do Projeto</label>
                    <input
                        type="text"
                        id="name"
                        required
                        className={styles.input}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Redesign App Mobile"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="client" className={styles.label}>Cliente</label>
                    <input
                        type="text"
                        id="client"
                        required
                        className={styles.input}
                        value={formData.client}
                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        placeholder="Ex: Empresa X"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="startDate" className={styles.label}>Data de Início</label>
                    <input
                        type="date"
                        id="startDate"
                        required
                        className={styles.input}
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description" className={styles.label}>Descrição</label>
                    <textarea
                        id="description"
                        required
                        className={styles.textarea}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Descreva o objetivo do projeto..."
                        rows={4}
                    />
                </div>

                <div className={styles.actions}>
                    <button type="button" onClick={() => router.back()} className={styles.cancelButton}>
                        Cancelar
                    </button>
                    <button type="submit" className={styles.submitButton}>
                        Criar Projeto
                    </button>
                </div>
            </form>
        </div>
    );
}
