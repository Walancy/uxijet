"use client";

import { useState } from "react";
import { ProjectData } from "../../../../lib/projects-store";
import { Plus, Trash2, Star } from "lucide-react";
import styles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["test"];
    onUpdate: (data: ProjectData["stages"]["test"]) => void;
}

export function StageTest({ data, onUpdate }: Props) {
    const [newFeedback, setNewFeedback] = useState({ user: "", comment: "", rating: 5 });

    const addFeedback = () => {
        if (!newFeedback.user || !newFeedback.comment) return;
        onUpdate({ ...data, feedback: [...data.feedback, newFeedback] });
        setNewFeedback({ user: "", comment: "", rating: 5 });
    };

    const removeFeedback = (index: number) => {
        onUpdate({ ...data, feedback: data.feedback.filter((_, i) => i !== index) });
    };

    return (
        <div className={styles.stageContainer}>
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Testes de Usabilidade & Feedback</h2>

                <div className={styles.card}>
                    <h3 className={styles.cardTitleInput}>Novo Feedback</h3>
                    <div className={styles.fieldGroup}>
                        <input
                            className={styles.input}
                            value={newFeedback.user}
                            onChange={(e) => setNewFeedback({ ...newFeedback, user: e.target.value })}
                            placeholder="Nome do Usuário / Testador"
                        />
                        <textarea
                            className={styles.input}
                            value={newFeedback.comment}
                            onChange={(e) => setNewFeedback({ ...newFeedback, comment: e.target.value })}
                            placeholder="Comentário ou observação..."
                            rows={3}
                        />
                        <div className={styles.ratingInput}>
                            <label className={styles.label}>Avaliação (1-5):</label>
                            <input
                                type="number"
                                min="1"
                                max="5"
                                className={styles.input}
                                style={{ width: "60px" }}
                                value={newFeedback.rating}
                                onChange={(e) => setNewFeedback({ ...newFeedback, rating: Number(e.target.value) })}
                            />
                        </div>
                        <button onClick={addFeedback} className={styles.addButton} style={{ alignSelf: "flex-end" }}>
                            <Plus size={16} /> Adicionar Feedback
                        </button>
                    </div>
                </div>

                <div className={styles.grid}>
                    {data.feedback.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={styles.flowLabel}>{item.user}</span>
                                <div className={styles.ratingDisplay}>
                                    <Star size={14} fill="currentColor" className={styles.starIcon} />
                                    <span>{item.rating}</span>
                                </div>
                            </div>
                            <p className={styles.feedbackText}>{item.comment}</p>
                            <button onClick={() => removeFeedback(index)} className={styles.iconButton} style={{ alignSelf: "flex-end" }}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
