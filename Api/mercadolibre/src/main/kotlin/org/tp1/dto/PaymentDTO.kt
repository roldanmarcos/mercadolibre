package org.tp1.dto

import model.Payment
import java.time.LocalDateTime

class PaymentDTO (private val payment: Payment) {

    val name = payment.name
    val cardNumber = payment.cardNumber
    val cvv = payment.cvv
    val expirationDate = payment.expirationDate


}