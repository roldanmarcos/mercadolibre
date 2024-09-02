package org.tp1.dto

import model.Product
import utilities.Page

class PageDTO (private var page: Page<Product>) {
    val products = page.items.map {SimpleProductDTO(it)}
    val currentPage = page.currentPage
    val amountOfPages = page.amountOfPages
    val amountOfElements = page.amountOfElements

}
