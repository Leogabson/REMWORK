package handlers

import (
	"net/http"
	"task-manager-api/database"
	"task-manager-api/models"

	"github.com/gin-gonic/gin"
)

type TaskInput struct {
	Title       string `json:"title"       binding:"required"`
	Description string `json:"description"`
	Completed   bool   `json:"completed"`
}

func getUserID(c *gin.Context) (uint, bool) {
	val, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return 0, false
	}
	userID, ok := val.(uint)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return 0, false
	}
	return userID, true
}

func GetTasks(c *gin.Context) {
	userID, ok := getUserID(c)
	if !ok {
		return
	}

	var tasks []models.Task

	database.DB.Where("user_id = ?", userID).Find(&tasks)

	c.JSON(http.StatusOK, gin.H{
		"tasks": tasks,
		"count": len(tasks),
	})
}

func CreateTask(c *gin.Context) {
	userID, ok := getUserID(c)
	if !ok {
		return
	}

	var input TaskInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	task := models.Task{
		UserID:      userID,
		Title:       input.Title,
		Description: input.Description,
		Completed:   input.Completed,
	}

	if err := database.DB.Create(&task).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not create task"})
		return
	}

	c.JSON(http.StatusCreated, task)
}

func GetTask(c *gin.Context) {
	userID, ok := getUserID(c)
	if !ok {
		return
	}

	var task models.Task

	if err := database.DB.Where("id = ? AND user_id = ?", c.Param("id"), userID).First(&task).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "task not found"})
		return
	}

	c.JSON(http.StatusOK, task)
}

func UpdateTask(c *gin.Context) {
	userID, ok := getUserID(c)
	if !ok {
		return
	}

	var task models.Task
	if err := database.DB.Where("id = ? AND user_id = ?", c.Param("id"), userID).First(&task).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "task not found"})
		return
	}

	var input TaskInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := database.DB.Model(&task).Updates(models.Task{
		Title:       input.Title,
		Description: input.Description,
		Completed:   input.Completed,
	}).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not update task"})
		return
	}

	c.JSON(http.StatusOK, task)
}

func DeleteTask(c *gin.Context) {
	userID, ok := getUserID(c)
	if !ok {
		return
	}

	var task models.Task
	if err := database.DB.Where("id = ? AND user_id = ?", c.Param("id"), userID).First(&task).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "task not found"})
		return
	}

	database.DB.Delete(&task)

	c.JSON(http.StatusOK, gin.H{"message": "task deleted"})
}
