package org.tp1.dto

import model.Cart

class CartDTO (private val cart: Cart) {
    val user = SimpleUserDTO(cart.user)
    val items = cart.items.map { ItemDTO(it) }
}
