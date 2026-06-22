import * as vscode from "vscode";
import { Hint, make_key, hints } from "./hint";

export function registerHints(ctx:vscode.ExtensionContext) {

    ctx.subscriptions.push(
        vscode.languages.registerInlayHintsProvider(
            {language:"racket"},
            {
                provideInlayHints(document){
                    const inlayhints: vscode.InlayHint[] = [];
                    const rgx = /\(define + \((w+) + (.*?)\)/g;

                    for(let lineno=0; lineno<document.lineCount;lineno++) {
                        const text = document.lineAt(lineno).text;
                        const m = text.match(rgx)
                        if(!m) continue;

                        const params = m[2].split('\s+').filter(Boolean);

                        for(const p of params) {
                            const hint = hints.get(
                                make_key(document.fileName, lineno,  p));
                            if(!hint) continue;
                            const pos = new vscode.Position(lineno, text.length);

                            inlayhints.push(new vscode.InlayHint(pos, '${p}: ${hint.type}'));
                        }
                    }
                    
                    return inlayhints;
                }
            }
        )
    );

}