"use client";

import { ProjectData } from "../../../../lib/projects-store";
import { Download } from "lucide-react";
import styles from "./documentation.module.css";

interface Props {
    project: ProjectData;
}

export function ProjectDocumentation({ project }: Props) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className={styles.container}>
            <div className={styles.toolbar}>
                <button onClick={handlePrint} className={styles.printButton}>
                    <Download size={16} /> Exportar PDF
                </button>
            </div>

            <div className={styles.document}>
                <header className={styles.header}>
                    <h1 className={styles.title}>{project.name}</h1>
                    <div className={styles.meta}>
                        <p><strong>Cliente:</strong> {project.client}</p>
                        <p><strong>Data:</strong> {new Date(project.startDate).toLocaleDateString()}</p>
                        <p><strong>Descrição:</strong> {project.description}</p>
                    </div>
                </header>

                <hr className={styles.divider} />

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>1. Empatia & Pesquisa</h2>
                    <div className={styles.content}>
                        <h3>Notas de Pesquisa</h3>
                        <p>{project.stages.empathize.researchNotes || "Nenhuma anotação registrada."}</p>

                        <h3>Personas</h3>
                        <div className={styles.grid}>
                            {project.stages.empathize.personas.map((p, i) => (
                                <div key={i} className={styles.card}>
                                    <h4>{p.name}</h4>
                                    <p>{p.description}</p>
                                    <ul>
                                        {p.goals.map((g, j) => <li key={j}>{g}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>2. Definição</h2>
                    <div className={styles.content}>
                        <h3>Problema</h3>
                        <p className={styles.highlightBox}>{project.stages.define.problemStatement || "Não definido."}</p>

                        <h3>Proposta de Valor</h3>
                        <p className={styles.highlightBox}>{project.stages.define.valueProposition || "Não definida."}</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>3. Ideação</h2>
                    <div className={styles.content}>
                        <p>Foram geradas {project.stages.ideate.notes.length} ideias durante o brainstorming.</p>
                        <ul className={styles.ideaList}>
                            {project.stages.ideate.notes.map((note, i) => (
                                <li key={i}>{note.content || "(Nota vazia)"}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>4. Prototipação</h2>
                    <div className={styles.content}>
                        <h3>Fluxo de Telas</h3>
                        <ol>
                            {project.stages.prototype.flowMap.map((step, i) => (
                                <li key={i}>{step.label}</li>
                            ))}
                        </ol>

                        <h3>Links de Protótipos</h3>
                        <ul>
                            {project.stages.prototype.wireframes.map((link, i) => (
                                <li key={i}><a href={link}>{link}</a></li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>5. Testes</h2>
                    <div className={styles.content}>
                        {project.stages.test.feedback.map((f, i) => (
                            <div key={i} className={styles.feedbackItem}>
                                <strong>{f.user}</strong> ({f.rating}/5): {f.comment}
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
