package org.tp1.dto

class ProductDTO (val id: String, val owner: SimpleUserDTO, val title: String, val description: String,
                    val images: MutableList<String>, val stock: Int, val price: Double,
                    val shipping: String, val characteristics: MutableList<CharacteristicDTO>, val category: String,
                    val questions: MutableList<QuestionDTO>)