package org.tp1.dto

import com.fasterxml.jackson.annotation.JsonFormat
import model.PurchaseHistory
import java.time.LocalDateTime

class PurchaseHistoryDTO(private val purchaseHistory: PurchaseHistory) {

    val items = purchaseHistory.items.map { ItemDTO (it) }
    val payment = PaymentDTO(purchaseHistory.payment)
    @JsonFormat(pattern = "yyyy-MM-dd")
    val date = purchaseHistory.date


}