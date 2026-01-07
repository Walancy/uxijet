"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type StageType = "empathize" | "define" | "ideate" | "prototype" | "test";

export interface Note {
    id: string;
    content: string;
    x: number;
    y: number;
    color: string;
}

export interface JourneyStep {
    id: string;
    step: string;
    action: string;
    emotion: "positive" | "neutral" | "negative";
    pains: string;
    opportunities: string;
}

export interface ProjectData {
    id: string;
    name: string;
    description: string;
    client: string;
    startDate: string;
    status: "active" | "completed" | "archived";
    stages: {
        empathize: {
            personas: {
                id: string;
                name: string;
                age: string;
                sex: "male" | "female";
                occupation: string;
                description: string;
                goals: string[];
                frustrations: string[];
                avatar: string;
                coverImage: string;
            }[];
            asIsJourney: JourneyStep[];
            csdMatrix: {
                certainties: string[];
                assumptions: string[];
                doubts: string[];
            };
            researchNotes: string;
        };
        define: {
            findings: {
                id: string;
                content: string;
                type: "pain" | "desire" | "behavior" | "barrier" | "opportunity";
                color: string;
                x: number;
                y: number;
            }[];
            hmw: { id: string; insightId: string; question: string }[];
            successCriteria: { id: string; problemId: string; solution: string; impact: string }[];
            competitors: { id: string; name: string; logo?: string; analysis: string }[];
            impactEffortMatrix: {
                id: string;
                problem: string;
                impact: "low" | "medium" | "high";
                effort: "low" | "medium" | "high";
                priority: "now" | "next" | "later" | "drop";
            }[];
            problemStatement: string;
            valueProposition: string;
        };
        ideate: {
            warmUpIdeas: string[];
            groupedIdeas: { id: string; groupName: string; color?: string; ideas: string[] }[];
            selectedIdeas: {
                id: string;
                idea: string;
                impact: "low" | "medium" | "high";
                effort: "low" | "medium" | "high";
                quadrant: string;
            }[];
            structuralBoard: {
                id: string;
                screen: string;
                components: string;
                function: string;
            }[];
            notes: Note[]; // For Post-it dynamic
            crazy8s: string[]; // Image URLs or text descriptions
        };
        prototype: {
            userJourneyMap: string;
            flowMap: { id: string; label: string; next: string[] }[]; // Simple node link
            lowFiPrototype: { id: string; url: string; feedback: string }[];
            highFiPrototype: string[];
            wireframes: string[]; // URLs
        };
        test: {
            feedback: { user: string; comment: string; rating: number }[];
        };
    };
}

