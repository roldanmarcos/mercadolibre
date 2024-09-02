package org.tp1.dto

import model.Product
import net.bytebuddy.description.modifier.Ownership

class ProductDTO (private val product: Product) {
    val id = product.id
    val owner = SimpleUserDTO(product.owner)
    val title = product.title
    val description = product.description
    val images = product.images
    val stock = product.stock
    val price = product.price
    val shipping = product.shipping
    val characteristics = product.characteristics
    val category = product.category
    val question = QuestionDTO(product.questions)

}

class SimpleProductDTO (private val product: Product) {
    val id = product.id
    val title = product.title
    val description = product.description
    val price = product.price
    val images = product.images
    val category = product.category.name
    val owner = SimpleUserDTO(product.owner)
    val shipping = product.shipping.price
}
