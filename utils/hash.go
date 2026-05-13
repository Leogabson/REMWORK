package utils

import "golang.org/x/crypto/bcrypt"

// HashPassword takes a plain-text password and returns a bcrypt hash.
// Cost of 14 means it takes ~1 second to hash — slow enough to deter
// brute force attacks, fast enough for normal login use.
const bcryptCost = 14

func HashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), bcryptCost)
	return string(bytes), err
}

// CheckPassword compares a plain-text password against a stored hash.
// Returns nil if they match, an error if they don't.
func CheckPassword(password, hash string) error {
	return bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
}
