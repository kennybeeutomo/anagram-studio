import { Word } from "./word.js"

function freq_gt(f1, f2) {
	for (const letter in f1) {
		if (f1[letter] < f2[letter]) return false
	}
	return true
}

function freq_add(f1, f2) {
	for (const letter in f1) {
		f1[letter] += f2[letter]
	}
}

function freq_sub(f1, f2) {
	for (const letter in f1) {
		f1[letter] -= f2[letter]
	}
}

class AnagramFinder {
	constructor(dictionary) {
		if (dictionary) this.set_dictionary(dictionary)
	}

	set_dictionary(dictionary) {
		this.dictionary_words = []
		for (const word of dictionary) {
			this.dictionary_words.push(new Word(word))
		}
	}

	find_anagrams(target) {
		const results = []

		for (const word of this.dictionary_words) {
			if (word.word.length > target.word.length) continue
			if (freq_gt(target.freq, word.freq)) results.push(word)
		}

		return results
	}

	dictionary_words = []
}

export { freq_gt, freq_add, freq_sub, AnagramFinder }
