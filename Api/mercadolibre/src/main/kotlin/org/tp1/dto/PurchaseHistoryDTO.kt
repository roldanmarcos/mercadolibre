package org.tp1.dto

import com.fasterxml.jackson.annotation.JsonFormat
import model.PurchaseHistory

class PurchaseHistoryDTO(purchaseHistory: PurchaseHistory) {

    var items = purchaseHistory.items.map { ItemDTO (it) }
    var payment = PaymentDTO(purchaseHistory.payment)
    @JsonFormat(pattern = "yyyy/MM/dd")
    var date = purchaseHistory.date


}