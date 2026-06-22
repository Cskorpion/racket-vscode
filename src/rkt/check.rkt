#lang racket

(provide check-var)

(define (check-type var) 
    (cond
        [(integer? var) "Integer"]
        [(real? var) "Real"]
        [else "Not implemented"]))

(define (check-var file line name var)
    (eprintf "racket-vscode-hint|~a|~a|~a|~a\n"
        file
        line
        name
        (check-type var)))