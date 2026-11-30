// Pilot-only block of the post survey: rating of the annotation tool itself.
// Wording comes from the study owner and must not be changed without their
// confirmation. It is included by postSurvey.js via INCLUDE_TOOL_SECTION.

export const TOOL_SECTION = {
  id: "tool",
  perItem: true,
  title: "Qualitätsbewertung des Annotationsprogramms zur Bearbeitung der Annotationsaufgabe (Schulnoten 1–6)",
  items: [
    {"id": "tool.1", "type": "likert", "scale": "grade", "topic": "Anleitung", "text": "Wie bewerten Sie die Anleitung zur Durchführung der Annotationen?"},
    {"id": "tool.2", "type": "likert", "scale": "grade", "topic": "Laden der Bilder", "text": "Wie bewerten Sie den Prozess, um die Bilder in das Programm zu laden?"},
    {"id": "tool.3", "type": "likert", "scale": "grade", "topic": "Annotieren der Strukturen", "text": "Wie bewerten Sie den Ablauf des Annotierens der einzelnen Strukturen in den Bildern?"},
    {"id": "tool.4", "type": "likert", "scale": "grade", "topic": "Speichern und Hochladen", "text": "Wie bewerten Sie den Prozess, um die Annotationen abzuspeichern und hochzuladen?"},
    {"id": "tool.5", "type": "text", "optional": true, "text": "Haben Sie noch weitere Anmerkungen zum generellen Ablauf und Aufbau der Studie?"},
  ],
}
