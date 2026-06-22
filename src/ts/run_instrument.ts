import * as vscode from "vscode";
import { spawn } from "child_process";
import {hints, make_key} from "./hint";

export async function runFile(filename: string) {
    //const terminal = vscode.window.createTerminal("Type Collection Instrumented Racket");

    //terminal.show();
    var instrumenter = __dirname.substring(0, __dirname.length-2) + "rkt\\instrument_runner.rkt";

    //terminal.sendText("racket " + instrumenter + " " + filename);
    const writeEmitter = new vscode.EventEmitter<string>();
    const pty: vscode.Pseudoterminal = {
        onDidWrite: writeEmitter.event,
        open: () => {
            const proc = spawn("racket " + instrumenter + " " + filename, [],  {shell:true})
            proc.stdout.on("data", d => {
                const dstr = d.toString();
                writeEmitter.fire("[OUT]"+dstr);
                if(dstr.endsWith("\n") || dstr.endsWith("\r")) writeEmitter.fire("\n"); 
                console.log("stdout: "  + dstr); 
            });
            proc.stderr.on("data", d => {
                const dstr = d.toString();
                writeEmitter.fire("[ERR]"+dstr);  
                if(dstr.endsWith("\n") || dstr.endsWith("\r")) writeEmitter.fire("\n"); 
                console.log("stderr: "  + dstr); 
            });
            /*pty.handleInput = (data: string) => {
                proc.stdin.write(data);
                if(data.charAt(0) === '\n' || data.charAt(0) == '\r'){ 
                    console.log(data.endsWith("\n"))
                    console.log(data.endsWith("\r"))
                    writeEmitter.fire("\n"); 
                } else {
                    writeEmitter.fire(data);
                }
                console.log("stdin: "  + data);  
            }*/
        },
        /*handleInput: (data: string) => {
            writeEmitter.fire(data);
            if(data.charAt(0) === '\n' || data.charAt(0) == '\r') writeEmitter.fire("\n");
            console.log(data);
            proc.stdin.write(data);
        },*/
        close: () => {}
    };
    
    vscode.window.createTerminal({name:'PTY Terminal', pty}).show();
    /*const proc = spawn("racket", [instrumenter, filename]);

    proc.stdout.on("data", (data) => {
        proc.stdout.pipe(process.stdout);
        console.log("fglfdkjgnfkg");
        console.log(data.toString())
        //terminal.sendText(data.toString(), false); // wrong
    })

    proc.stderr.on("data", (data) => {
        const text = data.toString();
        console.log(data.toString())
        for(const textline of text.split("\n")) {
            if(!textline.startsWith("racket-vscode-hint")) {
                proc.stderr.pipe(process.stderr);
                continue;
            }
            const [
                _,
                file,
                line, 
                varname,
                type] = textline.split("|");
            hints.set(make_key(file, line, varname),
                {file, line, varname, type}
            );
        }
    })*/


    //terminal.sendText(
    //    `racket ${instrumenter} ${filename}`
    //);

}

    /*const arg = "../rkt/instrumenter.rkt " + filename;
    const proc = spawn("racket", arg);
    proc.stderr.on("data", (buf)=>{
        const text = buf.toString();

        for(const textline of text.split("\n")) {
            if(!textline.startsWith("racket-vscode-hint")) continue;
            const [
                _,
                file,
                line, 
                varname,
                type] = textline.split("|");
            hints.set(make_key(file, line, varname),
                {file, line, varname, type}
            );
        }
        vscode.languages.onDidChangeDiagnostics(()=>{});
    });*/