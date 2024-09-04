package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import io.javalin.plugin.bundled.RouteOverviewUtil.metaInfo
import model.Product
import model.User
import model.UserException
import org.tp1.dto.CartBodyDTO
import org.tp1.dto.LoginBodyDTO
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
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("Unauthorized")
        val cartBody = ctx.bodyAsClass(CartBodyDTO::class.java)
        try {
            val cart = mercadoLibreService.updateItemCart(user.id, cartBody.productId, cartBody.amount)
            ctx.json(getCart(ctx))
        }
        catch (ex: UserException) {
            throw BadRequestResponse("Invalid product data or insufficient stock")
        }
    }

    fun removeProductFromCart(ctx: Context) {
        val userId = ctx.pathParam("id")
        val productId = ctx.pathParam("productId")

        mercadoLibreService.deleteItemFromCart(userId, productId)
    }

    fun purchaseCart(ctx: Context) {

    }
}