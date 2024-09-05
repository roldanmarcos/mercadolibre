package org.tp1.dto

import com.fasterxml.jackson.annotation.JsonFormat
import model.SaleHistory


class SaleHistoryDTO (saleHistory: SaleHistory){
    var product = SimpleProductDTO(saleHistory.product)
    var amount = saleHistory.amount
    var payment = PaymentDTO(saleHistory.payment)
    @JsonFormat(pattern = "yyyy-MM-dd")
    var date = saleHistory.date
    var user = SimpleUserDTO(saleHistory.user)
}