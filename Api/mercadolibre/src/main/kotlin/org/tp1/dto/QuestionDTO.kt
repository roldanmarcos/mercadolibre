package org.tp1.dto

import model.Question

class QuestionDTO (private val  question: Question) {
    val id = question.id
    val user = SimpleUserDTO(question.user)
    val text = question.text
    val response = question.response
}

