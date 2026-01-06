"use client";

import { useState, useRef, useEffect } from "react";
import { ProjectData, Note } from "../../../../lib/projects-store";
import { Plus, X, Trash2 } from "lucide-react";
import styles from "./stage-ideate.module.css";
import commonStyles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["ideate"];
    onUpdate: (data: ProjectData["stages"]["ideate"]) => void;
}

const COLORS = ["#ffeb3b", "#a7ffeb", "#f48fb1", "#ffffff", "#80d8ff"];

export function StageIdeate({ data, onUpdate }: Props) {
    const [notes, setNotes] = useState<Note[]>(data.notes);
    const containerRef = useRef<HTMLDivElement>(null);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        setNotes(data.notes);
    }, [data.notes]);

    const generateId = () => {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    };

    const addNote = () => {
        const newNote: Note = {
            id: generateId(),
            content: "",
            x: Math.random() * 200 + 50,
            y: Math.random() * 200 + 50,
            color: COLORS[Math.floor(Math.random() * COLORS.length)] || "#ffffff"
        };
        const updatedNotes = [...notes, newNote];
        setNotes(updatedNotes);
        onUpdate({ ...data, notes: updatedNotes });
    };

    const updateNoteContent = (id: string, content: string) => {
        const updatedNotes = notes.map(n => n.id === id ? { ...n, content } : n);
        setNotes(updatedNotes);
    };

    const saveNotes = () => {
        onUpdate({ ...data, notes });
    };

    const deleteNote = (id: string) => {
        const updatedNotes = notes.filter(n => n.id !== id);
        setNotes(updatedNotes);
        onUpdate({ ...data, notes: updatedNotes });
    };

    const handleMouseDown = (e: React.MouseEvent, id: string, x: number, y: number) => {
        e.stopPropagation(); // Prevent triggering other clicks
        setDraggingId(id);
        setOffset({
            x: e.clientX - x,
            y: e.clientY - y
        });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggingId) {
            const newX = e.clientX - offset.x;
            const newY = e.clientY - offset.y;

            setNotes(prev => prev.map(n =>
                n.id === draggingId ? { ...n, x: newX, y: newY } : n
            ));
        }
    };

    const handleMouseUp = () => {
        if (draggingId) {
            setDraggingId(null);
            saveNotes();
        }
    };

    // New Sections Handlers

    const addGroup = () => {
        const newGroup = { id: generateId(), groupName: "Novo Grupo", ideas: [] };
        onUpdate({ ...data, groupedIdeas: [...(data.groupedIdeas || []), newGroup] });
    };

    const updateGroup = (index: number, field: string, value: any) => {
        const newGroups = [...(data.groupedIdeas || [])];
        newGroups[index] = { ...newGroups[index], [field]: value };
        onUpdate({ ...data, groupedIdeas: newGroups });
    };

    const addIdeaToGroup = (groupIndex: number, idea: string) => {
        if (!idea) return;
        const newGroups = [...(data.groupedIdeas || [])];
        newGroups[groupIndex].ideas.push(idea);
        onUpdate({ ...data, groupedIdeas: newGroups });
    };

    const removeIdeaFromGroup = (groupIndex: number, ideaIndex: number) => {
        const newGroups = [...(data.groupedIdeas || [])];
        newGroups[groupIndex].ideas = newGroups[groupIndex].ideas.filter((_, i) => i !== ideaIndex);
        onUpdate({ ...data, groupedIdeas: newGroups });
    };

    const addSelectedIdea = () => {
        const newIdea = {
            id: generateId(),
            idea: "",
            impact: "medium" as const,
            effort: "medium" as const,
            quadrant: "Ganha Rápido"
        };
        onUpdate({ ...data, selectedIdeas: [...(data.selectedIdeas || []), newIdea] });
    };

    const updateSelectedIdea = (index: number, field: string, value: any) => {
        const newIdeas = [...(data.selectedIdeas || [])];
        newIdeas[index] = { ...newIdeas[index], [field]: value };
        onUpdate({ ...data, selectedIdeas: newIdeas });
    };

    const addStructuralItem = () => {
        const newItem = {
            id: generateId(),
            screen: "",
            components: "",
            function: ""
        };
        onUpdate({ ...data, structuralBoard: [...(data.structuralBoard || []), newItem] });
    };

    const updateStructuralItem = (index: number, field: string, value: any) => {
        const newItems = [...(data.structuralBoard || [])];
        newItems[index] = { ...newItems[index], [field]: value };
        onUpdate({ ...data, structuralBoard: newItems });
    };

    return (
        <div className={styles.container}>
            {/* Aquecimento */}
            <section className={commonStyles.section}>
                <div className={styles.toolbar}>
                    <h2 className={styles.title}>Aquecimento (Crazy Ideas)</h2>
                    <button onClick={addNote} className={styles.addButton}>
                        <Plus size={16} /> Novo Post-it
                    </button>
                </div>

                <div
                    className={styles.board}
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                >
                    {notes.map((note) => (
                        <div
                            key={note.id}
                            className={styles.note}
                            style={{
                                left: note.x,
                                top: note.y,
                                backgroundColor: note.color,
                                zIndex: draggingId === note.id ? 100 : 1
                            }}
                            onMouseDown={(e) => handleMouseDown(e, note.id, note.x, note.y)}
                        >
                            <div className={styles.noteHeader}>
                                <button onClick={() => deleteNote(note.id)} className={styles.deleteButton}>
                                    <X size={12} />
                                </button>
                            </div>
                            <textarea
                                className={styles.noteContent}
                                value={note.content}
                                onChange={(e) => updateNoteContent(note.id, e.target.value)}
                                onBlur={saveNotes}
                                placeholder="Ideia maluca..."
                            />
                        </div>
                    ))}

                    {notes.length === 0 && (
                        <div className={styles.emptyState}>
                            Clique em "Novo Post-it" para começar o aquecimento
                        </div>
                    )}
                </div>
            </section>

            {/* Agrupamento de Ideias */}
            <section className={commonStyles.section}>
                <div className={commonStyles.sectionHeader}>
                    <h2 className={commonStyles.sectionTitle}>Agrupamento de Ideias</h2>
                    <button onClick={addGroup} className={commonStyles.addButton}>
                        <Plus size={16} /> Novo Grupo
                    </button>
                </div>
                <div className={commonStyles.grid} style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
                    {(data.groupedIdeas || []).map((group, index) => (
                        <div key={group.id || index} className={commonStyles.card} style={{ minHeight: "auto", padding: "16px" }}>
                            <input
                                className={commonStyles.input}
                                style={{ fontWeight: "bold", marginBottom: "12px" }}
                                value={group.groupName}
                                onChange={(e) => updateGroup(index, "groupName", e.target.value)}
                                placeholder="Nome do Grupo"
                            />
                            <div className={commonStyles.tagsContainer} style={{ flexDirection: "column", gap: "8px" }}>
                                {group.ideas.map((idea, i) => (
                                    <div key={i} className={commonStyles.tag} style={{ justifyContent: "space-between", width: "100%" }}>
                                        <span>{idea}</span>
                                        <button onClick={() => removeIdeaFromGroup(index, i)}><X size={12} /></button>
                                    </div>
                                ))}
                                <input
                                    className={commonStyles.input}
                                    placeholder="+ Adicionar Ideia (Enter)"
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            addIdeaToGroup(index, e.currentTarget.value);
                                            e.currentTarget.value = "";
                                        }
                                    }}
                                />
                            </div>
                            <button onClick={() => {
                                const newGroups = data.groupedIdeas.filter((_, i) => i !== index);
                                onUpdate({ ...data, groupedIdeas: newGroups });
                            }} className={commonStyles.iconButton} style={{ marginTop: "12px", alignSelf: "flex-end" }}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Seleção de Ideias */}
            <section className={commonStyles.section}>
                <div className={commonStyles.sectionHeader}>
                    <h2 className={commonStyles.sectionTitle}>Seleção de Ideias</h2>
                    <button onClick={addSelectedIdea} className={commonStyles.addButton}>
                        <Plus size={16} /> Adicionar Ideia
                    </button>
                </div>
                <div className={commonStyles.grid} style={{ gridTemplateColumns: "1fr" }}>
                    {(data.selectedIdeas || []).map((item, index) => (
                        <div key={item.id || index} className={commonStyles.card} style={{ minHeight: "auto", padding: "16px", flexDirection: "row", alignItems: "center", gap: "16px" }}>
                            <div style={{ flex: 2 }}>
                                <input
                                    className={commonStyles.input}
                                    value={item.idea}
                                    onChange={(e) => updateSelectedIdea(index, "idea", e.target.value)}
                                    placeholder="Ideia Selecionada"
                                />
                            </div>
                            <select
                                className={commonStyles.formSelect}
                                value={item.impact}
                                onChange={(e) => updateSelectedIdea(index, "impact", e.target.value)}
                            >
                                <option value="low">Impacto Baixo</option>
                                <option value="medium">Impacto Médio</option>
                                <option value="high">Impacto Alto</option>
                            </select>
                            <select
                                className={commonStyles.formSelect}
                                value={item.effort}
                                onChange={(e) => updateSelectedIdea(index, "effort", e.target.value)}
                            >
                                <option value="low">Esforço Baixo</option>
                                <option value="medium">Esforço Médio</option>
                                <option value="high">Esforço Alto</option>
                            </select>
                            <input
                                className={commonStyles.input}
                                style={{ width: "150px" }}
                                value={item.quadrant}
                                onChange={(e) => updateSelectedIdea(index, "quadrant", e.target.value)}
                                placeholder="Quadrante"
                            />
                            <button onClick={() => {
                                const newItems = data.selectedIdeas.filter((_, i) => i !== index);
                                onUpdate({ ...data, selectedIdeas: newItems });
                            }} className={commonStyles.iconButton}><Trash2 size={14} /></button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quadro Estrutural */}
            <section className={commonStyles.section}>
                <div className={commonStyles.sectionHeader}>
                    <h2 className={commonStyles.sectionTitle}>Quadro Estrutural Inicial</h2>
                    <button onClick={addStructuralItem} className={commonStyles.addButton}>
                        <Plus size={16} /> Adicionar Item
                    </button>
                </div>
                <div className={commonStyles.grid} style={{ gridTemplateColumns: "1fr" }}>
                    <div className={commonStyles.card} style={{ minHeight: "auto", padding: "16px", background: "transparent", border: "none", boxShadow: "none" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 2fr 40px", gap: "16px", fontWeight: "bold", color: "var(--muted-foreground)" }}>
                            <div>Tela/Painel</div>
                            <div>Componentes Esperados</div>
                            <div>Função do Componente</div>
                            <div></div>
                        </div>
                    </div>
                    {(data.structuralBoard || []).map((item, index) => (
                        <div key={item.id || index} className={commonStyles.card} style={{ minHeight: "auto", padding: "16px" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 2fr 40px", gap: "16px", alignItems: "start" }}>
                                <input
                                    className={commonStyles.input}
                                    value={item.screen}
                                    onChange={(e) => updateStructuralItem(index, "screen", e.target.value)}
                                    placeholder="Nome da Tela"
                                />
                                <textarea
                                    className={commonStyles.textarea}
                                    style={{ minHeight: "60px" }}
                                    value={item.components}
                                    onChange={(e) => updateStructuralItem(index, "components", e.target.value)}
                                    placeholder="Lista de componentes..."
                                />
                                <textarea
                                    className={commonStyles.textarea}
                                    style={{ minHeight: "60px" }}
                                    value={item.function}
                                    onChange={(e) => updateStructuralItem(index, "function", e.target.value)}
                                    placeholder="O que ele faz..."
                                />
                                <button onClick={() => {
                                    const newItems = data.structuralBoard.filter((_, i) => i !== index);
                                    onUpdate({ ...data, structuralBoard: newItems });
                                }} className={commonStyles.iconButton}><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