interface ProjectsContextType {
    projects: ProjectData[];
    addProject: (project: Omit<ProjectData, "id" | "stages">) => void;
    updateProject: (id: string, data: Partial<ProjectData>) => void;
    deleteProject: (id: string) => void;
    getProject: (id: string) => ProjectData | undefined;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

const INITIAL_PROJECTS: ProjectData[] = [
    {
        id: "1",
        name: "Redesign E-commerce",
        description: "Modernização do fluxo de checkout",
        client: "Loja Exemplo",
        startDate: "2024-01-01",
        status: "active",
        stages: {
            empathize: {
                personas: [
                    {
                        id: "p1",
                        name: "Maria",
                        age: "28",
                        sex: "female",
                        occupation: "Analista de Marketing",
                        description: "Compradora frequente, usa mobile.",
                        goals: ["Compra rápida", "Segurança"],
                        frustrations: ["Muitos passos no checkout", "Frete caro"],
                        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
                        coverImage: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80"
                    }
                ],
                asIsJourney: [
                    {
                        id: "j1",
                        step: "Acesso",
                        action: "Usuário entra no site",
                        emotion: "neutral",
                        pains: "",
                        opportunities: "Melhorar carregamento"
                    },
                    {
                        id: "j2",
                        step: "Busca",
                        action: "Procura produto",
                        emotion: "positive",
                        pains: "",
                        opportunities: "Filtros avançados"
                    },
                    {
                        id: "j3",
                        step: "Checkout",
                        action: "Tenta pagar",
                        emotion: "negative",
                        pains: "Muitos campos",
                        opportunities: "One-page checkout"
                    }
                ],
                csdMatrix: {
                    certainties: ["Usuários mobile são maioria"],
                    assumptions: ["Checkout de uma página aumenta conversão"],
                    doubts: ["Qual a forma de pagamento preferida?"]
                },
                researchNotes: "Usuários reclamam de muitos passos no checkout."
            },
            define: {
                findings: [
                    { id: "f1", content: "Login obrigatório antes de ver frete", type: "barrier", color: "#ef5350", x: 50, y: 50 }
                ],
                hmw: [
                    { id: "h1", insightId: "f1", question: "Como podemos agilizar o login?" },
                    { id: "h2", insightId: "f1", question: "Como podemos mostrar o frete antes?" }
                ],
                successCriteria: [
                    { id: "s1", problemId: "f1", solution: "Checkout express", impact: "High conversion" },
                    { id: "s2", problemId: "f1", solution: "Guest checkout", impact: "Cleaner UX" }
                ],
                competitors: [],
                impactEffortMatrix: [],
                problemStatement: "O checkout atual tem 5 passos, causando 40% de desistência.",
                valueProposition: "Checkout em uma página (One-page checkout)."
            },
            ideate: {
                warmUpIdeas: [],
                groupedIdeas: [],
                selectedIdeas: [],
                structuralBoard: [],
                notes: [
                    { id: "n1", content: "Botão flutuante de compra", x: 100, y: 100, color: "#ffeb3b" },
                    { id: "n2", content: "Login social", x: 300, y: 100, color: "#a7ffeb" }
                ],
                crazy8s: []
            },
            prototype: {
                userJourneyMap: "",
                flowMap: [
                    { id: "1", label: "Carrinho", next: ["2"] },
                    { id: "2", label: "Checkout", next: ["3"] },
                    { id: "3", label: "Sucesso", next: [] }
                ],
                lowFiPrototype: [],
                highFiPrototype: [],
                wireframes: []
            },
            test: {
                feedback: []
            }
        }
    }
];

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
    const [projects, setProjects] = useState<ProjectData[]>([]);

    useEffect(() => {
        // Load from local storage or use initial
        const saved = localStorage.getItem("projects");
        if (saved) {
            setProjects(JSON.parse(saved));
        } else {
            setProjects(INITIAL_PROJECTS);
        }
    }, []);

    useEffect(() => {
        if (projects.length > 0) {
            localStorage.setItem("projects", JSON.stringify(projects));
        }
    }, [projects]);

    const addProject = (data: Omit<ProjectData, "id" | "stages">) => {
        const newProject: ProjectData = {
            ...data,
            id: crypto.randomUUID(),
            stages: {
                empathize: {
                    personas: [],
                    asIsJourney: [],
                    csdMatrix: { certainties: [], assumptions: [], doubts: [] },
                    researchNotes: ""
                },
                define: {
                    findings: [],
                    hmw: [],
                    successCriteria: [],
                    competitors: [],
                    impactEffortMatrix: [],
                    problemStatement: "",
                    valueProposition: ""
                },
                ideate: {
                    warmUpIdeas: [],
                    groupedIdeas: [],
                    selectedIdeas: [],
                    structuralBoard: [],
                    notes: [],
                    crazy8s: []
                },
                prototype: {
                    userJourneyMap: "",
                    flowMap: [],
                    lowFiPrototype: [],
                    highFiPrototype: [],
                    wireframes: []
                },
                test: { feedback: [] }
            }
        };
        setProjects((prev) => [...prev, newProject]);
    };

    const updateProject = (id: string, data: Partial<ProjectData>) => {
        setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, ...data } : p))
        );
    };

    const deleteProject = (id: string) => {
        setProjects((prev) => prev.filter((p) => p.id !== id));
    };

    const getProject = (id: string) => projects.find((p) => p.id === id);

    return (
        <ProjectsContext.Provider value={{ projects, addProject, updateProject, deleteProject, getProject }}>
            {children}
        </ProjectsContext.Provider>
    );
}

export function useProjects() {
    const context = useContext(ProjectsContext);
    if (context === undefined) {
        throw new Error("useProjects must be used within a ProjectsProvider");
    }
    return context;
}
