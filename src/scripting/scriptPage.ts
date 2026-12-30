import { ScriptStore } from './scriptStore.ts';
import * as monaco from "monaco-editor";
import EditorWorker from "monaco-editor/editor/editor.worker?worker";
import "./data/krunkscript.ts";
import "./completion.ts";

self.MonacoEnvironment = { getWorker: () => new EditorWorker() };

const scriptStore = new ScriptStore();
const scriptFiles = ["client", "server", "shared"];
const models = new Map<string, monaco.editor.ITextModel>();

// load any saved script files into the script store,
// if none exist create new ones

for (const script of scriptFiles) {
    const savedScript = await scriptStore.load(script);
    const text = savedScript ?? `# ${script} script`;

    scriptStore.put(script, text);
    models.set(script, monaco.editor.createModel(text, "krunkscript"));
}

// create monaco editor

const scriptArea = document.getElementById("script-area");
if (!scriptArea) {
    throw new Error("Script area does not exist");
}
const editor = monaco.editor.create(scriptArea, {
    wordBasedSuggestions: "off",
    theme: "krunk-dark",
    automaticLayout: true,
});

//validate - not currently implemented
//switch between files, save edits

//TODO
function validate(){
    const scriptContent = scriptStore.check(openFile);
    if (scriptContent === undefined) {
        console.warn(`${openFile} script is missing`);
    }

    console.log(`${openFile} script content:`, scriptContent);
}

const showFile = (name: string): void => {
    openFile = name;
    editor.setModel(models.get(name) ?? null);
};

let openFile = "client";
showFile(openFile);

// save edits
editor.onDidChangeModelContent(() => {
    scriptStore.put(openFile, editor.getValue());
});

//handle events
for (const name of scriptFiles) {
    const button = document.getElementById(name);
    if (!button) throw new Error(`Button ${name} does not exist`);

    button.addEventListener("click", () => showFile(name));
}

document.getElementById("validate")?.addEventListener("click", () => {
    validate();
});

window.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "s") {
        event.preventDefault();
        validate();
    }
});