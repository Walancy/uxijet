"use client";

import { useState } from "react";
import { ProjectData } from "../../../../lib/projects-store";
import { Plus, Trash2, Link as LinkIcon, ExternalLink, Image as ImageIcon } from "lucide-react";
import styles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["prototype"];
    onUpdate: (data: ProjectData["stages"]["prototype"]) => void;
}

export function StagePrototype({ data, onUpdate }: Props) {
    const [newFlowStep, setNewFlowStep] = useState("");
    const [newWireframe, setNewWireframe] = useState("");
    const [newHiFi, setNewHiFi] = useState("");

    const generateId = () => {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    };

    const addFlowStep = () => {
        if (!newFlowStep) return;
        const newStep = {
            id: generateId(),
            label: newFlowStep,
            next: []
        };
        onUpdate({ ...data, flowMap: [...data.flowMap, newStep] });
        setNewFlowStep("");
    };

    const removeFlowStep = (id: string) => {
        onUpdate({ ...data, flowMap: data.flowMap.filter(s => s.id !== id) });
    };

    const addLowFi = () => {
        if (!newWireframe) return;
        const newItem = {
            id: generateId(),
            url: newWireframe,
            feedback: ""
        };
        onUpdate({ ...data, lowFiPrototype: [...(data.lowFiPrototype || []), newItem] });
        setNewWireframe("");
    };

    const updateLowFi = (index: number, field: string, value: any) => {
        const newItems = [...(data.lowFiPrototype || [])];
        newItems[index] = { ...newItems[index], [field]: value };
        onUpdate({ ...data, lowFiPrototype: newItems });
    };

    const removeLowFi = (index: number) => {
        onUpdate({ ...data, lowFiPrototype: data.lowFiPrototype.filter((_, i) => i !== index) });
    };

    const addHiFi = () => {
        if (!newHiFi) return;
        onUpdate({ ...data, highFiPrototype: [...(data.highFiPrototype || []), newHiFi] });
        setNewHiFi("");
    };

    const removeHiFi = (index: number) => {
        onUpdate({ ...data, highFiPrototype: data.highFiPrototype.filter((_, i) => i !== index) });
    };

    return (
        <div className={styles.stageContainer}>
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Mapa de Jornada do Usuário</h2>
                <p className={styles.label}>Mapeie a experiência futura do usuário com a solução proposta.</p>
                <textarea
                    className={styles.textarea}
                    value={data.userJourneyMap || ""}
                    onChange={(e) => onUpdate({ ...data, userJourneyMap: e.target.value })}
                    placeholder="Descreva a jornada do usuário..."
                    rows={6}
                />
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Fluxo de Telas (User Flow)</h2>
                <div className={styles.inputGroup}>
                    <input
                        className={styles.input}
                        value={newFlowStep}
                        onChange={(e) => setNewFlowStep(e.target.value)}
                        placeholder="Nome da tela ou passo..."
                        onKeyDown={(e) => e.key === "Enter" && addFlowStep()}
                    />
                    <button onClick={addFlowStep} className={styles.addButton}>
                        <Plus size={16} /> Adicionar
                    </button>
                </div>

                <div className={styles.flowList}>
                    {data.flowMap.map((step, index) => (
                        <div key={step.id} className={styles.flowItem}>
                            <div className={styles.flowContent}>
                                <span className={styles.flowIndex}>{index + 1}</span>
                                <span className={styles.flowLabel}>{step.label}</span>
                            </div>
                            <button onClick={() => removeFlowStep(step.id)} className={styles.iconButton}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                    {data.flowMap.length === 0 && (
                        <p className={styles.emptyText}>Nenhum passo definido.</p>
                    )}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Protótipo de Baixa Fidelidade (Wireframes)</h2>
                <p className={styles.label}>Links para wireframes e validações.</p>

                <div className={styles.inputGroup}>
                    <input
                        className={styles.input}
                        value={newWireframe}
                        onChange={(e) => setNewWireframe(e.target.value)}
                        placeholder="Cole a URL do wireframe..."
                        onKeyDown={(e) => e.key === "Enter" && addLowFi()}
                    />
                    <button onClick={addLowFi} className={styles.addButton}>
                        <LinkIcon size={16} /> Adicionar Link
                    </button>
                </div>

                <div className={styles.grid} style={{ gridTemplateColumns: "1fr" }}>
                    {(data.lowFiPrototype || []).map((item, index) => (
                        <div key={item.id || index} className={styles.card} style={{ minHeight: "auto", padding: "16px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.linkUrl}>
                                    <ExternalLink size={14} />
                                    {item.url}
                                </a>
                                <button onClick={() => removeLowFi(index)} className={styles.iconButton}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                            <textarea
                                className={styles.textarea}
                                style={{ minHeight: "60px", fontSize: "0.9rem" }}
                                value={item.feedback}
                                onChange={(e) => updateLowFi(index, "feedback", e.target.value)}
                                placeholder="Feedback/Validação do cliente..."
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Protótipo de Alta Fidelidade</h2>
                <p className={styles.label}>Links para o design final (Figma, etc).</p>

                <div className={styles.inputGroup}>
                    <input
                        className={styles.input}
                        value={newHiFi}
                        onChange={(e) => setNewHiFi(e.target.value)}
                        placeholder="Cole a URL do protótipo..."
                        onKeyDown={(e) => e.key === "Enter" && addHiFi()}
                    />
                    <button onClick={addHiFi} className={styles.addButton}>
                        <ImageIcon size={16} /> Adicionar Link
                    </button>
                </div>

                <div className={styles.linkList}>
                    {(data.highFiPrototype || []).map((link, index) => (
                        <div key={index} className={styles.linkItem}>
                            <a href={link} target="_blank" rel="noopener noreferrer" className={styles.linkUrl}>
                                <ExternalLink size={14} />
                                {link}
                            </a>
                            <button onClick={() => removeHiFi(index)} className={styles.iconButton}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
