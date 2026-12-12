import { Word } from "./word.js"

function freq_difference(f1, f2) {
	let freq = JSON.parse(JSON.stringify(f1))

	for (let letter of "abcdefghijklmnopqrstuvwxyz") {
		freq[letter] = f1[letter] - f2[letter]
	}

	return freq
}

function freq_valid(freq) {
	for (let letter of "abcdefghijklmnopqrstuvwxyz") {
		if (freq[letter] < 0) { return false }
	}
	return true
}

function sort_words(a) {
	a.sort((w1, w2) => {
		const [s1, s2] = [w1.word, w2.word]
		const [l1, l2] = [s1.length, s2.length]
		return l1 === l2 ? s1 > s2 : l1 > l2
	})
}

function anagrams(target, dictionary) {
	const results = []

	for (let word of dictionary) {
		const w = new Word(word)
		const freq_diff = freq_difference(target.freq, w.freq)
		if (freq_valid(freq_diff)) {
			results.push(w)
		}
	}

	sort_words(results)

	return results
}

export { freq_difference, freq_valid, anagrams }
