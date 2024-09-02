package org.tp1.dto

import model.Product
import net.bytebuddy.description.modifier.Ownership

class ProductDTO ()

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