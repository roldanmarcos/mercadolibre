package org.tp1.controller

import io.javalin.http.*
import model.*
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
            throw NotFoundResponse("User not found")
        }
    }
    fun getAllProducts(ctx: Context) {
        val page = ctx.queryParam("page")?.toIntOrNull() ?: 1
        ctx.json(PageDTO(mercadoLibre.getAllProducts(page)))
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
        val product =  mercadoLibre.addProduct(user.id, draftProduct)
        ctx.json(ProductDTO(product))
    }

    fun getProductByID(ctx: Context) {
            val id = ctx.pathParam("id")
            try {
                val product = mercadoLibre.getProduct(id)
                ctx.json(ProductDTO(product))
            } catch (ex: ProductException) {
                throw NotFoundResponse("Product not found")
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
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productId = ctx.pathParam("id")
        try {
            val updateUserWithLikedProducts = mercadoLibre.toggleLike(user.id, productId)
            ctx.json(UserDTO(updateUserWithLikedProducts))
        } catch (ex: UserException) {
            throw NotFoundResponse("Product not found")
        }
    }

    fun addProductQuestion(ctx: Context) {
        val user = ctx.attribute<User>("user") ?: throw UnauthorizedResponse("User not authenticated")
        val productId = ctx.pathParam("id")
        val product = mercadoLibre.getProduct(productId)
        val questionBody = ctx.bodyAsClass(QuestionBodyDTO::class.java)

        try {
          val productWithQuestion = mercadoLibre.addQuestion(user.id, productId, questionBody.text)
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
            val productWithAnswer = mercadoLibre.addAnswer(user.id, productId, questionId, answerBody.text)
            ctx.json(ProductDTO(productWithAnswer))
        } catch (ex: ProductException) {
            throw BadRequestResponse("Product not found")
        }
        }
    }

    fun searchProducts(ctx: Context) {

    }
}