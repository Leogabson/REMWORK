package middleware

import (
	"net/http"
	"strings"
	"task-manager-api/utils"

	"github.com/gin-gonic/gin"
)

func RequireAuth(c *gin.Context) {

	authHeader := c.GetHeader("Authorization")
	if authHeader == "" {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
			"error": "authorization header is required",
		})
		return
	}
	parts := strings.SplitN(authHeader, " ", 2)
	if len(parts) != 2 || strings.ToLower(parts[0]) != "bearer" {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
			"error": "authorization header format must be: Bearer <token>",
		})
		return
	}

	tokenStr := parts[1]

	claims, err := utils.ValidateToken(tokenStr)
	if err != nil {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
			"error": "invalid or expired token",
		})
		return
	}

	c.Set("userID", claims.UserID)

	c.Next()
}
