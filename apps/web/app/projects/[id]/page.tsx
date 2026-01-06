"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useProjects, ProjectData, StageType } from "../../../lib/projects-store";
import { ArrowLeft, Users, Target, Lightbulb, PenTool, MessageSquare, FileText } from "lucide-react";
import Link from "next/link";
import styles from "./workspace.module.css";
import { StageEmpathize } from "./components/stage-empathize";
import { StageDefine } from "./components/stage-define";
import { StageIdeate } from "./components/stage-ideate";
import { StagePrototype } from "./components/stage-prototype";
import { StageTest } from "./components/stage-test";
import { ProjectDocumentation } from "./components/project-documentation";

export default function ProjectWorkspace({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { getProject, updateProject } = useProjects();
    const [project, setProject] = useState<ProjectData | undefined>(undefined);
    const [activeStage, setActiveStage] = useState<StageType | "docs">("empathize");

    useEffect(() => {
        const p = getProject(id);
        setProject(p);
    }, [id, getProject]);

    if (!project) {
        return <div className={styles.loading}>Carregando projeto...</div>;
    }

    const handleUpdateStage = (stage: StageType, data: any) => {
        if (!project) return;
        const newStages = { ...project.stages, [stage]: data };
        updateProject(project.id, { stages: newStages });
        // Local update to reflect changes immediately
        setProject({ ...project, stages: newStages });
    };

    const renderStage = () => {
        switch (activeStage) {
            case "empathize":
                return <StageEmpathize data={project.stages.empathize} onUpdate={(data) => handleUpdateStage("empathize", data)} />;
            case "define":
                return <StageDefine data={project.stages.define} onUpdate={(data) => handleUpdateStage("define", data)} />;
            case "ideate":
                return <StageIdeate data={project.stages.ideate} onUpdate={(data) => handleUpdateStage("ideate", data)} />;
            case "prototype":
                return <StagePrototype data={project.stages.prototype} onUpdate={(data) => handleUpdateStage("prototype", data)} />;
            case "test":
                return <StageTest data={project.stages.test} onUpdate={(data) => handleUpdateStage("test", data)} />;
            case "docs":
                return <ProjectDocumentation project={project} />;
            default:
                return null;
        }
    };

    const STEPS = [
        { id: "empathize", label: "Empatia", icon: Users },
        { id: "define", label: "Definição", icon: Target },
        { id: "ideate", label: "Ideação", icon: Lightbulb },
        { id: "prototype", label: "Prototipação", icon: PenTool },
        { id: "test", label: "Testes", icon: MessageSquare },
    ] as const;

    const isStepCompleted = (stepId: string) => {
        // Simple logic: if we are past this step, it's completed.
        // In a real app, we might check if data exists.
        const index = STEPS.findIndex(s => s.id === stepId);
        const activeIndex = STEPS.findIndex(s => s.id === activeStage);
        return index < activeIndex;
    };

    return (
        <div className={styles.container}>
            <div className={styles.stepperContainer}>
                {STEPS.map((step, index) => {
                    const isActive = activeStage === step.id;
                    const isCompleted = isStepCompleted(step.id);
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.id}
                            className={`${styles.stepItem} ${isActive ? styles.active : ""} ${isCompleted ? styles.completed : ""}`}
                            onClick={() => setActiveStage(step.id)}
                        >
                            <div className={styles.stepCircle}>
                                {isCompleted ? (
                                    <span>✓</span>
                                ) : (
                                    <span>{index + 1}</span>
                                )}
                            </div>
                            <span className={styles.stepLabel}>{step.label}</span>
                        </div>
                    );
                })}
            </div>

            <div className={styles.content}>
                {renderStage()}
            </div>
        </div>
    );
}
