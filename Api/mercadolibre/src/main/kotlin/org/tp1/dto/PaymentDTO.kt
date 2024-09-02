package org.tp1.dto

import java.time.LocalDateTime

class PaymentDTO (val name: String, val cardNumber: String, val cvv: String, val expirationDate: LocalDateTime)