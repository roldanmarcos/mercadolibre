package org.tp1.dto

import java.time.LocalDateTime

class PurchaseHistoryDTO (val items: MutableList<ItemDTO>, val payment: PaymentDTO, val date: LocalDateTime)