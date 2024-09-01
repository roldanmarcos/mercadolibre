package org.tp1.controller

import io.javalin.http.Context
import org.eclipse.jetty.server.handler.ContextHandler
import org.tp1.dto.LoginBodyDTO
import org.tp1.dto.UserDTO
import service.MercadoLibreService

class UserController {

    private val mercadoLibreService = MercadoLibreService()

    fun login(ctx: Context) {
        // Extraemos los datos del cuerpo de la petición en un DTO
        val loginBody = ctx.body<LoginBodyDTO>()

        try {
            // Intentamos obtener el usuario con las credenciales proporcionadas
            val user = mercadoLibreService.getUser(loginBody.email, loginBody.password)

            // Aca definimos lo que quieremos devolver, por ejemplo, una respuesta con un token de sesión
            ctx.status(200).json(mapOf("message" to "Login successful", "user" to user))
        } catch (ex: UserException) {
            // Manejamos el caso en que el usuario no se encuentre o las credenciales sean incorrectas
            ctx.status(401).json(mapOf("message" to "Invalid email or password"))
        }
    }

    fun register(ctx: Context) {
        // Extraer los datos del cuerpo de la petición en un DTO
        val registerBody = ctx.body<RegisterBodyDTO>()

        try {
            // Crear un DraftNewUser con los datos del DTO
            val draftNewUser = DraftNewUser(
                name = registerBody.name,
                email = registerBody.email,
                password = registerBody.password,
                image = registerBody.image
            )

            // Registrar al nuevo usuario utilizando el servicio
            val newUser = mercadoLibreService.registerNewUser(draftNewUser)

            // Devolver una respuesta exitosa con los datos del nuevo usuario
            ctx.status(201).json(mapOf("message" to "User registered successfully", "user" to newUser))

        } catch (ex: UserException) {
            // Manejar el caso en que el registro falle, por ejemplo, si el email ya está registrado
            ctx.status(400).json(mapOf("message" to ex.message))
        }
    }

    fun getUser(ctx: Context) {
        try {
            // Extraer el id del usuario desde los parámetros de la ruta
            val userId = ctx.pathParam("id")

            // Obtener el usuario utilizando el servicio
            val user = mercadoLibreService.getUser(userId)

            // Devolver el usuario encontrado en formato JSON
            ctx.json(user)
        } catch (ex: UserException) {
            // Manejar el caso en que el usuario no sea encontrado
            ctx.status(404).json(mapOf("message" to ex.message))
        }
    }

    fun getUserByID(ctx: Context) {
        try {
            // Extraer el ID del usuario desde los parámetros de la ruta
            val userId = ctx.pathParam("id")

            // Obtener el usuario utilizando el servicio
            val user = mercadoLibreService.getUser(userId)

            // Devolver el usuario encontrado en formato JSON
            ctx.json(user)
        } catch (ex: UserException) {
            // Manejar el caso en que el usuario no sea encontrado
            ctx.status(404).json(mapOf("message" to ex.message))
        }
    }
}