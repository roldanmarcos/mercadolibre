package org.tp1.dto

class UserDTO (val id: String, val name: String, val email: String, val image: String,
               val purchaseHistory: PurchaseHistoryDTO, val products: MutableList<SimpleProductDTO>,
               val likedProducts: MutableList<SimpleProductDTO>, val salesHistory: SaleHistoryDTO)