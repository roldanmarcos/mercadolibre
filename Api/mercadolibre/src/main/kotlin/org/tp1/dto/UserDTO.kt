package org.tp1.dto

//import model.User

class UserDTO (val id: String, val name: String, val email: String, val image: String,
               val purchaseHistory: MutableList<PurchaseHistoryDTO>, val products: MutableList<SimpleProductDTO>,
               val likedProducts: MutableList<SimpleProductDTO>, val salesHistory: SaleHistoryDTO)

//class UserDTO (user: User) {
//    val id = user.id
//    val name =  user.name
//    val email = user.email
//    val image = user.image
//    val purchaseHistory = user.purchaseHistory.map{PurchaseHistoryDTO(it)}
//    val products = user.products.map{ProductDTO(it)}
//    val likedProducts = user.likedProducts.map{SimpleProductDTO(it)}
//    val salesHistory = user.salesHistory.map{SaleHistoryDTO(it)}
//}