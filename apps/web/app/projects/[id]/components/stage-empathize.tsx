import { useState, useEffect } from "react";
import { ProjectData, JourneyStep } from "../../../../lib/projects-store";
import { Plus, Trash2, X, RefreshCw, Pencil, Minus } from "lucide-react";
import styles from "./stages.module.css";

interface Props {
    data: ProjectData["stages"]["empathize"];
    onUpdate: (data: ProjectData["stages"]["empathize"]) => void;
}

const MALE_AVATARS = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces"
];

const FEMALE_AVATARS = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1554151228-14d9def656ec?w=150&h=150&fit=crop&crop=faces"
];

const ABSTRACT_COVERS = [
    "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80",
    "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80",
    "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80",
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?w=800&q=80",
    "https://images.unsplash.com/photo-1614851099511-773084f6911d?w=800&q=80",
    "https://images.unsplash.com/photo-1614850523018-c4148400d728?w=800&q=80",
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80"
];

function PersonaModal({ persona, onSave, onCancel }: { persona: any, onSave: (p: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = useState(persona);

    const updateField = (field: string, value: any) => {
        setFormData({ ...formData, [field]: value });
    };

    const addItem = (field: "goals" | "frustrations", value: string) => {
        if (!value) return;
        setFormData({ ...formData, [field]: [...(formData[field] || []), value] });
    };

    const removeItem = (field: "goals" | "frustrations", index: number) => {
        const newItems = (formData[field] || []).filter((_: any, i: number) => i !== index);
        setFormData({ ...formData, [field]: newItems });
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h3>Editar Persona</h3>
                    <button onClick={onCancel} className={styles.closeBtn}><X size={20} /></button>
                </div>
                <div className={styles.modalBody}>
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Nome</label>
                        <input
                            className={styles.formInput}
                            value={formData.name}
                            onChange={(e) => updateField("name", e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Ocupação</label>
                        <input
                            className={styles.formInput}
                            value={formData.occupation}
                            onChange={(e) => updateField("occupation", e.target.value)}
                        />
                    </div>

                    <div className={styles.formRow}>
                        <div className={`${styles.formGroup} ${styles.formCol}`}>
                            <label className={styles.formLabel}>Idade</label>
                            <input
                                className={styles.formInput}
                                value={formData.age}
                                onChange={(e) => updateField("age", e.target.value)}
                            />
                        </div>
                        <div className={`${styles.formGroup} ${styles.formCol}`}>
                            <label className={styles.formLabel}>Sexo</label>
                            <div className={styles.customSelectWrapper}>
                                <div
                                    className={styles.customSelectTrigger}
                                    onClick={() => {
                                        const el = document.getElementById('sex-dropdown');
                                        if (el) el.style.display = el.style.display === 'block' ? 'none' : 'block';
                                    }}
                                >
                                    {formData.sex === 'male' ? 'Masculino' : 'Feminino'}
                                </div>
                                <div id="sex-dropdown" className={styles.customSelectOptions}>
                                    <div
                                        className={styles.customOption}
                                        onClick={() => {
                                            updateField("sex", "female");
                                            const el = document.getElementById('sex-dropdown');
                                            if (el) el.style.display = 'none';
                                        }}
                                    >
                                        Feminino
                                    </div>
                                    <div
                                        className={styles.customOption}
                                        onClick={() => {
                                            updateField("sex", "male");
                                            const el = document.getElementById('sex-dropdown');
                                            if (el) el.style.display = 'none';
                                        }}
                                    >
                                        Masculino
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Biografia</label>
                        <textarea
                            className={styles.formTextarea}
                            rows={4}
                            value={formData.description}
                            onChange={(e) => updateField("description", e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Objetivos</label>
                        <div className={styles.tagsContainer}>
                            {(formData.goals || []).map((goal: string, i: number) => (
                                <span key={i} className={styles.tag}>
                                    {goal}
                                    <button onClick={() => removeItem("goals", i)}><X size={12} /></button>
                                </span>
                            ))}
                            <input
                                className={styles.tagInput}
                                placeholder="+ Adicionar (Enter)"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        addItem("goals", e.currentTarget.value);
                                        e.currentTarget.value = "";
                                    }
                                }}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Frustrações</label>
                        <div className={styles.tagsContainer}>
                            {(formData.frustrations || []).map((frust: string, i: number) => (
                                <span key={i} className={`${styles.tag} ${styles.tagRed}`}>
                                    {frust}
                                    <button onClick={() => removeItem("frustrations", i)}><X size={12} /></button>
                                </span>
                            ))}
                            <input
                                className={styles.tagInput}
                                placeholder="+ Adicionar (Enter)"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        addItem("frustrations", e.currentTarget.value);
                                        e.currentTarget.value = "";
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div className={styles.modalFooter}>
                    <button onClick={onCancel} className={styles.cancelBtn}>Cancelar</button>
                    <button onClick={() => onSave(formData)} className={styles.saveBtn}>Salvar Alterações</button>
                </div>
            </div>
        </div>
    );
}

function JourneyModal({ step, onSave, onCancel }: { step: any, onSave: (s: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = useState(step);

    const updateField = (field: string, value: any) => {
        setFormData({ ...formData, [field]: value });
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h3>{step.id ? "Editar Etapa" : "Nova Etapa"}</h3>
                    <button onClick={onCancel} className={styles.closeBtn}><X size={20} /></button>
                </div>
                <div className={styles.modalBody}>
                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Nome da Etapa</label>
                        <input
                            className={styles.formInput}
                            value={formData.step}
                            onChange={(e) => updateField("step", e.target.value)}
                            placeholder="Ex: Acesso ao site"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Ação do Usuário</label>
                        <textarea
                            className={styles.formTextarea}
                            rows={2}
                            value={formData.action}
                            onChange={(e) => updateField("action", e.target.value)}
                            placeholder="O que o usuário faz?"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Emoção</label>
                        <div className={styles.formRow}>
                            {[
                                { value: "positive", label: "Positiva 😀", color: "#4caf50" },
                                { value: "neutral", label: "Neutra 😐", color: "#ff9800" },
                                { value: "negative", label: "Negativa 😫", color: "#f44336" }
                            ].map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => updateField("emotion", opt.value)}
                                    className={styles.tag}
                                    style={{
                                        backgroundColor: formData.emotion === opt.value ? opt.color + "20" : "transparent",
                                        color: formData.emotion === opt.value ? opt.color : "var(--muted)",
                                        borderColor: formData.emotion === opt.value ? opt.color : "var(--border)",
                                        cursor: "pointer",
                                        flex: 1,
                                        justifyContent: "center"
                                    }}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Dores / Problemas</label>
                        <textarea
                            className={styles.formTextarea}
                            rows={2}
                            value={formData.pains}
                            onChange={(e) => updateField("pains", e.target.value)}
                            placeholder="O que incomoda o usuário?"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Oportunidades</label>
                        <textarea
                            className={styles.formTextarea}
                            rows={2}
                            value={formData.opportunities}
                            onChange={(e) => updateField("opportunities", e.target.value)}
                            placeholder="Como podemos melhorar?"
                        />
                    </div>
                </div>
                <div className={styles.modalFooter}>
                    <button onClick={onCancel} className={styles.cancelBtn}>Cancelar</button>
                    <button onClick={() => onSave(formData)} className={styles.saveBtn}>Salvar</button>
                </div>
            </div>
        </div>
    );
}

export function StageEmpathize({ data, onUpdate }: Props) {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [editingJourneyIndex, setEditingJourneyIndex] = useState<number | null>(null);

    const getRandomAvatar = (sex: "male" | "female") => {
        const list = sex === "male" ? MALE_AVATARS : FEMALE_AVATARS;
        return list[Math.floor(Math.random() * list.length)];
    };

    const getRandomCover = () => {
        return ABSTRACT_COVERS[Math.floor(Math.random() * ABSTRACT_COVERS.length)];
    };

    const generateId = () => {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    };

    const handleAddPersona = () => {
        const sex: "male" | "female" = "female";
        const newPersona = {
            id: generateId(),
            name: "Nova Persona",
            age: "25",
            sex: sex,
            occupation: "Profissão",
            description: "Breve descrição da persona...",
            goals: [],
            frustrations: [],
            avatar: getRandomAvatar(sex) || "",
            coverImage: getRandomCover() || ""
        };
        onUpdate({ ...data, personas: [...data.personas, newPersona] });
        setEditingIndex(data.personas.length); // Open modal for new persona
    };

    const handleSavePersona = (updatedPersona: any) => {
        if (editingIndex === null) return;
        const newPersonas = [...data.personas];

        // If sex changes, update avatar automatically
        if (updatedPersona.sex !== newPersonas[editingIndex].sex) {
            updatedPersona.avatar = getRandomAvatar(updatedPersona.sex);
        }

        newPersonas[editingIndex] = updatedPersona;
        onUpdate({ ...data, personas: newPersonas });
        setEditingIndex(null);
    };

    const refreshCover = (index: number) => {
        const newPersonas = [...data.personas];
        newPersonas[index] = { ...newPersonas[index], coverImage: getRandomCover() };
        onUpdate({ ...data, personas: newPersonas });
    };

    const removePersona = (index: number) => {
        const newPersonas = data.personas.filter((_, i) => i !== index);
        onUpdate({ ...data, personas: newPersonas });
    };

    const handleAddJourneyStep = () => {
        const newStep: JourneyStep = {
            id: generateId(),
            step: "Nova Etapa",
            action: "",
            emotion: "neutral",
            pains: "",
            opportunities: ""
        };
        // Ensure asIsJourney is an array
        const currentJourney = Array.isArray(data.asIsJourney) ? data.asIsJourney : [];
        onUpdate({ ...data, asIsJourney: [...currentJourney, newStep] });
        setEditingJourneyIndex(currentJourney.length);
    };

    const handleSaveJourneyStep = (updatedStep: JourneyStep) => {
        if (editingJourneyIndex === null) return;
        const currentJourney = Array.isArray(data.asIsJourney) ? data.asIsJourney : [];
        const newJourney = [...currentJourney];
        newJourney[editingJourneyIndex] = updatedStep;
        onUpdate({ ...data, asIsJourney: newJourney });
        setEditingJourneyIndex(null);
    };

    const removeJourneyStep = (index: number) => {
        const currentJourney = Array.isArray(data.asIsJourney) ? data.asIsJourney : [];
        const newJourney = currentJourney.filter((_, i) => i !== index);
        onUpdate({ ...data, asIsJourney: newJourney });
    };

    const [activeStep, setActiveStep] = useState<"personas" | "journey" | "csd">("personas");
    const [openAccordion, setOpenAccordion] = useState<string | null>("certainties");

    return (
        <div className={styles.stageContainer}>
            <div className={styles.subNav}>
                <button
                    className={`${styles.subNavButton} ${activeStep === "personas" ? styles.subNavButtonActive : ""}`}
                    onClick={() => setActiveStep("personas")}
                >
                    Personas
                </button>
                <button
                    className={`${styles.subNavButton} ${activeStep === "journey" ? styles.subNavButtonActive : ""}`}
                    onClick={() => setActiveStep("journey")}
                >
                    Jornada AS-IS
                </button>
                <button
                    className={`${styles.subNavButton} ${activeStep === "csd" ? styles.subNavButtonActive : ""}`}
                    onClick={() => setActiveStep("csd")}
                >
                    Matriz CSD
                </button>
            </div>

            {activeStep === "personas" && (
                <>
                    {editingIndex !== null && data.personas[editingIndex] && (
                        <PersonaModal
                            persona={data.personas[editingIndex]}
                            onSave={handleSavePersona}
                            onCancel={() => setEditingIndex(null)}
                        />
                    )}

                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Personas</h2>
                            <button onClick={handleAddPersona} className={styles.addButton}>
                                <Plus size={16} /> Adicionar Persona
                            </button>
                        </div>

                        <div className={styles.grid}>
                            {data.personas.map((persona, index) => (
                                <div key={persona.id || index} className={styles.card}>
                                    <div
                                        className={styles.cardCover}
                                        style={{ backgroundImage: `url(${persona.coverImage || ABSTRACT_COVERS[0]})` }}
                                    >
                                        <div className={styles.cardActions}>
                                            <button onClick={() => setEditingIndex(index)} className={styles.actionBtn} title="Editar">
                                                <Pencil size={14} />
                                            </button>
                                            <button onClick={() => refreshCover(index)} className={styles.actionBtn} title="Trocar Capa">
                                                <RefreshCw size={14} />
                                            </button>
                                            <button onClick={() => removePersona(index)} className={styles.actionBtn} title="Excluir">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className={styles.cardContent}>
                                        <div className={styles.avatarWrapper}>
                                            <img
                                                src={persona.avatar || getRandomAvatar("female")}
                                                alt="Avatar"
                                                className={styles.avatarImg}
                                            />
                                        </div>

                                        <div className={styles.headerRow}>
                                            <div className={styles.headerInfo}>
                                                <h3 className={styles.cardTitle}>{persona.name}</h3>
                                                <p className={styles.cardSubtitle}>{persona.occupation}</p>
                                            </div>
                                            <span className={styles.ageText}>{persona.age} anos</span>
                                        </div>

                                        <div className={styles.bioBox}>
                                            <p className={styles.bioText}>{persona.description}</p>
                                        </div>

                                        {(persona.goals?.length > 0 || persona.frustrations?.length > 0) && (
                                            <div className={styles.tagsSection}>
                                                {persona.goals?.length > 0 && (
                                                    <div className={styles.tagsGroup}>
                                                        <span className={styles.tagLabel}>Objetivos</span>
                                                        <div className={styles.tagsContainer}>
                                                            {(persona.goals || []).map((goal, i) => (
                                                                <span key={i} className={styles.tag}>{goal}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                                {persona.frustrations?.length > 0 && (
                                                    <div className={styles.tagsGroup}>
                                                        <span className={styles.tagLabel}>Frustrações</span>
                                                        <div className={styles.tagsContainer}>
                                                            {(persona.frustrations || []).map((frust, i) => (
                                                                <span key={i} className={`${styles.tag} ${styles.tagRed}`}>{frust}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </>
            )}

            {activeStep === "journey" && (
                <>
                    {editingJourneyIndex !== null && (
                        <JourneyModal
                            step={(data.asIsJourney as JourneyStep[])[editingJourneyIndex]}
                            onSave={handleSaveJourneyStep}
                            onCancel={() => setEditingJourneyIndex(null)}
                        />
                    )}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Jornada AS-IS</h2>
                            <button onClick={handleAddJourneyStep} className={styles.addButton}>
                                <Plus size={16} /> Adicionar Etapa
                            </button>
                        </div>
                        <div className={styles.timelineContainer}>
                            {(Array.isArray(data.asIsJourney) ? data.asIsJourney : []).map((step: JourneyStep, index: number) => (
                                <div key={step.id || index} className={styles.timelineItem}>
                                    <div className={styles.timelineHeader}>
                                        <div className={styles.headerLeft}>
                                            <span className={styles.stepNumber}>{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                                            <div className={styles.emotionBadge} data-emotion={step.emotion}>
                                                {step.emotion === "positive" && "Positiva"}
                                                {step.emotion === "neutral" && "Neutra"}
                                                {step.emotion === "negative" && "Negativa"}
                                            </div>
                                        </div>
                                        <div className={styles.timelineActions}>
                                            <button onClick={() => setEditingJourneyIndex(index)} className={styles.iconButton}>
                                                <Pencil size={14} />
                                            </button>
                                            <button onClick={() => removeJourneyStep(index)} className={styles.iconButton}>
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className={styles.timelineDivider} />

                                    <h3 className={styles.timelineTitle}>{step.step}</h3>
                                    <p className={styles.timelineAction}>{step.action}</p>

                                    {(step.pains || step.opportunities) && <div className={styles.timelineDivider} />}

                                    <div className={styles.timelineContent}>
                                        {step.pains && (
                                            <div className={styles.timelineRow}>
                                                <span className={styles.timelineLabel} style={{ color: "#ef5350" }}>Dores</span>
                                                <p className={styles.timelineText}>{step.pains}</p>
                                            </div>
                                        )}

                                        {step.opportunities && (
                                            <div className={styles.timelineRow}>
                                                <span className={styles.timelineLabel} style={{ color: "#66bb6a" }}>Oportunidades</span>
                                                <p className={styles.timelineText}>{step.opportunities}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {(!data.asIsJourney || data.asIsJourney.length === 0) && (
                                <div className={styles.emptyText}>
                                    Nenhuma etapa registrada. Clique em "Adicionar Etapa" para começar.
                                </div>
                            )}
                        </div>
                    </section>
                </>
            )}

            {activeStep === "csd" && (
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Matriz CSD</h2>
                    <div className={styles.grid} style={{ gridTemplateColumns: "repeat(3, 1fr)", alignItems: "start" }}>
                        {/* Certezas */}
                        <div className={styles.accordionItem}>
                            <div
                                className={styles.accordionHeader}
                                onClick={() => setOpenAccordion(openAccordion === "certainties" ? null : "certainties")}
                            >
                                <h3 className={styles.accordionTitle} style={{ color: "#81c784" }}>Certezas</h3>
                                <div className={styles.accordionIcon}>
                                    {openAccordion === "certainties" ? <Minus size={16} /> : <Plus size={16} />}
                                </div>
                            </div>
                            {openAccordion === "certainties" && (
                                <div className={styles.accordionContent}>
                                    <div className={styles.tagsContainer} style={{ flexDirection: "column", marginTop: "16px" }}>
                                        {(data.csdMatrix?.certainties || []).map((item, i) => (
                                            <div key={i} className={styles.tag} style={{ justifyContent: "space-between", width: "100%", padding: "12px 16px", fontSize: "0.9rem" }}>
                                                <span>{item}</span>
                                                <button onClick={() => {
                                                    const newItems = data.csdMatrix.certainties.filter((_, idx) => idx !== i);
                                                    onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, certainties: newItems } });
                                                }}><X size={14} /></button>
                                            </div>
                                        ))}
                                        <input
                                            className={styles.input}
                                            placeholder="+ Adicionar Certeza"
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    const val = e.currentTarget.value;
                                                    if (val) {
                                                        const newItems = [...(data.csdMatrix?.certainties || []), val];
                                                        onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, certainties: newItems } });
                                                        e.currentTarget.value = "";
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Suposições */}
                        <div className={styles.accordionItem}>
                            <div
                                className={styles.accordionHeader}
                                onClick={() => setOpenAccordion(openAccordion === "assumptions" ? null : "assumptions")}
                            >
                                <h3 className={styles.accordionTitle} style={{ color: "#fff176" }}>Suposições</h3>
                                <div className={styles.accordionIcon}>
                                    {openAccordion === "assumptions" ? <Minus size={16} /> : <Plus size={16} />}
                                </div>
                            </div>
                            {openAccordion === "assumptions" && (
                                <div className={styles.accordionContent}>
                                    <div className={styles.tagsContainer} style={{ flexDirection: "column", marginTop: "16px" }}>
                                        {(data.csdMatrix?.assumptions || []).map((item, i) => (
                                            <div key={i} className={styles.tag} style={{ justifyContent: "space-between", width: "100%", padding: "12px 16px", fontSize: "0.9rem" }}>
                                                <span>{item}</span>
                                                <button onClick={() => {
                                                    const newItems = data.csdMatrix.assumptions.filter((_, idx) => idx !== i);
                                                    onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, assumptions: newItems } });
                                                }}><X size={14} /></button>
                                            </div>
                                        ))}
                                        <input
                                            className={styles.input}
                                            placeholder="+ Adicionar Suposição"
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    const val = e.currentTarget.value;
                                                    if (val) {
                                                        const newItems = [...(data.csdMatrix?.assumptions || []), val];
                                                        onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, assumptions: newItems } });
                                                        e.currentTarget.value = "";
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Dúvidas */}
                        <div className={styles.accordionItem}>
                            <div
                                className={styles.accordionHeader}
                                onClick={() => setOpenAccordion(openAccordion === "doubts" ? null : "doubts")}
                            >
                                <h3 className={styles.accordionTitle} style={{ color: "#e57373" }}>Dúvidas</h3>
                                <div className={styles.accordionIcon}>
                                    {openAccordion === "doubts" ? <Minus size={16} /> : <Plus size={16} />}
                                </div>
                            </div>
                            {openAccordion === "doubts" && (
                                <div className={styles.accordionContent}>
                                    <div className={styles.tagsContainer} style={{ flexDirection: "column", marginTop: "16px" }}>
                                        {(data.csdMatrix?.doubts || []).map((item, i) => (
                                            <div key={i} className={styles.tag} style={{ justifyContent: "space-between", width: "100%", padding: "12px 16px", fontSize: "0.9rem" }}>
                                                <span>{item}</span>
                                                <button onClick={() => {
                                                    const newItems = data.csdMatrix.doubts.filter((_, idx) => idx !== i);
                                                    onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, doubts: newItems } });
                                                }}><X size={14} /></button>
                                            </div>
                                        ))}
                                        <input
                                            className={styles.input}
                                            placeholder="+ Adicionar Dúvida"
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    const val = e.currentTarget.value;
                                                    if (val) {
                                                        const newItems = [...(data.csdMatrix?.doubts || []), val];
                                                        onUpdate({ ...data, csdMatrix: { ...data.csdMatrix, doubts: newItems } });
                                                        e.currentTarget.value = "";
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
