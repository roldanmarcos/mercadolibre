package org.tp1.dto

import com.fasterxml.jackson.annotation.JsonFormat
import model.Payment

class PaymentDTO (payment: Payment) {

    var name = payment.name
    var cardNumber = payment.cardNumber
    var cvv = payment.cvv
    @JsonFormat(pattern = "yyyy/MM")
    var expirationDate = payment.expirationDate


}