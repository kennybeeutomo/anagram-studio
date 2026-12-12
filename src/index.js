import { Word } from "./word.js"
import { anagrams, freq_difference, freq_valid } from "./anagram_checker.js"
import { get_dictionary } from "./dictionary.js"

const confirm_button = document.getElementById("confirm_button")
const word_input = document.getElementById("word_input")
const inputted_word = document.getElementById("inputted_word")
const anagram_words = document.getElementById("anagram_words")
const selected_words = document.getElementById("selected_words")
const dictionary_button = document.getElementById("dictionary_button")
const dictionary_area = document.getElementById("dictionary_area")
const dictionary_textarea = document.getElementById("dictionary_textarea")

function get_custom_words() {
	const custom_words = []
	const text = dictionary_textarea.value
	for (let line of text.split(/\s+/)) {
		if (line.length === 0) continue
		const custom_word = line.toLowerCase()
		custom_words.push(custom_word)
	}
	return custom_words
}

function get_selected_words() {
	const result = []
	for (let word of selected_words.children) {
		const w = new Word(word.textContent)
		result.push(w)
	}
	return result
}

function get_remaining_freqs() {
	const word = new Word(inputted_word.textContent)
	let freq = word.freq
	for (let w of get_selected_words()) {
		freq = freq_difference(freq, w.freq)
	}
	return freq
}

function show_anagrams(anagram_results) {
	while (anagram_words.firstChild) {
		anagram_words.removeChild(anagram_words.lastChild)
	}

	for (let word of anagram_results) {
		const word_element = document.createElement("button")
		word_element.textContent = word.word
		if (word.word.length === inputted_word.textContent.length) {
			word_element.style.textDecoration = "underline"
		}
		word_element.className = "word"
		word_element.addEventListener("click", () => select_word(word.word))
		anagram_words.appendChild(word_element)
	}
}

function update_anagrams() {
	for (let w of anagram_words.children) {
		const word = new Word(w.textContent)
		const freq = freq_difference(get_remaining_freqs(), word.freq)
		if (freq_valid(freq)) {
			w.removeAttribute("disabled")
		} else {
			w.setAttribute("disabled", "")
		}
	}
}

function select_word(word) {
	const word_element = document.createElement("button")
	word_element.textContent = word
	word_element.className = "word"
	selected_words.appendChild(word_element)
	word_element.addEventListener("click", () => {
		word_element.remove()
		update_anagrams()
	})
	update_anagrams()
}

function find_anagram() {
	const word = new Word(word_input.value)
	inputted_word.textContent = word.word

	while (selected_words.firstChild) {
		selected_words.removeChild(selected_words.lastChild)
	}

	show_anagrams(anagrams(word, get_dictionary(get_custom_words())))
}

word_input.addEventListener("keypress", (event) => {
	if (event.key === "Enter") find_anagram()
})
confirm_button.addEventListener("click", find_anagram)
dictionary_button.addEventListener("click", () => {
	dictionary_area.hidden = !dictionary_area.hidden
})
