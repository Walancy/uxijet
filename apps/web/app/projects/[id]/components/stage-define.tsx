"use client";

import { useState } from "react";
import { ProjectData } from "../../../../lib/projects-store";
import { Plus, X, Trash2, ChevronRight, Search, Users, Lightbulb, Target, ChevronDown } from "lucide-react";
import styles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["define"];
    onUpdate: (data: ProjectData["stages"]["define"]) => void;
}

const FINDING_TYPES = [
    { type: "pain", label: "Dores", color: "#ef5350" },
    { type: "desire", label: "Desejos", color: "#66bb6a" },
    { type: "behavior", label: "Comportamentos", color: "#42a5f5" },
    { type: "barrier", label: "Barreiras", color: "#ffa726" },
    { type: "opportunity", label: "Oportunidades", color: "#ab47bc" }
] as const;

function CustomSelect({
    options,
    value,
    onChange,
    placeholder = "Selecione..."
}: {
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const selected = options.find(o => o.value === value);

    return (
        <div className={styles.customSelectWrapper}>
            <div
                className={styles.customSelectTrigger}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    borderColor: isOpen ? '#e4e4e7' : undefined,
                    backgroundColor: '#18181b'
                }}
            >
                <span style={{ color: selected ? '#e4e4e7' : '#71717a' }}>
                    {selected ? selected.label : placeholder}
                </span>
                <ChevronDown size={16} color="#71717a" style={{ opacity: 0.8 }} />
            </div>

            {isOpen && (
                <>
                    <div
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }}
                        onClick={() => setIsOpen(false)}
                    />
                    <div className={styles.customSelectOptions}>
                        {options.map(opt => (
                            <div
                                key={opt.value}
                                className={styles.customOption}
                                onClick={() => {
                                    onChange(opt.value);
                                    setIsOpen(false);
                                }}
                                style={{
                                    background: opt.value === value ? '#27272a' : 'transparent',
                                    color: opt.value === value ? '#fff' : '#a1a1aa'
                                }}
                            >
                                {opt.label}
                                {opt.value === value && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
                            </div>
                        ))}
                        {options.length === 0 && (
                            <div style={{ padding: '8px 12px', fontSize: '0.875rem', color: '#71717a' }}>
                                Sem opções
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export function StageDefine({ data, onUpdate }: Props) {
    const [activeTab, setActiveTab] = useState("findings");
    const [selectedCompetitorId, setSelectedCompetitorId] = useState<string | null>(null);

    // HMW State
    const [hmwInsightId, setHmwInsightId] = useState("");
    const [hmwQuestion, setHmwQuestion] = useState("");

    // Success State
    const [successProblemId, setSuccessProblemId] = useState("");
    const [successSolution, setSuccessSolution] = useState("");
    const [successImpact, setSuccessImpact] = useState("");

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

    const addCompetitor = () => {
        const newCompetitor = {
            id: Math.random().toString(36).substring(2),
            name: "Novo Concorrente",
            logo: "",
            analysis: ""
        };
        onUpdate({ ...data, competitors: [...(data.competitors || []), newCompetitor] });
        setSelectedCompetitorId(newCompetitor.id);
    };

    const updateCompetitor = (id: string, field: "name" | "analysis" | "logo", value: string) => {
        const newCompetitors = (data.competitors || []).map(c => c.id === id ? { ...c, [field]: value } : c);
        onUpdate({ ...data, competitors: newCompetitors });
    };

    const removeCompetitor = (id: string) => {
        onUpdate({ ...data, competitors: data.competitors.filter(c => c.id !== id) });
        if (selectedCompetitorId === id) setSelectedCompetitorId(null);
    };

    const addHmw = () => {
        if (!hmwQuestion || !hmwInsightId) return;
        const newItem = {
            id: Math.random().toString(36).substring(2),
            insightId: hmwInsightId,
            question: hmwQuestion
        };
        onUpdate({ ...data, hmw: [...(data.hmw || []), newItem] });
        setHmwQuestion("");
    };

    const removeHmw = (id: string) => {
        onUpdate({ ...data, hmw: data.hmw.filter(i => i.id !== id) });
    };

    const addSuccessCriteria = () => {
        if (!successSolution || !successProblemId) return;
        const newItem = {
            id: Math.random().toString(36).substring(2),
            problemId: successProblemId,
            solution: successSolution,
            impact: successImpact
        };
        onUpdate({ ...data, successCriteria: [...(data.successCriteria || []), newItem] });
        setSuccessSolution("");
        setSuccessImpact("");
    };

    const removeSuccessCriteria = (id: string) => {
        onUpdate({ ...data, successCriteria: data.successCriteria.filter(i => i.id !== id) });
    };

    const pains = (data.findings || []).filter(f => f.type === 'pain' || f.type === 'barrier');

    return (
        <div className={styles.stageContainer} >
            <div className={styles.subNav}>
                <button
                    onClick={() => setActiveTab("findings")}
                    className={`${styles.subNavButton} ${activeTab === "findings" ? styles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Search size={16} />
                        Achados
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("competitors")}
                    className={`${styles.subNavButton} ${activeTab === "competitors" ? styles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Users size={16} />
                        Concorrentes
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("hmw")}
                    className={`${styles.subNavButton} ${activeTab === "hmw" ? styles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Lightbulb size={16} />
                        HMW
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("success")}
                    className={`${styles.subNavButton} ${activeTab === "success" ? styles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Target size={16} />
                        Sucesso
                    </div>
                </button>
            </div>

            {activeTab === "findings" && (
                <div className={styles.tabContent}>
                    <div className={styles.columnsContainer}>
                        {FINDING_TYPES.map(type => (
                            <div key={type.type} className={styles.column}>
                                <div className={styles.columnHeader}>
                                    <h3 className={styles.columnTitle} style={{ color: type.color }}>
                                        {type.label}
                                    </h3>
                                    <span style={{ fontSize: "0.8rem", color: "#71717a" }}>
                                        {(data.findings || []).filter(f => f.type === type.type).length}
                                    </span>
                                </div>

                                {(data.findings || []).filter(f => f.type === type.type).map(finding => (
                                    <div
                                        key={finding.id}
                                        className={styles.postIt}
                                        style={{ backgroundColor: finding.color, border: "none" }}
                                    >
                                        <button onClick={() => removeFinding(finding.id)} className={styles.postItDelete} style={{ color: "rgba(0,0,0,0.6)" }}>
                                            <X size={14} />
                                        </button>
                                        <textarea
                                            className={styles.postItText}
                                            value={finding.content}
                                            onChange={(e) => {
                                                updateFinding(finding.id, e.target.value);
                                                e.target.style.height = 'auto';
                                                e.target.style.height = e.target.scrollHeight + 'px';
                                            }}
                                            ref={(el) => {
                                                if (el) {
                                                    el.style.height = 'auto';
                                                    el.style.height = el.scrollHeight + 'px';
                                                }
                                            }}
                                            placeholder="Escreva aqui..."
                                            style={{ color: "#1a1a1a", fontWeight: 500 }}
                                        />
                                    </div>
                                ))}

                                <button onClick={() => addFinding(type.type)} className={styles.addPostItBtn}>
                                    <Plus size={14} /> Adicionar
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )
            }

            {
                activeTab === "competitors" && (
                    <div className={styles.tabContent}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <h2 className={styles.sectionTitle}>Análise de Concorrentes</h2>
                            <button onClick={addCompetitor} className={styles.addButton} style={{ padding: '8px 16px' }}>
                                <Plus size={16} /> Novo Concorrente
                            </button>
                        </div>

                        <div className={styles.listGrid} style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
                            {(data.competitors || []).map((comp, index) => (
                                <div key={`${comp.id}-${index}`} className={styles.creatorCard} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                                            <div
                                                style={{
                                                    width: '48px', height: '48px', borderRadius: '12px',
                                                    background: 'rgba(255,255,255,0.05)', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    cursor: 'pointer', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)',
                                                    flexShrink: 0
                                                }}
                                                onClick={() => {
                                                    const url = window.prompt("URL da Logo:", comp.logo || "");
                                                    if (url !== null) updateCompetitor(comp.id, "logo", url);
                                                }}
                                                title="Clique para adicionar logo (URL)"
                                            >
                                                {comp.logo ? (
                                                    <img src={comp.logo} alt={comp.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                ) : (
                                                    <Users size={20} style={{ opacity: 0.5 }} />
                                                )}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <label className={styles.formLabel} style={{ marginBottom: '2px', display: 'block', fontSize: '0.75rem' }}>Nome</label>
                                                <input
                                                    className={styles.input}
                                                    value={comp.name}
                                                    onChange={(e) => updateCompetitor(comp.id, "name", e.target.value)}
                                                    style={{
                                                        fontSize: "1.1rem", fontWeight: 400,
                                                        background: 'transparent', border: 'none',
                                                        padding: 0, width: '100%', boxShadow: 'none'
                                                    }}
                                                    placeholder="Nome do Concorrente"
                                                />
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeCompetitor(comp.id)}
                                            className={styles.iconButton}
                                            style={{ marginTop: '24px', color: '#ef5350', opacity: 0.7 }}
                                            title="Excluir"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <label className={styles.formLabel} style={{ marginBottom: '4px', display: 'block' }}>Análise (Pontos Fortes, Fracos & Aprendizados)</label>
                                        <textarea
                                            className={styles.textarea}
                                            style={{ flex: 1, minHeight: "180px", background: 'rgba(0,0,0,0.2)', resize: 'vertical' }}
                                            value={comp.analysis}
                                            onChange={(e) => updateCompetitor(comp.id, "analysis", e.target.value)}
                                            placeholder="O que este concorrente faz bem? O que faz mal? O que podemos aprender?"
                                        />
                                    </div>
                                </div>
                            ))}
                            {(data.competitors || []).length === 0 && (
                                <div className={styles.emptyText} style={{ gridColumn: '1 / -1', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                    <Users size={48} style={{ opacity: 0.3 }} />
                                    <p>Nenhum concorrente cadastrado. Adicione um para começar a análise.</p>
                                    <button onClick={addCompetitor} className={styles.addButton}>
                                        <Plus size={16} /> Adicionar Primeiro Concorrente
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )
            }

            {
                activeTab === "hmw" && (
                    <div className={styles.tabContent}>
                        <div className={styles.creatorCard}>
                            <h2 className={styles.sectionTitle} style={{ marginBottom: "20px" }}>Criar How Might We</h2>
                            <div className={styles.formRow}>
                                <div className={styles.formCol}>
                                    <label className={styles.formLabel}>Insight (Baseado em uma dor)</label>
                                    <CustomSelect
                                        value={hmwInsightId}
                                        onChange={setHmwInsightId}
                                        placeholder="Selecione um insight..."
                                        options={pains.map(p => ({
                                            value: p.id,
                                            label: p.content.substring(0, 80) + (p.content.length > 80 ? '...' : '')
                                        }))}
                                    />
                                </div>
                                <div className={styles.formCol} style={{ flex: 2 }}>
                                    <label className={styles.formLabel}>Pergunta Geradora (Como poderíamos...?)</label>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <input
                                            className={styles.input}
                                            placeholder="Ex: Como poderíamos reduzir o tempo de espera?"
                                            value={hmwQuestion}
                                            onChange={(e) => setHmwQuestion(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && addHmw()}
                                        />
                                        <button onClick={addHmw} className={styles.addButton} style={{ width: 'auto', padding: '0 24px' }}>
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h3 className={styles.sectionTitle} style={{ marginTop: "16px" }}>Questões Definidas</h3>
                        <div className={styles.listGrid}>
                            {(data.hmw || []).map((item, index) => {
                                const linkedFinding = data.findings.find(f => f.id === item.insightId);
                                return (
                                    <div key={`${item.id}-${index}`} className={styles.linkItem} style={{ alignItems: 'flex-start' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                                            {linkedFinding && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span className={styles.emotionBadge} data-emotion="negative" style={{ background: '#ef535020', color: '#ef5350', border: 'none' }}>Dor</span>
                                                    <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>
                                                        {linkedFinding.content}
                                                    </span>
                                                </div>
                                            )}
                                            <span style={{ fontSize: '1.1rem', color: '#e4e4e7', fontWeight: 500 }}>{item.question}</span>
                                        </div>
                                        <button onClick={() => removeHmw(item.id)} className={styles.iconButton}><Trash2 size={16} /></button>
                                    </div>
                                );
                            })}
                            {data.hmw?.length === 0 && (
                                <div className={styles.emptyText} style={{ background: 'transparent', border: '1px dashed #3f3f46' }}>Nenhuma questão HMW definida ainda.</div>
                            )}
                        </div>
                    </div>
                )
            }

            {
                activeTab === "success" && (
                    <div className={styles.tabContent}>
                        <div className={styles.creatorCard}>
                            <h2 className={styles.sectionTitle} style={{ marginBottom: "20px" }}>Definir Critério de Sucesso</h2>
                            <div className={styles.formGroup} style={{ marginBottom: "16px" }}>
                                <label className={styles.formLabel}>Problema Relacionado</label>
                                <CustomSelect
                                    value={successProblemId}
                                    onChange={setSuccessProblemId}
                                    placeholder="Selecione um problema..."
                                    options={pains.map(p => ({
                                        value: p.id,
                                        label: p.content.substring(0, 80) + (p.content.length > 80 ? '...' : '')
                                    }))}
                                />
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formCol}>
                                    <label className={styles.formLabel}>Solução Proposta</label>
                                    <input
                                        className={styles.input}
                                        placeholder="Qual a solução?"
                                        value={successSolution}
                                        onChange={(e) => setSuccessSolution(e.target.value)}
                                    />
                                </div>
                                <div className={styles.formCol}>
                                    <label className={styles.formLabel}>Impacto Esperado (Métrica)</label>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <input
                                            className={styles.input}
                                            placeholder="Ex: Aumentar conversão em 15%..."
                                            value={successImpact}
                                            onChange={(e) => setSuccessImpact(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && addSuccessCriteria()}
                                        />
                                        <button onClick={addSuccessCriteria} className={styles.addButton} style={{ width: 'auto', padding: '0 24px' }}>
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h3 className={styles.sectionTitle} style={{ marginTop: "16px" }}>Matriz de Sucesso</h3>
                        <div className={styles.listGrid}>
                            {(data.successCriteria || []).map((item, index) => {
                                const linkedFinding = data.findings.find(f => f.id === item.problemId);
                                return (
                                    <div key={`${item.id}-${index}`} className={styles.linkItem} style={{ flexDirection: 'column', alignItems: 'stretch', gap: '16px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            {linkedFinding && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span className={styles.emotionBadge} data-emotion="negative" style={{ background: '#ef535020', color: '#ef5350', border: 'none' }}>Problema Original</span>
                                                    <span style={{ fontSize: '0.9rem', color: '#d4d4d8' }}>
                                                        {linkedFinding.content}
                                                    </span>
                                                </div>
                                            )}
                                            <button onClick={() => removeSuccessCriteria(item.id)} className={styles.iconButton}><Trash2 size={16} /></button>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div>
                                                <span className={styles.formLabel} style={{ fontSize: '0.75rem', display: 'block', marginBottom: '4px' }}>SOLUÇÃO</span>
                                                <div style={{ color: '#a1dea1', fontSize: '1rem' }}>{item.solution}</div>
                                            </div>
                                            <div>
                                                <span className={styles.formLabel} style={{ fontSize: '0.75rem', display: 'block', marginBottom: '4px' }}>IMPACTO</span>
                                                <div style={{ color: '#e4e4e7', fontSize: '1rem', fontWeight: 600 }}>{item.impact}</div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            {data.successCriteria?.length === 0 && (
                                <div className={styles.emptyText} style={{ background: 'transparent', border: '1px dashed #3f3f46' }}>Nenhum critério de sucesso definido.</div>
                            )}
                        </div>
                    </div>
                )
            }
        </div >
    );
}
