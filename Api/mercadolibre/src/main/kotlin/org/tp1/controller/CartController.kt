package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import model.*
import org.tp1.body.CartBody
import org.tp1.body.PaymentBody
import org.tp1.dto.*
import service.MercadoLibreService
import java.time.LocalDate
import java.time.format.DateTimeFormatter

class CartController(private val mercadoLibreService: MercadoLibreService) {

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
        val cartBody = ctx.bodyAsClass(CartBody::class.java)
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
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("Unauthorized")
        val paymentBody = ctx.bodyAsClass(PaymentBody::class.java)

        val localDate = LocalDate.parse(paymentBody.expirationDate + "/01", DateTimeFormatter.ofPattern("yyyy/MM/dd"))
        val expirationDay = localDate.atStartOfDay()
        //val expirationDay = localDateTime.format(DateTimeFormatter.ofPattern("yyyy/MM/dd"))
        val payment = Payment(
            paymentBody.cardNumber,
            expirationDay,
            paymentBody.cvv,
            paymentBody.name)

        try {
            mercadoLibreService.purchase(user.id, payment)
            ctx.status(201).json(UserDTO(user))
        } catch(e: Exception) {
            ctx.status(400).json(ErrorDTO("Invalid payment data or empty cart"))
        }
    }
}