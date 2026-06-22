import * as vscode from "vscode";
import { runFile } from "./src/ts/run_instrument";
import {registerHints} from "./src/ts/inlayhint";

export function activate(ctx:vscode.ExtensionContext) {

    ctx.subscriptions.push(
        vscode.commands.registerCommand(
            "runtimeHints.run",
            () => {
                vscode.window.showInformationMessage("Quack")
                const editor = vscode.window.activeTextEditor;
                if(!editor) return;
                runFile(editor.document.fileName);
                registerHints(ctx);
            }
        )
    )
}