import { Word } from "./word.js"
import { AnagramFinder, freq_add, freq_gt, freq_sub } from "./anagram_checker.js"
import { word_list } from "./dictionary.js"

const confirm_button = document.getElementById("confirm_button")
const word_input = document.getElementById("word_input")
const anagram_words = document.getElementById("anagram_words")
const selected_words = document.getElementById("selected_words")
const dictionary_button = document.getElementById("dictionary_button")
const dictionary_area = document.getElementById("dictionary_area")
const dictionary_textarea = document.getElementById("dictionary_textarea")
const dictionary_apply_button = document.getElementById("dictionary_apply_button")

const anagram_finder = new AnagramFinder(word_list)

const state = {
	word: null,
	freq: null,
	anagrams: [],
	selected: new Set(),
	custom_anagram_finder: new AnagramFinder()
}

const anagram_buttons = new Map()

function get_custom_words() {
	const custom_words = new Set()
	const text = dictionary_textarea.value.toLowerCase()

	for (const word of text.split(/[^a-z]+/)) {
		if (word.length === 0) continue
		custom_words.add(word)
	}

	state.custom_anagram_finder.set_dictionary(custom_words)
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
	anagram_buttons.clear()

	for (const word of state.anagrams) {
		const word_element = document.createElement("button")
		word_element.textContent = word.word
		if (word.word.length === state.word.word.length) {
			word_element.style.textDecoration = "underline"
		}
		if (state.custom_anagram_finder.dictionary_words.find((e) => e.word === word.word)) {
			word_element.style.textShadow = "1px 1px blue"
		}
		word_element.className = "word"
		word_element.addEventListener("click", () => {
			select(word)
			ui_select_word(word)
		})

		anagram_buttons.set(word, word_element)

		anagram_words.appendChild(word_element)
	}
}

function ui_update_anagrams() {
	for (const [word, word_element] of anagram_buttons.entries()) {
		if (freq_gt(state.freq, word.freq)) {
			word_element.removeAttribute("disabled")
		} else {
			word_element.setAttribute("disabled", "")
		}
	}
}

function select(word) {
	state.selected.add(word)
	freq_sub(state.freq, word.freq)

	ui_update_anagrams()
}

function deselect(word) {
	state.selected.delete(word)
	freq_add(state.freq, word.freq)

	ui_update_anagrams()
}

function sort_words(words) {
	const ws = [...words]
	ws.sort((w1, w2) => {
		const [s1, s2] = [w1.word, w2.word]
		const [l1, l2] = [s1.length, s2.length]
		return l1 === l2 ? s1.localeCompare(s2) : l1 - l2
	})
	return ws
}

function confirm() {
	state.word = new Word(word_input.value)
	state.freq = { ...state.word.freq }
	state.anagrams = sort_words([
		...anagram_finder.find_anagrams(state.word),
		...state.custom_anagram_finder.find_anagrams(state.word)
	])
	state.selected = new Set()

	ui_init_anagrams()
}

word_input.addEventListener("keypress", (event) => {
	if (event.key === "Enter") confirm()
})
confirm_button.addEventListener("click", confirm)
dictionary_button.addEventListener("click", () => {
	dictionary_area.hidden = !dictionary_area.hidden
})
dictionary_apply_button.addEventListener("click", get_custom_words)
