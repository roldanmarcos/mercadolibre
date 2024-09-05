package org.tp1.controller

import io.javalin.http.Context
import io.javalin.http.NotFoundResponse
import model.CategoryException
import org.tp1.dto.ErrorDTO
import service.MercadoLibreService

class CategoryController(private val mercadoLibreService: MercadoLibreService) {

    fun getCategories(ctx: Context) {
        val categories = mercadoLibreService.getAllCategories()
        ctx.json(categories)
    }

    fun getCategoryByID(ctx: Context) {
        val id = ctx.pathParam("id")
        try {
            val category = mercadoLibreService.getCategory(id)
            ctx.json(category)
        } catch (ex: CategoryException) {
            throw NotFoundResponse("Category not found")
        }
    }
}