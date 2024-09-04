package org.tp1.controller

import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import model.User
import model.UserException
import org.tp1.dto.CartDTO
import org.tp1.dto.ErrorDTO
import org.tp1.dto.ProductDTO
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

    }

    fun removeProductFromCart(ctx: Context) {
        val userId = ctx.pathParam("id")
        val productId = ctx.pathParam("productId")

        try {
            val newCart = mercadoLibreService.deleteItemFromCart(userId, productId)
            ctx.json(CartDTO(newCart))
        } catch (ex: Exception) {
            ctx.status(401).json(ErrorDTO("Unauthorized"))
        }
    }

    fun purchaseCart(ctx: Context) {
        val userId = ctx.pathParam("user")
        val paymentToken = ctx.pathParam("paymentToken")
        //mercadoLibreService.purchase()
    }
}