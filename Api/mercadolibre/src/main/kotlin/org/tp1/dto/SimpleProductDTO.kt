package org.tp1.dto

class SimpleProductDTO (val id: String, val title: String, val  description: String, val  price: Double,
                        val images: MutableList<String>,
                        val owner: SimpleUserDTO, val  category: String, val shipping: String)