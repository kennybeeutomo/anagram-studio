import { Word } from "./word.js"

function freq_difference(f1, f2) {
	let freq = { ...f1 }
	freq_op(freq, f2, (a, b) => a - b)
	return freq
}

function freq_op(f1, f2, op) {
	for (const letter of "abcdefghijklmnopqrstuvwxyz") {
		f1[letter] = op(f1[letter], f2[letter])
	}
}

function freq_valid(freq) {
	for (const letter of "abcdefghijklmnopqrstuvwxyz") {
		if (freq[letter] < 0) { return false }
	}
	return true
}

function sort_words(a) {
	a.sort((w1, w2) => {
		const [s1, s2] = [w1.word, w2.word]
		const [l1, l2] = [s1.length, s2.length]
		return l1 === l2 ? s1.localeCompare(s2) : l1 - l2
	})
}

function anagrams(target, dictionary) {
	const results = []

	for (const word of dictionary) {
		const w = new Word(word)
		const freq_diff = freq_difference(target.freq, w.freq)
		if (freq_valid(freq_diff)) {
			results.push(w)
		}
	}

	sort_words(results)

	return results
}

export { freq_difference, freq_op, freq_valid, anagrams }
