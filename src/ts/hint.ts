export interface Hint {
    file: string;
    line: number;
    varname: string;
    type: string;
}

export var hints = new Map<string, Hint>();
export function make_key(file:string,line:number,varname:string):string {
    return "${file}:${line}:${varname}:";
}