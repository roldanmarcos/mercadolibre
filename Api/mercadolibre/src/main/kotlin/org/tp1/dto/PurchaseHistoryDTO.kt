package org.tp1.dto

import java.time.LocalDate

class PurchaseHistoryDTO (val items: MutableList<ItemDTO>, val payment: PaymentDTO, val date: LocalDate)