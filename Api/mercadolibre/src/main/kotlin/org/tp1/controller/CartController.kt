package org.tp1.controller

import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import model.User
import model.UserException
import service.MercadoLibreService

class CartController(
    private val mercadoLibreService: MercadoLibreService,
    private val tokenController: TokenController
) {

    fun getCart(ctx: Context) {

        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        try {
            val cart = mercadoLibreService.getCart(user.id)
            ctx.json(cart)
        }
        catch (ex: UserException) {
            throw UnauthorizedResponse("Unauthorized User")
        }
    }

    fun addProductToCart(ctx: Context) {

    }

    fun removeProductFromCart(ctx: Context) {
        val userId = ctx.pathParam("id")
        val productId = ctx.pathParam("productId")

        mercadoLibreService.deleteItemFromCart(userId, productId)
    }

    fun purchaseCart(ctx: Context) {

    }
}