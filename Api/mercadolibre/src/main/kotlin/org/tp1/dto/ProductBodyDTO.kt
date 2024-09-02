package org.tp1.dto

import model.Characteristic

class ProductBodyDTO (val title: String, val  description: String, val price: String, val images: MutableList<String>,
                      val stock: Int, val shipping: ShippingDTO, val characteristics: MutableList<CharacteristicDTO>,
                      val categoryId: String)