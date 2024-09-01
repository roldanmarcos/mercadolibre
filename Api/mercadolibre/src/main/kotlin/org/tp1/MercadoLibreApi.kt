package org.tp1

import io.javalin.Javalin

import io.javalin.apibuilder.ApiBuilder.*
import org.tp1.controller.*

class MercadoLibre {

    private val userController = UserController()
    private val productController = ProductController()
    private val categoryController = CategoryController()
    private val cartController = CartController()

    fun start() {
        val app = Javalin.create {
        }.start(1313)
        app.routes {
            // rutas de user
            path("login") {
                post(userController::login)
            }
            path("register") {
                post(userController::register)
            }
            path("user") {
                get(userController::getUser)
                path("{id}") {
                    get(userController::getUserByID)
                    path("products") {
                        get(productController::getUserProducts)
                    }
                }
            }
            //rutas de producto
            path("products") {
                get(productController::getProducts)
                post(productController::addProduct)
                path("{id}") {
                    get(productController::getProductByID)
                    put(productController::updateProduct)
                    path("related") {
                        get(productController::getRelatedProducts)
                    }
                    path("like") {
                        put(productController::likeProduct)
                    }
                    path("question") {
                        post(productController::addProductQuestion)
                        path("{questionId}") {
                            put(productController::addAnswerOfQuestion)
                        }
                    }
                }
            }
            path("search") {
                get(productController::searchProducts)
            }
            //rutas de las categorias
            path("categories") {
                get(categoryController::getCategories)
                path("{id}") {
                    get(categoryController::getCategoryByID)
                }
            }
            //rutas de los carritos
            path("cart") {
                get(cartController::getCart)
                put(cartController::addProductToCart)
                path("{id}") {
                    delete(cartController::removeProductFromCart)
                }
            }
            path("purchase") {
                    post(cartController::purchaseCart)
            }
        }
    }
}
    fun main() {
        MercadoLibre().start()
    }
