package org.tp1.dto

import model.Category

class CategoryDTO (private val category: Category) {

    val id = category.id
    val name = category.name
}
