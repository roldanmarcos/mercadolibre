package org.example

import io.javalin.Javalin

fun main(args: Array<String>) {
    val app = Javalin.create().start("Hello, Javalin7000)
    app.get("/") { ctx -> ctx.result(!") }
}

