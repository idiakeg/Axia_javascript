const scores = [85, 45, 92, 67, 55, 78, 34, 88, 91, 50, 73, 62];

let passingScores = [];

let failingScores = [];

let total = 0;

let highestScore = scores[0];

let lowestScore = scores[0];

for (let i = 0; i < scores.length; i++) {
	if (scores[i] >= 60) {
		passingScores.push(scores[i]);
	}

	// failing scores
	if (scores[i] < 60) {
		failingScores.push(scores[i]);
	}

	// total scores
	total = total + scores[i];

	// highest score
	if (scores[i] > highestScore) {
		highestScore = scores[i];
	}

	// lowest score
	if (scores[i] < lowestScore) {
		lowestScore = scores[i];
	}
}

console.log("passing scores: ", passingScores);
console.log("failing scores: ", failingScores);
console.log("total scores: ", total);
console.log("highest scores: ", highestScore);
console.log("lowest scores: ", lowestScore);
