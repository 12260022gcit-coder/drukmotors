package main

import (
	"database/sql"
	"net/http"

	"github.com/lib/pq"
)

// Vehicle holds everything shown on the details page.
type Vehicle struct {
	Slug         string   `json:"slug"`
	Model        string   `json:"model"`
	Manufacturer string   `json:"manufacturer"`
	Year         int      `json:"year"`
	Body         string   `json:"body"`
	Seats        int      `json:"seats"`
	Price        float64  `json:"price"`
	Images       []string `json:"images"`
	Exterior     []string `json:"exterior"`
	Interior     []string `json:"interior"`
	Features     []string `json:"features"`
	Horsepower   string   `json:"horsepower"`
	Torque       string   `json:"torque"`
	Transmission string   `json:"transmission"`
	Drivetrain   string   `json:"drivetrain"`
	FuelEconomy  string   `json:"fuelEconomy"`
	Towing       string   `json:"towing"`
	Length       string   `json:"length"`
	Width        string   `json:"width"`
	Height       string   `json:"height"`
	Wheelbase    string   `json:"wheelbase"`
	Clearance    string   `json:"clearance"`
	Weight       string   `json:"weight"`
}

// listVehicles returns every vehicle, cheapest first.
func listVehicles(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		rows, err := db.QueryContext(r.Context(), `
			SELECT slug, model, manufacturer, year, body, seats, price, images, exterior, interior, features, horsepower, torque, transmission, drivetrain, fuel_economy, towing, length, width, height, wheelbase, clearance, weight
			FROM vehicle_specs ORDER BY price`)
		if err != nil {
			serverError(w, err)
			return
		}
		defer rows.Close()

		vehicles := []Vehicle{}
		for rows.Next() {
			var v Vehicle
			if err := rows.Scan(&v.Slug, &v.Model, &v.Manufacturer, &v.Year, &v.Body, &v.Seats, &v.Price, pq.Array(&v.Images), pq.Array(&v.Exterior), pq.Array(&v.Interior), pq.Array(&v.Features), &v.Horsepower, &v.Torque, &v.Transmission, &v.Drivetrain, &v.FuelEconomy, &v.Towing, &v.Length, &v.Width, &v.Height, &v.Wheelbase, &v.Clearance, &v.Weight); err != nil {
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
