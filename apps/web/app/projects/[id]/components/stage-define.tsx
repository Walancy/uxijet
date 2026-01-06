"use client";

import { useState } from "react";
import { ProjectData } from "../../../../lib/projects-store";
import { Plus, X, Trash2 } from "lucide-react";
import styles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["define"];
    onUpdate: (data: ProjectData["stages"]["define"]) => void;
}

const FINDING_TYPES = [
    { type: "pain", label: "Dor", color: "#ef5350" },
    { type: "desire", label: "Desejo", color: "#66bb6a" },
    { type: "behavior", label: "Comportamento", color: "#42a5f5" },
    { type: "barrier", label: "Barreira", color: "#ffa726" },
    { type: "opportunity", label: "Oportunidade", color: "#ab47bc" }
] as const;

export function StageDefine({ data, onUpdate }: Props) {
    const [problem, setProblem] = useState(data.problemStatement);
    const [valueProp, setValueProp] = useState(data.valueProposition);

    const handleBlur = () => {
        onUpdate({
            ...data,
            problemStatement: problem,
            valueProposition: valueProp
        });
    };

    const addFinding = (type: typeof FINDING_TYPES[number]["type"]) => {
        const newFinding = {
            id: Math.random().toString(36).substring(2),
            content: "",
            type,
            color: FINDING_TYPES.find(t => t.type === type)?.color || "#fff",
            x: Math.random() * 200,
            y: Math.random() * 200
        };
        onUpdate({ ...data, findings: [...(data.findings || []), newFinding] });
    };

    const updateFinding = (id: string, content: string) => {
        const newFindings = data.findings.map(f => f.id === id ? { ...f, content } : f);
        onUpdate({ ...data, findings: newFindings });
    };

    const removeFinding = (id: string) => {
        onUpdate({ ...data, findings: data.findings.filter(f => f.id !== id) });
    };

    const addListItem = (field: "hmw" | "successCriteria", value: string) => {
        if (!value) return;
        onUpdate({ ...data, [field]: [...(data[field] || []), value] });
    };

    const removeListItem = (field: "hmw" | "successCriteria", index: number) => {
        onUpdate({ ...data, [field]: data[field].filter((_, i) => i !== index) });
    };

    return (
        <div className={styles.stageContainer}>
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Achados da Pesquisa</h2>
                    <div className={styles.tagsContainer}>
                        {FINDING_TYPES.map(t => (
                            <button
                                key={t.type}
                                onClick={() => addFinding(t.type)}
                                className={styles.tag}
                                style={{ backgroundColor: t.color + "20", color: t.color, borderColor: t.color + "40", cursor: "pointer" }}
                            >
                                <Plus size={12} /> {t.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className={styles.grid} style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
                    {(data.findings || []).map(finding => (
                        <div key={finding.id} className={styles.card} style={{ minHeight: "auto", padding: "16px", borderLeft: `3px solid ${finding.color}` }}>
                            <div className={styles.cardHeader} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                                <span style={{ fontSize: "0.8rem", color: finding.color, fontWeight: 600 }}>
                                    {FINDING_TYPES.find(t => t.type === finding.type)?.label}
                                </span>
                                <button onClick={() => removeFinding(finding.id)} className={styles.iconButton}><X size={14} /></button>
                            </div>
                            <textarea
                                className={styles.textarea}
                                style={{ minHeight: "100px", fontSize: "0.9rem" }}
                                value={finding.content}
                                onChange={(e) => updateFinding(finding.id, e.target.value)}
                                placeholder="Descreva o achado..."
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>How Might We (Como poderíamos...)</h2>
                <div className={styles.inputGroup}>
                    <input
                        className={styles.input}
                        placeholder="Como poderíamos resolver X para melhorar Y? (Enter)"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                addListItem("hmw", e.currentTarget.value);
                                e.currentTarget.value = "";
                            }
                        }}
                    />
                </div>
                <div className={styles.flowList}>
                    {(data.hmw || []).map((item, i) => (
                        <div key={i} className={styles.flowItem}>
                            <span>{item}</span>
                            <button onClick={() => removeListItem("hmw", i)} className={styles.iconButton}><Trash2 size={14} /></button>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Critérios de Sucesso</h2>
                <div className={styles.inputGroup}>
                    <input
                        className={styles.input}
                        placeholder="O que define o sucesso deste projeto? (Enter)"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                addListItem("successCriteria", e.currentTarget.value);
                                e.currentTarget.value = "";
                            }
                        }}
                    />
                </div>
                <div className={styles.flowList}>
                    {(data.successCriteria || []).map((item, i) => (
                        <div key={i} className={styles.flowItem}>
                            <span>{item}</span>
                            <button onClick={() => removeListItem("successCriteria", i)} className={styles.iconButton}><Trash2 size={14} /></button>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Definição do Problema</h2>
                <textarea
                    className={styles.textarea}
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="Ex: Os usuários desistem da compra porque o processo é muito longo..."
                    rows={4}
                />
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Proposta de Valor</h2>
                <textarea
                    className={styles.textarea}
                    value={valueProp}
                    onChange={(e) => setValueProp(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="Ex: Um checkout simplificado que permite comprar em 3 cliques..."
                    rows={4}
                />
            </section>
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Matriz Impacto x Esforço</h2>
                <div className={styles.inputGroup}>
                    <button
                        className={styles.addButton}
                        onClick={() => {
                            const newItem = {
                                id: Math.random().toString(36).substring(2),
                                problem: "Nova Oportunidade/Problema",
                                impact: "medium" as const,
                                effort: "medium" as const,
                                priority: "next" as const
                            };
                            onUpdate({ ...data, impactEffortMatrix: [...(data.impactEffortMatrix || []), newItem] });
                        }}
                    >
                        <Plus size={16} /> Adicionar Item
                    </button>
                </div>
                <div className={styles.grid} style={{ gridTemplateColumns: "1fr" }}>
                    {(data.impactEffortMatrix || []).map((item, index) => (
                        <div key={item.id} className={styles.card} style={{ minHeight: "auto", padding: "16px", flexDirection: "row", alignItems: "center", gap: "16px" }}>
                            <div style={{ flex: 1 }}>
                                <input
                                    className={styles.input}
                                    value={item.problem}
                                    onChange={(e) => {
                                        const newItems = [...data.impactEffortMatrix];
                                        newItems[index] = { ...item, problem: e.target.value };
                                        onUpdate({ ...data, impactEffortMatrix: newItems });
                                    }}
                                    placeholder="Problema ou Oportunidade"
                                />
                            </div>
                            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                <select
                                    className={styles.formSelect}
                                    value={item.impact}
                                    onChange={(e) => {
                                        const newItems = [...data.impactEffortMatrix];
                                        newItems[index] = { ...item, impact: e.target.value as any };
                                        onUpdate({ ...data, impactEffortMatrix: newItems });
                                    }}
                                >
                                    <option value="low">Impacto Baixo</option>
                                    <option value="medium">Impacto Médio</option>
                                    <option value="high">Impacto Alto</option>
                                </select>
                                <select
                                    className={styles.formSelect}
                                    value={item.effort}
                                    onChange={(e) => {
                                        const newItems = [...data.impactEffortMatrix];
                                        newItems[index] = { ...item, effort: e.target.value as any };
                                        onUpdate({ ...data, impactEffortMatrix: newItems });
                                    }}
                                >
                                    <option value="low">Esforço Baixo</option>
                                    <option value="medium">Esforço Médio</option>
                                    <option value="high">Esforço Alto</option>
                                </select>
                                <button onClick={() => {
                                    const newItems = data.impactEffortMatrix.filter((_, i) => i !== index);
                                    onUpdate({ ...data, impactEffortMatrix: newItems });
                                }} className={styles.iconButton}><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
