function canEnterVenue(age, hasID, hasParentConsent) {
	if (age >= 18 && hasID) {
		console.log("Access granted. Old enough!");
		return;
	} else if (age >= 18 && !hasID) {
		console.log("Access denied. No ID!");
	} else if ((age >= 13 || age < 18) && hasID && hasParentConsent) {
		console.log("Access granted. You have an id and parent consent.");
		return;
	} else if ((age >= 13 || age < 18) && !hasID && hasParentConsent) {
		console.log("Access denied. No ID!");
		return;
	} else if ((age >= 13 || age < 18) && hasID && !hasParentConsent) {
		console.log("Access denied. No parent consent!");
		return;
	} else {
		console.log("Access denied. Underaged.");
	}
}

canEnterVenue(18, false, false);
