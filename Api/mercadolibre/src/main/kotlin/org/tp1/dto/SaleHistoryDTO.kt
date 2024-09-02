package org.tp1.dto

import com.fasterxml.jackson.annotation.JsonFormat
import model.SaleHistory


class SaleHistoryDTO (saleHistory: SaleHistory){
    val product = SimpleProductDTO(saleHistory.product)
    val amount = saleHistory.amount
    val payment = PaymentDTO(saleHistory.payment)
    @JsonFormat(pattern = "yyyy-MM-dd")
    val date = saleHistory.date
    val user = SimpleUserDTO(saleHistory.user)
}