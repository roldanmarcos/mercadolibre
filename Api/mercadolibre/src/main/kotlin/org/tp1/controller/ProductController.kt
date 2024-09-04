package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.NotFoundResponse
import io.javalin.http.UnauthorizedResponse
import model.*
import org.tp1.dto.*
import service.MercadoLibreService

class ProductController(private val mercadoLibreService : MercadoLibreService) {

    fun getUserProducts(ctx: Context) {
        val id = ctx.pathParam("id")
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        try {
            val user = mercadoLibreService.getUser(id)
            val products = PageDTO(mercadoLibreService.getProductsByUser(id,page))
            ctx.json(products)
        }
        catch (ex: UserException) {
            throw NotFoundResponse("User not found")
        }
    }
    fun getAllProducts(ctx: Context) {
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        ctx.json(PageDTO(mercadoLibreService.getAllProducts(page)))
    }

    fun createProduct(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productBodyDTO = ctx.bodyValidator(ProductBodyDTO::class.java)
            .check({it.price > 0}, "")
            .check({ it.shipping.price > 0}, "")
            .check({ it.description.isNotBlank()}, "")
            .check({it.stock > 0}, "")
            .getOrThrow { throw BadRequestResponse("..") }
        val draftProduct = DraftProduct(
            productBodyDTO.title,
            productBodyDTO.description,
            productBodyDTO.price,
            productBodyDTO.images,
            productBodyDTO.stock,
            productBodyDTO.shipping,
            productBodyDTO.characteristics,
            productBodyDTO.category
        )
        val product =  mercadoLibreService.addProduct(user.id, draftProduct)
        ctx.json(ProductDTO(product))
    }

    fun getProductByID(ctx: Context) {
            val id = ctx.pathParam("id")
            try {
                val product = mercadoLibreService.getProduct(id)
                ctx.json(ProductDTO(product))
            } catch (ex: ProductException) {
                throw NotFoundResponse("Product not found")
            }
    }

    fun updateProduct(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("Unauthorized")
        val productDTO = ctx.bodyAsClass(ProductDTO::class.java)
        val productId = ctx.pathParam("id")
        val draftProduct = DraftProduct(
            productDTO.title,
            productDTO.description,
            productDTO.price,
            productDTO.images,
            productDTO.stock,
            productDTO.shipping,
            productDTO.characteristics,
            productDTO.category
        )
        try {
            val product = mercadoLibreService.editProduct(user.id, productId, draftProduct)
            ctx.json(ProductDTO(product))
        }
        catch (ex: UserException) {
            throw BadRequestResponse("Invalid product data")
        }
    }

    fun getRelatedProducts(ctx: Context) {
        val id = ctx.pathParam("id")
        try {
            val products = mercadoLibreService.getRelatedProducts(id)
            ctx.json(products.map { ProductDTO(it) })
        } catch (ex: ProductException) {
            throw NotFoundResponse("Product not found")
        }
    }

    fun likeProduct(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productId = ctx.pathParam("id")
        try {
            val updateUserWithLikedProducts = mercadoLibreService.toggleLike(user.id, productId)
            ctx.json(UserDTO(updateUserWithLikedProducts))
        } catch (ex: UserException) {
            throw NotFoundResponse("Product not found")
        }
    }

    fun addProductQuestion(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productId = ctx.pathParam("id")
        val product = mercadoLibreService.getProduct(productId)
        val questionBody = ctx.bodyAsClass(QuestionBodyDTO::class.java)

        try {
           val productWithQuestion = mercadoLibreService.addQuestion(user.id, productId, questionBody.text)
            ctx.json(ProductDTO(productWithQuestion))
        } catch (ex: ProductException) {
            throw BadRequestResponse("Product not found")
        }

       }
    fun addAnswerOfQuestion(ctx: Context) {

            val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
            val productId = ctx.pathParam("id")
            val questionId = ctx.pathParam("questionId")
            val answerBody = ctx.bodyAsClass(QuestionBodyDTO::class.java)
            try {
                val productWithAnswer = mercadoLibreService.addAnswer(user.id, productId, questionId, answerBody.text)
                ctx.json(ProductDTO(productWithAnswer))
            } catch (ex: ProductException) {
                throw BadRequestResponse("Product not found")
            }
        }


    fun searchProducts(ctx: Context) {
        val text = ctx.pathParam("text")
        val page = ctx.pathParam("page")?:toIntOrNull() ?: 1
        try {
            val newPage = mercadoLibreService.searchProducts(text, page)
            ctx.json(newPage)
        } catch (ex: Exception) {
            ctx.status(400).json(ErrorDTO("Missing query parameter or invalid page number"))
        }
    }
}