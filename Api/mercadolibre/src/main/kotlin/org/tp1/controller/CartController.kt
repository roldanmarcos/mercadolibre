package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import model.Product
import model.ProductException
import model.User
import model.UserException
import org.tp1.dto.*
import service.MercadoLibreService

class CartController(
    private val mercadoLibreService: MercadoLibreService,
    private val tokenController: TokenController
) {

    fun getCart(ctx: Context) {

        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        try {
            val cart = mercadoLibreService.getCart(user.id)
            ctx.json(CartDTO(cart))
        }
        catch (ex: UserException) {
            throw UnauthorizedResponse("Unauthorized User")
        }
    }

    fun addProductToCart(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("Unauthorized")
        val cartBody = ctx.bodyAsClass(CartBodyDTO::class.java)
        try {
            val cart = mercadoLibreService.updateItemCart(user.id, cartBody.productId, cartBody.amount)
            ctx.json(CartDTO(cart))
        }
        catch (ex: ProductException) {
            throw BadRequestResponse("Invalid product data or insufficient stock")
        }
    }

    fun removeProductFromCart(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productId = ctx.pathParam("id")

        try {
            val newCart = mercadoLibreService.deleteItemFromCart(user.id, productId)
            ctx.json(CartDTO(newCart))
        } catch (ex: Exception) {
            ctx.status(401).json(ErrorDTO("Unauthorized"))
        }
    }

    fun purchaseCart(ctx: Context) {
        val userId = ctx.pathParam("id")
        val paymentToken = ctx.pathParam("paymentToken")
       // mercadoLibreService.purchase(userId, )
    }
}