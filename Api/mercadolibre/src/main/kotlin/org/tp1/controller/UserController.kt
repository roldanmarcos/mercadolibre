package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import model.DraftNewUser
import model.Item
import model.Payment
import model.UserException
import org.tp1.dto.*
import service.MercadoLibreService

class UserController {

    private val mercadoLibreService = MercadoLibreService()

    fun login(ctx: Context) {

        // Extraemos los datos del cuerpo de la petición en un DTO
        val loginBody = ctx.bodyAsClass(LoginBodyDTO::class.java)

        try {
            // Intentamos obtener el usuario con las credenciales proporcionadas
            val user = mercadoLibreService.getUser(loginBody.email, loginBody.password)

            // Devolvemos una respuesta con un token de sesión o un mensaje de éxito
            ctx.status(200).json(mapOf("message" to "Login successful", "user" to user))
        } catch (ex: UserException) {
            // Manejamos el caso en que el usuario no se encuentre o las credenciales sean incorrectas
            ctx.status(401).json(mapOf("message" to "Invalid email or password"))
        }
    }

    fun register(ctx: Context) {

        // Extraer los datos del cuerpo de la petición en un DTO
        val registerBody = ctx.bodyAsClass(RegisterBodyDTO::class.java)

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

            val payment = PaymentDTO(newUser.name, newUser.purchaseHistory[0].payment.cardNumber,
                            newUser.purchaseHistory[0].payment.cvv, newUser.purchaseHistory[0].payment.expirationDate)

            val purchaseHistory = newUser.purchaseHistory.map{PurchaseHistoryDTO(itemsToDTO(it.items), it.payment, it.date)}

            val user = UserDTO(newUser.id, newUser.name, newUser.email, newUser.image, purchaseHistory, newUser.products)

            // Devolver una respuesta exitosa con los datos del nuevo usuario
            ctx.status(200).json(simpleUser)

        } catch (ex: UserException) {
            // Manejar el caso en que el registro falle, por ejemplo, si el email ya está registrado
            ctx.status(400).json(mapOf("message" to ex.message))
        }
    }

    private fun itemsToDTO(items: MutableList<Item>): MutableList<ItemDTO> {

        val itemsDTO = items.map{
            val simpleProduct = SimpleProductDTO(it.product.id, it.product.title, it.product.description, it.product.price, it.product.image,
                it.product.owner, it.product.category, it.product.shipping)
            ItemDTO(it.amount)}

    }

    fun getUser(ctx: Context) {
        try {
            // Extraer el email y password de los parámetros de la ruta o del query string
            val email = ctx.queryParam("email") ?: throw BadRequestResponse("Email is required")
            val password = ctx.queryParam("password") ?: throw BadRequestResponse("Password is required")

            // Obtener el usuario utilizando el método getUser que recibe email y password
            val user = mercadoLibreService.getUser(email, password)

            // Devolver el usuario encontrado en formato JSON
            ctx.json(user)
        } catch (ex: UserException) {
            // Manejar el caso en que el usuario no sea encontrado
            ctx.status(404).json(mapOf("message" to ex.message))
        } catch (ex: BadRequestResponse) {
            // Manejar el caso de un parámetro faltante o incorrecto
            ctx.status(400).json(mapOf("message" to ex.message))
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