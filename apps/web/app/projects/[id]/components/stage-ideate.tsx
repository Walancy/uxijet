"use client";

import { useState, useRef, useEffect } from "react";
import { ProjectData, Note } from "../../../../lib/projects-store";
import { Plus, X, Trash2, Zap, Layers, Filter, Layout, Minus, Move } from "lucide-react";
import styles from "./stage-ideate.module.css";
import commonStyles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["ideate"];
    onUpdate: (data: ProjectData["stages"]["ideate"]) => void;
}

const COLORS = ["#ffeb3b", "#a7ffeb", "#f48fb1", "#ffffff", "#80d8ff"];
const GROUP_COLORS = ["#ffcc80", "#e6ee9c", "#80cbc4", "#b39ddb", "#ef9a9a", "#90caf9"]; // Pastel colors for groups

export function StageIdeate({ data, onUpdate }: Props) {
    const [activeTab, setActiveTab] = useState("warmup");
    const [notes, setNotes] = useState<Note[]>(data.notes);
    const containerRef = useRef<HTMLDivElement>(null);
    const [draggingId, setDraggingId] = useState<string | null>(null);

    // Zoom & Pan State
    const [viewState, setViewState] = useState({ x: 0, y: 0, zoom: 1 });
    const [isPanning, setIsPanning] = useState(false);
    const [startPan, setStartPan] = useState({ x: 0, y: 0 });
    const [initialView, setInitialView] = useState({ x: 0, y: 0 });
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 }); // for note dragging offset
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

    const handleWheel = (e: React.WheelEvent) => {
        // Always zoom on scroll, preventing default browser scroll
        e.preventDefault();
        e.stopPropagation();

        // Adjust sensitivity: divide deltaY by a larger number for smoother zoom
        const scaleAmount = -e.deltaY * 0.001;
        const newZoom = Math.min(Math.max(viewState.zoom + scaleAmount, 0.1), 3);

        setViewState(prev => ({ ...prev, zoom: newZoom }));
    };

    const handleMouseDown = (e: React.MouseEvent, id?: string) => {
        if (id) {
            // Start dragging note
            e.stopPropagation();
            const note = notes.find(n => n.id === id);
            if (note) {
                setDraggingId(id);
                setDragStart({ x: e.clientX, y: e.clientY });
                // Store initial note position in offset for calculation
                setOffset({ x: note.x, y: note.y });
            }
        } else {
            // Start panning
            setIsPanning(true);
            setStartPan({ x: e.clientX, y: e.clientY });
            setInitialView({ x: viewState.x, y: viewState.y });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggingId) {
            // Calculate delta in screen pixels, then divide by zoom to get world delta
            const dx = (e.clientX - dragStart.x) / viewState.zoom;
            const dy = (e.clientY - dragStart.y) / viewState.zoom;

            const newX = offset.x + dx;
            const newY = offset.y + dy;

            setNotes(prev => prev.map(n =>
                n.id === draggingId ? { ...n, x: newX, y: newY } : n
            ));
        } else if (isPanning) {
            const dx = e.clientX - startPan.x;
            const dy = e.clientY - startPan.y;
            setViewState(prev => ({
                ...prev,
                x: initialView.x + dx,
                y: initialView.y + dy
            }));
        }
    };

    const handleMouseUp = () => {
        if (draggingId) {
            setDraggingId(null);
            saveNotes();
        }
        setIsPanning(false);
    };

    const zoomIn = () => setViewState(prev => ({ ...prev, zoom: Math.min(prev.zoom + 0.1, 3) }));
    const zoomOut = () => setViewState(prev => ({ ...prev, zoom: Math.max(prev.zoom - 0.1, 0.1) }));

    // New Sections Handlers

    const addGroup = () => {
        const newGroup = {
            id: generateId(),
            groupName: "Novo Grupo",
            color: GROUP_COLORS[Math.floor(Math.random() * GROUP_COLORS.length)],
            ideas: []
        };
        onUpdate({ ...data, groupedIdeas: [...(data.groupedIdeas || []), newGroup] });
    };

    const updateGroup = (index: number, field: string, value: any) => {
        const newGroups = [...(data.groupedIdeas || [])];
        const group = newGroups[index];
        if (group) {
            newGroups[index] = { ...group, [field]: value };
            onUpdate({ ...data, groupedIdeas: newGroups });
        }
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
        const idea = newIdeas[index];
        if (idea) {
            newIdeas[index] = { ...idea, [field]: value };
            onUpdate({ ...data, selectedIdeas: newIdeas });
        }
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
        const item = newItems[index];
        if (item) {
            newItems[index] = { ...item, [field]: value };
            onUpdate({ ...data, structuralBoard: newItems });
        }
    };

    return (
        <div className={commonStyles.stageContainer}>
            <div className={commonStyles.subNav}>
                <button
                    onClick={() => setActiveTab("warmup")}
                    className={`${commonStyles.subNavButton} ${activeTab === "warmup" ? commonStyles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Zap size={16} />
                        Aquecimento
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("groups")}
                    className={`${commonStyles.subNavButton} ${activeTab === "groups" ? commonStyles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Layers size={16} />
                        Agrupamento
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("selection")}
                    className={`${commonStyles.subNavButton} ${activeTab === "selection" ? commonStyles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Filter size={16} />
                        Seleção
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab("structure")}
                    className={`${commonStyles.subNavButton} ${activeTab === "structure" ? commonStyles.subNavButtonActive : ""}`}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Layout size={16} />
                        Estrutura
                    </div>
                </button>
            </div>

            {/* Aquecimento */}
            {activeTab === "warmup" && (
                <div className={commonStyles.tabContent}>
                    <div className={styles.toolbar} style={{ marginBottom: '16px' }}>
                        <h2 className={styles.title}>Aquecimento (Crazy Ideas)</h2>
                        <button onClick={addNote} className={styles.addButton}>
                            <Plus size={16} /> Novo Post-it
                        </button>
                    </div>

                    <div
                        className={styles.board}
                        ref={containerRef}
                        onMouseDown={(e) => handleMouseDown(e)}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onWheel={handleWheel}
                        style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
                    >
                        <div style={{
                            transform: `translate(${viewState.x}px, ${viewState.y}px) scale(${viewState.zoom})`,
                            transformOrigin: '0 0',
                            width: '100%',
                            height: '100%',
                            position: 'relative'
                        }}>
                            {notes.map((note) => (
                                <div
                                    key={note.id}
                                    className={styles.note}
                                    style={{
                                        left: note.x,
                                        top: note.y,
                                        backgroundColor: note.color,
                                        zIndex: draggingId === note.id ? 100 : 1,
                                        cursor: draggingId === note.id ? 'grabbing' : 'grab'
                                    }}
                                    onMouseDown={(e) => handleMouseDown(e, note.id)}
                                >
                                    <div className={styles.noteHeader}>
                                        <button onClick={() => deleteNote(note.id)} className={styles.deleteButton} onMouseDown={e => e.stopPropagation()}>
                                            <X size={12} />
                                        </button>
                                    </div>
                                    <textarea
                                        className={styles.noteContent}
                                        value={note.content}
                                        onChange={(e) => updateNoteContent(note.id, e.target.value)}
                                        onBlur={saveNotes}
                                        onMouseDown={e => e.stopPropagation()} // Allow text selection without dragging note
                                        placeholder="Ideia maluca..."
                                    />
                                </div>
                            ))}
                        </div>

                        <div className={styles.zoomControls}>
                            <button onClick={zoomOut} className={styles.zoomButton}><Minus size={16} /></button>
                            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'flex', alignItems: 'center' }}>{Math.round(viewState.zoom * 100)}%</span>
                            <button onClick={zoomIn} className={styles.zoomButton}><Plus size={16} /></button>
                        </div>

                        {notes.length === 0 && (
                            <div className={styles.emptyState}>
                                Clique em "Novo Post-it" para começar o aquecimento
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Agrupamento de Ideias */}
            {activeTab === "groups" && (
                <div className={styles.groupingContainer}>
                    {/* Sidebar with Warmup Ideas */}
                    <div className={styles.notesSidebar}>
                        <div className={styles.sidebarTitle}>Banco de Ideias</div>
                        {notes.map(note => (
                            <div
                                key={note.id}
                                draggable
                                onDragStart={(e) => {
                                    e.dataTransfer.setData("text/plain", note.content);
                                    e.dataTransfer.effectAllowed = "copy";
                                }}
                                className={styles.miniNote}
                                style={{ backgroundColor: note.color }}
                            >
                                {note.content || "Sem texto"}
                            </div>
                        ))}
                        {notes.length === 0 && <div style={{ fontSize: '0.8rem', color: '#71717a' }}>Nenhuma ideia criada no aquecimento.</div>}
                    </div>

                    {/* Kanban Board */}
                    <div className={styles.groupsBoard}>
                        <div className={styles.groupsToolbar}>
                            <h2 className={commonStyles.sectionTitle} style={{ margin: 0 }}>Quadros de Agrupamento</h2>
                            <button onClick={addGroup} className={commonStyles.addButton}>
                                <Plus size={16} /> Novo Grupo
                            </button>
                        </div>
                        <div className={styles.columnsContainer}>
                            {(data.groupedIdeas || []).map((group, index) => (
                                <div
                                    key={group.id || index}
                                    className={styles.groupColumn}
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        const content = e.dataTransfer.getData("text/plain");
                                        if (content) addIdeaToGroup(index, content);
                                    }}
                                >
                                    <div className={styles.columnHeader} style={{ backgroundColor: group.color || '#f4f4f5' }}>
                                        <input
                                            className={commonStyles.input}
                                            style={{
                                                fontWeight: "bold",
                                                background: 'transparent',
                                                border: 'none',
                                                padding: '4px',
                                                color: '#1a1a1a'
                                            }}
                                            value={group.groupName}
                                            onChange={(e) => updateGroup(index, "groupName", e.target.value)}
                                            placeholder="Nome do Grupo"
                                        />
                                        <button
                                            onClick={() => {
                                                const newGroups = data.groupedIdeas.filter((_, i) => i !== index);
                                                onUpdate({ ...data, groupedIdeas: newGroups });
                                            }}
                                            style={{
                                                alignSelf: 'flex-end',
                                                fontSize: '0.7rem',
                                                background: 'rgba(0,0,0,0.1)',
                                                border: 'none',
                                                padding: '2px 6px',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                color: '#1a1a1a'
                                            }}
                                        >
                                            Remover Coluna
                                        </button>
                                    </div>
                                    <div className={styles.columnBody}>
                                        {group.ideas.map((idea, i) => (
                                            <div
                                                key={i}
                                                className={styles.groupIdeaCard}
                                                style={{
                                                    backgroundColor: group.color || '#fff',
                                                    color: '#000' // Ensure text is dark on pastel backgrounds
                                                }}
                                            >
                                                {idea}
                                                <button
                                                    onClick={() => removeIdeaFromGroup(index, i)}
                                                    className={styles.deleteIdeaBtn}
                                                >
                                                    <X size={12} color="#000" />
                                                </button>
                                            </div>
                                        ))}
                                        <input
                                            className={commonStyles.input}
                                            placeholder="+ Digite e Enter"
                                            style={{ fontSize: '0.85rem', padding: '8px', marginTop: 'auto' }}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    addIdeaToGroup(index, e.currentTarget.value);
                                                    e.currentTarget.value = "";
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Seleção de Ideias */}
            {activeTab === "selection" && (
                <div className={commonStyles.tabContent}>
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
                </div>
            )}

            {/* Quadro Estrutural */}
            {activeTab === "structure" && (
                <div className={commonStyles.tabContent}>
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
                </div>
            )}
        </div>
    );
}
