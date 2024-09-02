package org.tp1.controller

import io.javalin.http.Context
import org.tp1.dto.PageDTO
import service.MercadoLibreService

class ProductController(val mercadoLibre : MercadoLibreService) {

    fun getUserProducts(ctx: Context) {

    }
    fun getAllProducts(ctx: Context) {
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        ctx.json(PageDTO(mercadoLibre.getAllProducts(page)))
    }

    fun addProduct(ctx: Context) {

    }

    fun getProductByID(ctx: Context) {

    }

    fun updateProduct(ctx: Context) {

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