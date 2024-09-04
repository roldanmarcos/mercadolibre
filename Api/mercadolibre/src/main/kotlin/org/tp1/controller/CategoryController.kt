package org.tp1.controller

import io.javalin.http.Context
import model.CategoryException
import org.tp1.dto.ErrorDTO
import service.MercadoLibreService

class CategoryController(private val mercadoLibreService: MercadoLibreService) {

    fun getCategories(ctx: Context) {
        val categories = mercadoLibreService.getAllCategories()
        ctx.status(200).json(categories)
    }

    fun getCategoryByID(ctx: Context) {
        val id = ctx.pathParam("id")
        try {
            val category = mercadoLibreService.getCategory(id)
            ctx.status(200).json(category)
        } catch (ex: CategoryException) {
            ctx.status(404).json(ErrorDTO("Category not found"))
        }
    }
}