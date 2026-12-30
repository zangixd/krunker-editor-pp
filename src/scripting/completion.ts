export function getName(signature: string): string {

    let out = signature.split("(")[0].trim();
    out = out.split(":")[0].trim();

    return out;
}

export function getParam(signature: string): string[] {

    let block = signature.split("(")[1]?.split(")")[0] ?? "";
    let params = block.split(",").map((param) => param.split(":")[0].trim().replace("?", "").replace("...", "")).filter((param) => param !== "");

    return params;
}

export function getInsert(signature: string): string {
    if (signature.includes("(")) {
        const params = getParam(signature);
        const name = getName(signature);

        let block = params.map((param, i) => `\${${i + 1}:${param}}`);
        return `${name}(${block.join(", ")})`;
    }

    return getName(signature);
}

export function getParent(signature: string): string {

    return signature.match(/([\w.]+)\.\w*$/)?.[1] ?? "";
}
