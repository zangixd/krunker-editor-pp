
export function setupScriptButton(button: HTMLButtonElement, scriptWindow: Window | null): void {
    button.addEventListener('click', () => {

        if (!scriptWindow || scriptWindow.closed) {
            scriptWindow = window.open("/script-tab.html", "script-tab");
        } else {
            scriptWindow.focus();
        }

    });
}