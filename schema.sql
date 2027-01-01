-- Vehicles shown to customers. Prices and specifications are SAMPLE values.
CREATE TABLE IF NOT EXISTS vehicles (
    slug         TEXT PRIMARY KEY,
    name         TEXT NOT NULL,
    body         TEXT NOT NULL,
    fuel         TEXT NOT NULL,
    transmission TEXT NOT NULL,
    seats        SMALLINT NOT NULL,
    price        NUMERIC(12,2) NOT NULL,
    in_stock     BOOLEAN NOT NULL,
    images       TEXT[] NOT NULL
);

INSERT INTO vehicles VALUES
    ('alto-800', 'Maruti Suzuki Alto 800', 'Hatchback', 'Petrol', 'Manual', 5, 450000, true, '{alto800.jpg}'),
    ('alto-k10', 'Maruti Suzuki Alto K10', 'Hatchback', 'Petrol', 'Manual', 5, 520000, true, '{altok10.jpg}'),
    ('celerio', 'Maruti Suzuki Celerio', 'Hatchback', 'Petrol', 'Automatic', 5, 650000, true, '{celerio1.jpg,celerio2.jpg,celerio3.jpg}'),
    ('wagon-r', 'Maruti Suzuki Wagon R', 'Hatchback', 'Petrol', 'Manual', 5, 680000, true, '{wagonr.jpg}'),
    ('swift', 'Maruti Suzuki Swift', 'Hatchback', 'Petrol', 'Manual', 5, 750000, true, '{swift1.jpg,swift2.jpg}'),
    ('eeco', 'Maruti Suzuki Eeco', 'Van', 'Petrol', 'Manual', 7, 620000, true, '{eeco.jpg}'),
    ('brezza', 'Maruti Suzuki Brezza', 'SUV', 'Petrol', 'Automatic', 5, 1100000, true, '{brezza1.jpg,brezza2.jpg}'),
    ('s-cross', 'Maruti Suzuki S-Cross', 'SUV', 'Petrol', 'Automatic', 5, 1150000, false, '{scross.jpg}'),
    ('grand-vitara', 'Maruti Suzuki Grand Vitara', 'SUV', 'Petrol', 'Automatic', 5, 1450000, true, '{grandvitara.jpg}'),
    ('victoris', 'Maruti Suzuki Victoris', 'SUV', 'Petrol', 'Automatic', 5, 1400000, false, '{victoris2.jpg,victoris1.jpg}')
ON CONFLICT (slug) DO NOTHING;
