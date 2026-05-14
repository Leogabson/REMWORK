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

	// Task routes with OPTIONS for CORS preflight (before auth middleware)
	tasks := api.Group("/tasks")
	{
		tasks.OPTIONS("", optionsHandler)
		tasks.OPTIONS("/:id", optionsHandler)
	}

	// Protected task routes
	protectedTasks := api.Group("/tasks")
	protectedTasks.Use(middleware.RequireAuth)
	{
		protectedTasks.GET("", handlers.GetTasks)
		protectedTasks.POST("", handlers.CreateTask)
		protectedTasks.GET("/:id", handlers.GetTask)
		protectedTasks.PUT("/:id", handlers.UpdateTask)
		protectedTasks.DELETE("/:id", handlers.DeleteTask)
	}
}
