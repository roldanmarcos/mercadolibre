package org.tp1.controller

import io.javalin.http.BadRequestResponse
import io.javalin.http.Context
import io.javalin.http.bodyValidator
import model.DraftNewUser
import model.Item
import model.Payment
import model.UserException
import org.tp1.dto.*
import org.tp1.token.*
import service.MercadoLibreService
import javax.accessibility.AccessibleRole.HEADER

class UserController {

    private val mercadoLibreService = MercadoLibreService()

    fun login(ctx: Context) {}

    fun register(ctx: Context) {

        // Extraer los datos del cuerpo de la petición en un DTO y hacer las validaciones
        val registerBody = ctx.bodyValidator(RegisterBodyDTO::class.java)
            .check({it.name.isNotBlank()}, "Name cannot be blank")
            .check({ it.email.isNotBlank()}, "Email cannot be blank")
            .check({ it.email.contains("@")}, "Email does not contain the @ symbol")
            .check({ !mercadoLibreService.users.any { user -> user.email == it.email }}, "Email is all ready registered")
            .check({ it.password.isNotBlank()}, "Password cannot be blank")
            .check({ it.image.contains("jpg")
                     it.image.contains("png")
                     it.image.contains("bmp")}, "Image does not respect a valid format")
            .getOrThrow { throw BadRequestResponse("Invalid registration data") }

        try {
            // Crear un DraftNewUser con los datos del DTO
            val draftNewUser = DraftNewUser(
                name = registerBody.name,
                email = registerBody.email,
                password = registerBody.password,
                image = registerBody.image
            )

            // Registrar al nuevo usuario utilizando el servicio
            val newUser = mercadoLibreService.registerNewUser(draftNewUser)

            ctx.header(HEADER, TokenController.userToken(newUser))

            // Devolver una respuesta exitosa con los datos del nuevo usuario
            ctx.status(200).json(newUser)

        } catch (ex: UserException) {
            // Manejar el caso en que el registro falle, por ejemplo, si el email ya está registrado
            ctx.status(400).json(mapOf("message" to ex.message))
        }
    }

    fun getUser(ctx: Context) {}

    fun getUserByID(ctx: Context) {}

    //OTHER FUNCTIONS
    private fun itemsToDTO(items: MutableList<Item>): MutableList<ItemDTO> {

        val itemsDTO = items.map{
            val simpleOwner = SimpleUserDTO(it.product.owner.id, it.product.owner.name, it.product.owner.email,
                it.product.owner.image)
            val simpleProduct = SimpleProductDTO(it.product.id, it.product.title, it.product.description,
                it.product.price, it.product.images, simpleOwner, it.product.category.name,
                it.product.shipping.price.toString())
            ItemDTO(simpleProduct, it.amount)
        }
        return itemsDTO.toMutableList()
    }
}








{
    "id": "user123",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "image": "https://example.com/profile.jpg",
    "purchaseHistory":
    [
        {
            "items": [
            {
                "product": {
                    "id": "prod123",
                    "title": "Smartphone",
                    "description": "A high-end smartphone",
                    "price": 699.99,
                    "images": [ "https://example.com/image1.jpg" ],
                    "owner": {
                    "id": "user123",
                    "name": "John Doe",
                    "email": "john.doe@example.com",
                    "image": "https://example.com/profile.jpg"
                    },
                    "category": "Electronics",
                    "shipping": "Standard shipping"
                },
                "amount": 2
            }
    ],
    "payment": {
        "name": "John Doe",
        "cardNumber": "4111111111111111",
        "cvv": "123",
        "expirationDate": "2025/08"
    },
        "date": "2024/08/14"
    }
    ],
    "products": [
    {
        "id": "prod123",
        "title": "Smartphone",
        "description": "A high-end smartphone",
        "price": 699.99,
        "images": [
        "https://example.com/image1.jpg"
        ],
        "owner": {
        "id": "user123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "image": "https://example.com/profile.jpg"
    },
        "category": "Electronics",
        "shipping": "Standard shipping"
    }
    ],
    "likedProducts": [
    {
        "id": "prod123",
        "title": "Smartphone",
        "description": "A high-end smartphone",
        "price": 699.99,
        "images": [
        "https://example.com/image1.jpg"
        ],
        "owner": {
        "id": "user123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "image": "https://example.com/profile.jpg"
    },
        "category": "Electronics",
        "shipping": "Standard shipping"
    }
    ],
    "salesHistory": [
    {
        "product": {
        "id": "prod123",
        "title": "Smartphone",
        "description": "A high-end smartphone",
        "price": 699.99,
        "images": [
        "https://example.com/image1.jpg"
        ],
        "owner": {
        "id": "user123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "image": "https://example.com/profile.jpg"
    },
        "category": "Electronics",
        "shipping": "Standard shipping"
    },
        "amount": 1,
        "payment": {
        "name": "John Doe",
        "cardNumber": "4111111111111111",
        "cvv": "123",
        "expirationDate": "2025/08"
    },
        "date": "2024/08/14",
        "user": {
        "id": "user123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "image": "https://example.com/profile.jpg"
    }
    }
    ]
}























