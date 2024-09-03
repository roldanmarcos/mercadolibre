package org.tp1.controller

import io.javalin.http.Context
import io.javalin.http.NotFoundResponse
import model.DraftProduct
import model.UserException
import org.tp1.dto.PageDTO
import org.tp1.dto.ProductDTO
import org.tp1.dto.SimpleProductDTO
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
            throw NotFoundResponse("User not found")
        }
    }
    fun getAllProducts(ctx: Context) {
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        ctx.json(PageDTO(mercadoLibre.getAllProducts(page)))
    }

    fun addProduct(ctx: Context) {
        //val productBody = ctx.bodyVa()

    }

    fun getProductByID(ctx: Context) {

    }

    fun updateProduct(ctx: Context) {
        val product       = ctx.pathParam("id")
        val updatedProductData = ctx.bodyAsClass<DraftProduct>()
        
    }

    fun getRelatedProducts(ctx: Context) {

    }

    fun likeProduct(ctx: Context) {

    }

    fun addProductQuestion(ctx: Context) {

    }
    fun addAnswerOfQuestion(ctx: Context) {

    }

    fun searchProducts(ctx: Context) {

    }
}