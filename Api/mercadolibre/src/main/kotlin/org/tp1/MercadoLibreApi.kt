package org.tp1

import io.javalin.Javalin
import data.initSystem
import io.javalin.apibuilder.ApiBuilder.*
import org.tp1.controller.*
import org.tp1.token.TokenController

class MercadoLibre {

    private val app: Javalin
    private val mercadoLibre = initSystem()
    private val tokenController = TokenController(mercadoLibre)
    private val userController = UserController(mercadoLibre, tokenController)
    private val productController = ProductController(mercadoLibre)
    private val categoryController = CategoryController(mercadoLibre)
    private val cartController = CartController(mercadoLibre)


    init {
         app = Javalin.create {
            config->
             config.http.defaultContentType = "application/json"
            config.router.apiBuilder{
                // rutas de user
//                path("/login") {
//                    post(userController::login)
//                }
               path("/register") {
                    post(userController::register)
                }
                path("/register") {
                    post(userController::register)
                }

                path("/user/{id}") {
                    get(userController::getUserByID)
                }
//                path("/{id}") {
//                        get(userController::getUserByID)
////                        path("/products") {
////                            get(productController::getUserProducts)
////                        }
//                }

                //rutas de producto
                path("/products"){
                    get (productController::getAllProducts) }
                    //post(productController::addProduct)
                    path("/products/{id}") {
                        get(productController::getProductByID)}
//                        put(productController::updateProduct)
//                        path("/related") {
//                            get(productController::getRelatedProducts)
//                        }
//                        path("/like") {
//                            put(productController::likeProduct)
//                        }
//                        path("/question") {
//                            post(productController::addProductQuestion)
//                            path("{questionId}") {
//                                put(productController::addAnswerOfQuestion)
//                            }
//                        }
//                    }

//                path("/search") {
//                    get(productController::searchProducts)
//                }
//                //rutas de las categorias
                path("categories") {
                    get(categoryController::getCategories)
                   path("{id}") {
                       get(categoryController::getCategoryByID)
                    }
                }
//                //rutas de los carritos
//                path("/cart") {
//                    get(cartController::getCart)
//                    put(cartController::addProductToCart)
//                    path("{id}") {
//                        delete(cartController::removeProductFromCart)
//                    }
//                }
//                path("/purchase") {
//                    post(cartController::purchaseCart)
//                }
            }
        }
    }

    fun start() {
        app.start(7070)
    }

}


fun main() {
    MercadoLibre().start()
}
