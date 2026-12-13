import { Word } from "./word.js"
import { anagrams, freq_difference, freq_op, freq_valid } from "./anagram_checker.js"
import { get_dictionary } from "./dictionary.js"

const confirm_button = document.getElementById("confirm_button")
const word_input = document.getElementById("word_input")
const anagram_words = document.getElementById("anagram_words")
const selected_words = document.getElementById("selected_words")
const dictionary_button = document.getElementById("dictionary_button")
const dictionary_area = document.getElementById("dictionary_area")
const dictionary_textarea = document.getElementById("dictionary_textarea")

const state = {
	word: null,
	freq: null,
	custom_words: [],
	anagrams: [],
	selected: [],
}

const anagram_buttons = []

function get_custom_words() {
	const custom_words = []
	const text = dictionary_textarea.value.toLowerCase()
	for (const word of text.split(/[^a-z]+/)) {
		if (word.length === 0) continue
		custom_words.push(word)
	}
	return custom_words
}

function ui_select_word(word) {
	const word_element = document.createElement("button")
	word_element.textContent = word.word
	word_element.className = "word"
	selected_words.appendChild(word_element)
	word_element.addEventListener("click", () => {
		deselect(word)
		word_element.remove()
	})
}

function ui_init_anagrams() {
	selected_words.innerHTML = ""
	anagram_words.innerHTML = ""
	anagram_buttons.length = 0

	for (const word of state.anagrams) {
		const word_element = document.createElement("button")
		word_element.textContent = word.word
		if (word.word.length === state.word.word.length) {
			word_element.style.textDecoration = "underline"
		}
		if (state.custom_words.indexOf(word.word) !== -1) {
			word_element.style.textShadow = "1px 1px blue"
		}
		word_element.className = "word"
		word_element.addEventListener("click", () => {
			select(word)
			ui_select_word(word)
		})

		anagram_buttons.push({ word, word_element })

		anagram_words.appendChild(word_element)
	}
}

function ui_update_anagrams() {
	for (const { word, word_element } of anagram_buttons) {
		if (freq_valid(freq_difference(state.freq, word.freq))) {
			word_element.removeAttribute("disabled")
		} else {
			word_element.setAttribute("disabled", "")
		}
	}
}

function select(word) {
	state.selected.push(word)
	freq_op(state.freq, word.freq, (a, b) => a - b)

	ui_update_anagrams()
}

function deselect(word) {
	const index = state.selected.indexOf(word)
	if (index === -1) return
	const left = state.selected.slice(0, index)
	const right = state.selected.slice(index + 1)
	state.selected = left.concat(right)
	freq_op(state.freq, word.freq, (a, b) => a + b)

	ui_update_anagrams()
}

function confirm() {
	state.word = new Word(word_input.value)
	state.freq = { ...state.word.freq }
	state.custom_words = get_custom_words()
	state.anagrams = anagrams(state.word, get_dictionary(state.custom_words))
	state.selected.length = 0

	ui_init_anagrams()
}

word_input.addEventListener("keypress", (event) => {
	if (event.key === "Enter") confirm()
})
confirm_button.addEventListener("click", confirm)
dictionary_button.addEventListener("click", () => {
	dictionary_area.hidden = !dictionary_area.hidden
})
