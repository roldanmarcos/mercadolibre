package org.tp1

import io.javalin.Javalin
import data.initSystem
import io.javalin.apibuilder.ApiBuilder.*
import org.tp1.controller.*
import org.tp1.token.Role
import org.tp1.controller.TokenController

class MercadoLibre {

    private val app: Javalin
    private val mercadoLibre = initSystem()
    private val tokenController = TokenController(mercadoLibre)
    private val userController = UserController(mercadoLibre, tokenController)
    private val productController = ProductController(mercadoLibre)
    private val categoryController = CategoryController(mercadoLibre)
    private val cartController = CartController(mercadoLibre,tokenController)


    init {
         app = Javalin.create {
            config->
             config.http.defaultContentType = "application/json"
            config.router.apiBuilder{
                // rutas de user
                path("/login") {
                    post(userController::login, Role.USER)
                }
               path("/register") {
                    post(userController::register, Role.ANYONE)
               }

                path("/user") {
                    get(userController::getUser, Role.USER)
                    path("/{id}") {
                        get(userController::getUserByID, Role.ANYONE)
                        path("/products") {
                            get(productController::getUserProducts, Role.ANYONE)
                        }
                    }
                }

                //rutas de producto
                path("/products"){
                    get (productController::getAllProducts, Role.ANYONE)
                    post(productController::createProduct, Role.USER)
                    path("/{id}") {
                        get(productController::getProductByID, Role.ANYONE)

//                        put(productController::updateProduct)
                        path("/related") {
                            get(productController::getRelatedProducts, Role.ANYONE)
                        }
                        path("/like") {
                            put(productController::likeProduct, Role.USER)
                        }
                        path("/question") {
                            post(productController::addProductQuestion)

                        }
                }

//
//                        }
//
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
                    get(categoryController::getCategories, Role.ANYONE)
                   path("{id}") {
                       get(categoryController::getCategoryByID, Role.ANYONE)
                    }
                }
//                //rutas de los carritos
                path("/cart") {
                    get(cartController::getCart)
                    put(cartController::addProductToCart)
//                    path("{id}") {
//                        delete(cartController::removeProductFromCart)
//                    }
//                }
//                path("/purchase") {
//                    post(cartController::purchaseCart)
                }
            }
        }
        app.beforeMatched(tokenController:: validate)
    }

    fun start() {
        app.start(7070)
    }

}


fun main() {
    MercadoLibre().start()
}
