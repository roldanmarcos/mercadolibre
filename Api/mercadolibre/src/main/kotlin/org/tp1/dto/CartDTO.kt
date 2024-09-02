package org.tp1.dto

import model.Cart

class CartDTO (private val cart: Cart) {
    val user = cart.user
    val items = cart.items.map { ItemDTO(it) }
}
