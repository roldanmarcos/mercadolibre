package org.tp1.token

import com.auth0.jwt.JWT
import com.auth0.jwt.algorithms.Algorithm
import io.javalin.http.Context
import io.javalin.http.UnauthorizedResponse
import javalinjwt.JWTGenerator
import javalinjwt.JWTProvider
import model.User
import model.UserException
import service.MercadoLibreService




const val HEADER = "Authorization"

class UserGenerator : JWTGenerator<User> {
    override fun generate(user: User, algorithm: Algorithm): String {
        val token = JWT.create().withClaim("id", user.id)
        return token.sign(algorithm)
    }
}

class TokenController(private val mercadoLibreService: MercadoLibreService) {

    private val algorithm = Algorithm.HMAC256("xoxo")
    private val generator = UserGenerator()
    private val verifier  = JWT.require(algorithm).build()
    private val provider  = JWTProvider(algorithm, generator, verifier)

    fun generateToken(user: User): String {
        return provider.generateToken(user)
    }
/*
    fun validate(thisToken: String): String {
        val token = provider.validateToken(thisToken)
        if (!token.isPresent) throw UnauthorizedResponse("Token is not valid")
        return token.get().getClaim("id").asString()
    }
*/
    fun validate(ctx : Context) {
        val header = ctx.header(HEADER)
        when {
            ctx.routeRoles().contains(Role.ANYONE) -> return
            header == null -> {
                throw UnauthorizedResponse("Invalid Token")
            }

            else -> {
                val user = tokenToUser(header)
                ctx.attribute("user", user)
                return
            }
        }
    }

    fun tokenToUser(header: String): User {
        // Validar el token
        val token = provider.validateToken(header)
        if (token.isPresent) {
            val userId = token.get().getClaim("id").asString()
            try {
                // Obtener el usuario asociado al token
                return mercadoLibreService.getUser(userId)
            } catch (error: UserException) {
                // Manejar el error de usuario no encontrado
                throw UnauthorizedResponse("Unauthorized User")
            }
        } else {
            // Manejar el caso donde el token no es válido
            throw UnauthorizedResponse("Invalid Token")
        }
    }
}