package org.tp1.dto

import model.Category
import model.Characteristic
import model.Shipping

class ProductBodyDTO (val title: String, val  description: String, val price: Double, val images: MutableList<String>,
                      val stock: Int, val shipping: Shipping, val characteristics: MutableList<Characteristic>,
                      val category: Category)