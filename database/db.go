package database

import (
	"log"
	"task-manager-api/config"
	"task-manager-api/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func Connect(cfg *config.Config) {
	var err error

	log.Printf("Attempting to connect to database: %s:%s@%s:%s/%s",
		cfg.DBUser, "****", cfg.DBHost, cfg.DBPort, cfg.DBName)

	// Add connection timeout
	dsn := cfg.DSN() + " connect_timeout=10"
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v\n\nMake sure PostgreSQL is running at %s:%s", err, cfg.DBHost, cfg.DBPort)
	}

	log.Println("Database connection established")

	err = DB.AutoMigrate(&models.User{}, &models.Task{})
	if err != nil {
		log.Fatal("AutoMigration failed: ", err)
	}

	log.Println("Database migrated successfully")
}
