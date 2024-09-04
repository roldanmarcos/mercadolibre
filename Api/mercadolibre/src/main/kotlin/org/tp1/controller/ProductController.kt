package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.NotFoundResponse
import io.javalin.http.UnauthorizedResponse
import model.DraftProduct
import model.ProductException
import model.User
import model.UserException
import net.bytebuddy.build.Plugin.Factory.Simple
import org.tp1.dto.*
import service.MercadoLibreService

class ProductController(private val mercadoLibre : MercadoLibreService) {

    fun getUserProducts(ctx: Context) {
        val id = ctx.pathParam("id")
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        try {
            val user = mercadoLibre.getUser(id)
            val products = PageDTO(mercadoLibre.getProductsByUser(id,page))
            ctx.json(products)
        }
        catch (ex: UserException) {
            ctx.status(404).json(ErrorDTO("User not found"))
        }
    }
    fun getAllProducts(ctx: Context) {
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        ctx.json(PageDTO(mercadoLibre.getAllProducts(page)))
    }

    fun createProduct(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val draftProduct = ctx.bodyValidator(DraftProduct::class.java)
            .check({it.price >0}, "")
            .check({ it.shipping.price > 0}, "")
            .check({ it.description.isNotBlank()}, "")
            .check({it.stock >0}, "")
            .getOrThrow { throw BadRequestResponse("..") }
        val product =  mercadoLibre.addProduct(user.id, draftProduct)
        ctx.json(ProductDTO(product))
    }

    fun getProductByID(ctx: Context) {
            val id = ctx.pathParam("id")
            try {
                val product = mercadoLibre.getProduct(id)
                ctx.json(ProductDTO(product))
            } catch (ex: ProductException) {
                ctx.status(404).json(ErrorDTO("Product not found"))
            }
    }

    fun updateProduct(ctx: Context) {

    }

    fun getRelatedProducts(ctx: Context) {
        val id = ctx.pathParam("id")
        try {
            val products = mercadoLibre.getRelatedProducts(id)
            ctx.json(products.map { ProductDTO(it) })
        } catch (ex: ProductException) {
            throw NotFoundResponse("Product not found")
        }
    }

    fun likeProduct(ctx: Context) {

    }

    fun addProductQuestion(ctx: Context) {

    }
    fun addAnswerOfQuestion(ctx: Context) {

    }

    fun searchProducts(ctx: Context) {
        val title = ctx.queryParam("title").toString()
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        try {
            val result = mercadoLibre.searchProducts(title, page)
            val resultAsPageDTO = PageDTO(result)
            ctx.status(200).json(resultAsPageDTO)
        } catch (ex: Exception) {
            ctx.status(400).json(ErrorDTO("Missing query parameter or invalid page number"))
        }
    }
}