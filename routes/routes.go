package routes

import (
	"net/http"
	"task-manager-api/handlers"
	"task-manager-api/middleware"

	"github.com/gin-gonic/gin"
)

func Register(r *gin.Engine) {
	api := r.Group("/api")

	// Options handler for CORS preflight requests
	optionsHandler := func(c *gin.Context) {
		c.AbortWithStatus(http.StatusNoContent)
	}

	auth := api.Group("/auth")
	{
		auth.OPTIONS("/register", optionsHandler)
		auth.POST("/register", handlers.Register)
		auth.OPTIONS("/login", optionsHandler)
		auth.POST("/login", handlers.Login)
	}

	tasks := api.Group("/tasks")
	tasks.Use(middleware.RequireAuth)
	{
		tasks.GET("", handlers.GetTasks)
		tasks.POST("", handlers.CreateTask)
		tasks.GET("/:id", handlers.GetTask)
		tasks.PUT("/:id", handlers.UpdateTask)
		tasks.DELETE("/:id", handlers.DeleteTask)
	}
}
