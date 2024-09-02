package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.NotFoundResponse
//import io.javalin.http.bodyValidator
import model.DraftNewUser
import model.UserException
import org.tp1.dto.*
import org.tp1.token.TokenController
import service.MercadoLibreService
import javax.accessibility.AccessibleRole.HEADER

class UserController(
    private val mercadoLibreService: MercadoLibreService,
    private val tokenController: TokenController
) {

    fun login(ctx: Context) {}

    fun register(ctx: Context) {

        // Extraer los datos del cuerpo de la petición en un DTO y hacer las validaciones
        val registerBody = ctx.bodyValidator(RegisterBodyDTO::class.java)
            .check({it.name.isNotBlank()}, "Name cannot be blank")
            .check({ it.email.isNotBlank()}, "Email cannot be blank")
            .check({ it.email.contains("@")}, "Email does not contain the @ symbol")
            .check({ !mercadoLibreService.users.any { user -> user.email == it.email }}, "Email is all ready registered")
            .check({ it.password.isNotBlank()}, "Password cannot be blank")
            .check({ it.image.endsWith(".jpg") ||
                     it.image.endsWith(".png") ||
                     it.image.endsWith(".bmp") }, "Image does not respect a valid format")
            .getOrThrow { throw BadRequestResponse("Invalid registration data") }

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
            val token = tokenController.generateToken(newUser)
            ctx.header("Authorization", token)
            //ctx.header(HEADER, TokenController.generateToken(newUser))

            // Devolver una respuesta exitosa con los datos del nuevo usuario
            ctx.status(200).json(newUser)

        } catch (ex: UserException) {
            // Manejar el caso en que el registro falle, por ejemplo, si el email ya está registrado
            ctx.status(400).json(mapOf("message" to "Invalid registration data or email already in use"))
        }
    }

    fun getUser(ctx: Context) {
        val loginBody = ctx.bodyValidator(LoginBodyDTO::class.java)
            .check({ it.email.isNotBlank() }, "Email cannot be blank")
            .check({ it.email.contains("@") }, "Email does not contain the @ symbol")
            .check({ it.password.isNotBlank() }, "Password cannot be blank")
            .getOrThrow { throw BadRequestResponse("Invalid login data") }
        try {
            val user = mercadoLibreService.getUser(loginBody.email, loginBody.password)
            ctx.status(200).json(UserDTO(user))
        } catch (ex: UserException) {
            ctx.status(404).json(mapOf("message" to "Invalid email or password"))
        }
    }

    fun getUserByID(ctx: Context) {
       val id = ctx.pathParam("id")
       try {
           val user = mercadoLibreService.getUser(id)
           ctx.status(200).json(UserDTO(user))
       }
       catch (ex: UserException) {
           ctx.status(404).json(mapOf("message" to "User not found"))
       }
    }
}























