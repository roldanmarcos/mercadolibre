package org.tp1.dto

import java.time.LocalDate

class SaleHistoryDTO (val product: SimpleProductDTO, val amount: Int, val payment: PaymentDTO, val date: LocalDate,
                      val user: SimpleUserDTO)