package main

import (
	"database/sql"
	_ "embed"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"time"

	_ "github.com/lib/pq"
)

//go:embed schema.sql
var schema string

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(body); err != nil {
		log.Println("encode:", err)
	}
}

func serverError(w http.ResponseWriter, err error) {
	log.Println(err)
	writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "Something went wrong."})
}

func main() {
	// The Dev Container sets DATABASE_URL.
	db, err := sql.Open("postgres", os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatal("cannot connect to PostgreSQL: ", err)
	}

	// Creates the vehicles table and fills it on the first run.
	if _, err := db.Exec(schema); err != nil {
		log.Fatal(err)
	}

	files := http.FileServer(http.Dir("View"))
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/vehicles", listVehicles(db))
	mux.Handle("GET /", files)
	// The vehicle list is the front page.
	mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "View/vehicles.html")
	})

	server := &http.Server{
		Addr:              "127.0.0.1:8080",
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Println("Open http://localhost:8080")
	log.Fatal(server.ListenAndServe())
}
