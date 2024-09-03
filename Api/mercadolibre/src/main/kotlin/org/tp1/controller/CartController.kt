package org.tp1.controller

import io.javalin.http.Context
import org.tp1.dto.LoginBodyDTO
import org.tp1.dto.UserDTO
import service.MercadoLibreService

class CartController(private val mercadoLibreService: MercadoLibreService) {

    fun getCart(ctx: Context) {
//        val header = "Authorization"

//        val loginBody = ctx.bodyAsClass(LoginBodyDTO::class.java)
//        val user = mercadoLibreService.getUser(loginBody.email, loginBody.password)
//        val cart = mercadoLibreService.getCart(user.id)
        val cart = mercadoLibreService.getCart(ctx.pathParam("id"))
        ctx.status(200).json(cart)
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