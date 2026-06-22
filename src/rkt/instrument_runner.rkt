#lang racket/base

(require "instrument.rkt")

(provide make-ast make-instrumented-ast pretty-print-ast)

(define (make-ast filename)
    ;(call-with-input-file filename (lambda (in) (read-syntax filename in)))) ; read-syntax
    filename)

(define (make-instrumented-ast ast)
    (instrument-ast ast))

(define (pretty-print-ast ast) 
    ;(syntax->datum ast))
    (eprintf ast))
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;

(pretty-print-ast 
    (make-instrumented-ast
     (make-ast 
      (vector-ref
       (current-command-line-arguments)
       0))))