package main

import (
	"database/sql"
	"net/http"

	"github.com/lib/pq"
)

type Vehicle struct {
	Slug         string   `json:"slug"`
	Name         string   `json:"name"`
	Body         string   `json:"body"`
	Fuel         string   `json:"fuel"`
	Transmission string   `json:"transmission"`
	Seats        int      `json:"seats"`
	Price        float64  `json:"price"`
	InStock      bool     `json:"inStock"`
	Images       []string `json:"images"`
}

// listVehicles returns every vehicle, cheapest first.
func listVehicles(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		rows, err := db.QueryContext(r.Context(), `
			SELECT slug, name, body, fuel, transmission, seats, price, in_stock, images
			FROM vehicles ORDER BY price`)
		if err != nil {
			serverError(w, err)
			return
		}
		defer rows.Close()

		vehicles := []Vehicle{}
		for rows.Next() {
			var v Vehicle
			if err := rows.Scan(&v.Slug, &v.Name, &v.Body, &v.Fuel, &v.Transmission,
				&v.Seats, &v.Price, &v.InStock, pq.Array(&v.Images)); err != nil {
				serverError(w, err)
				return
			}
			vehicles = append(vehicles, v)
		}
		if err := rows.Err(); err != nil {
			serverError(w, err)
			return
		}
		writeJSON(w, http.StatusOK, vehicles)
	}
}
