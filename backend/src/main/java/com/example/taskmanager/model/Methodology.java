package com.example.taskmanager.model;

public enum Methodology {
    KANBAN("Kanban", "Flujo continuo de trabajo con columnas To Do, In Progress, Done"),
    SCRUM("Scrum", "Sprints con columnas Backlog, Sprint Backlog, In Progress, Testing, Done"),
    XP("Extreme Programming", "Desarrollo iterativo con columnas Stories, Development, Testing, Integration, Done"),
    AGILE("Agile Generic", "Metodología ágil genérica con columnas flexibles");

    private final String displayName;
    private final String description;

    Methodology(String displayName, String description) {
        this.displayName = displayName;
        this.description = description;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getDescription() {
        return description;
    }
}
