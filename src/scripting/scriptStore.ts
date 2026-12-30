export class ScriptStore {
	readonly #scripts = new Map<string, string>();

	usingExternal = false;
    folder: FileSystemDirectoryHandle | null = null;
	mapName = "New_Map";

	check(name: string): string | undefined {
		return this.#scripts.get(name);
	}

	//wrappers for loading/saving
	put(name: string, script: string): void {
		this.#scripts.set(name, script);

		if (this.usingExternal) {
			this.#fileput(name, script);
		} else {
			this.#localput(name, script);
		}
	}

	async load(name: string): Promise<string | null> {
		if (this.usingExternal) {
			return this.#fileload(name);
		}
		return this.#localload(name);
	}

	clear(name: string): void {
		this.#scripts.delete(name);

        if (!this.usingExternal) {
            this.#localclear(name);
        }
	}

	//local
	#localput(name: string, script: string): void {
		localStorage.setItem(this.#prefix(name), script);
	}

	#localload(name: string): string | null {
		return localStorage.getItem(this.#prefix(name));
	}

	#localclear(name: string): void {
		localStorage.removeItem(this.#prefix(name));
	}

	//file
	#fileput(name: string, script: string): void {
        console.warn("Saving to a file is not implemented yet");
		//TODO saving to a file
	}

	async #fileload(name: string): Promise<string | null> {
        console.warn("Loading from a file is not implemented yet");
		//TODO loading from a file
		return null;
	}

	#prefix(name: string): string {
		return `script-editor:${this.mapName}:${name}`;
	}

}