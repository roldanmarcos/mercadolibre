package org.tp1.body

import model.Characteristic
import model.Shipping

class ProductBody (private var title: String, private var description: String, private var price: Double,
                   private var images: MutableList<String>, private var stock: Int, private var shipping: Shipping,
                   private var characteristics: MutableList<Characteristic>, private var categoryId: String)