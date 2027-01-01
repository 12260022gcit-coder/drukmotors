-- Vehicle information. ALL prices, colours and specifications are SAMPLE values.
CREATE TABLE IF NOT EXISTS vehicle_specs (
    slug         TEXT PRIMARY KEY,
    model        TEXT NOT NULL,
    manufacturer TEXT NOT NULL,
    year         SMALLINT NOT NULL,
    body         TEXT NOT NULL,
    seats        SMALLINT NOT NULL,
    price        NUMERIC(12,2) NOT NULL,
    images       TEXT[] NOT NULL,
    exterior     TEXT[] NOT NULL,
    interior     TEXT[] NOT NULL,
    features     TEXT[] NOT NULL,
    horsepower   TEXT NOT NULL,
    torque       TEXT NOT NULL,
    transmission TEXT NOT NULL,
    drivetrain   TEXT NOT NULL,
    fuel_economy TEXT NOT NULL,
    towing       TEXT NOT NULL,
    length       TEXT NOT NULL,
    width        TEXT NOT NULL,
    height       TEXT NOT NULL,
    wheelbase    TEXT NOT NULL,
    clearance    TEXT NOT NULL,
    weight       TEXT NOT NULL
);

INSERT INTO vehicle_specs VALUES
('alto-800','Alto 800','Maruti Suzuki',2026,'Hatchback',5,450000,'{alto800.jpg}','{Red,White,Silver}','{Black,Grey}','{"Air conditioning","Dual airbags","Rear parking sensors"}','47 hp','69 Nm','5-speed manual','Front-wheel drive','22 km/l','Not rated','3,445 mm','1,515 mm','1,475 mm','2,360 mm','160 mm','750 kg'),
('alto-k10','Alto K10','Maruti Suzuki',2026,'Hatchback',5,520000,'{altok10.jpg}','{Silver,Red,White}','{Black,Grey}','{"Touchscreen","Dual airbags","Rear parking sensors"}','66 hp','89 Nm','5-speed manual','Front-wheel drive','24 km/l','Not rated','3,530 mm','1,490 mm','1,520 mm','2,380 mm','165 mm','780 kg'),
('celerio','Celerio','Maruti Suzuki',2026,'Hatchback',5,650000,'{celerio1.jpg,celerio2.jpg,celerio3.jpg}','{Red,Blue,White}','{Black}','{"Touchscreen","Push-button start","Dual airbags"}','66 hp','89 Nm','Automatic','Front-wheel drive','25 km/l','Not rated','3,695 mm','1,655 mm','1,555 mm','2,435 mm','170 mm','830 kg'),
('wagon-r','Wagon R','Maruti Suzuki',2026,'Hatchback',5,680000,'{wagonr.jpg}','{Red,White,Grey}','{Beige,Black}','{"Touchscreen","Rear parking camera","Dual airbags"}','66 hp','89 Nm','5-speed manual','Front-wheel drive','23 km/l','Not rated','3,655 mm','1,620 mm','1,675 mm','2,435 mm','170 mm','840 kg'),
('swift','Swift','Maruti Suzuki',2026,'Hatchback',5,750000,'{swift1.jpg,swift2.jpg}','{Red,White,Blue}','{Black}','{"Touchscreen","Alloy wheels","Cruise control"}','80 hp','112 Nm','5-speed manual','Front-wheel drive','24 km/l','Not rated','3,860 mm','1,735 mm','1,520 mm','2,450 mm','163 mm','920 kg'),
('eeco','Eeco','Maruti Suzuki',2026,'Van',7,620000,'{eeco.jpg}','{Silver,White}','{Grey}','{"Sliding doors","Driver airbag","Large cargo space"}','80 hp','104 Nm','5-speed manual','Rear-wheel drive','19 km/l','Not rated','3,675 mm','1,475 mm','1,825 mm','2,350 mm','160 mm','940 kg'),
('brezza','Brezza','Maruti Suzuki',2026,'Compact SUV',5,1100000,'{brezza1.jpg,brezza2.jpg}','{White,Black,Blue}','{Black,Brown}','{"Sunroof","360-degree camera","Six airbags"}','101 hp','137 Nm','Automatic','Front-wheel drive','19 km/l','Not rated','3,995 mm','1,790 mm','1,685 mm','2,500 mm','198 mm','1,180 kg'),
('s-cross','S-Cross','Maruti Suzuki',2026,'Crossover',5,1150000,'{scross.jpg}','{Blue,White,Grey}','{Black}','{"Cruise control","Touchscreen","Automatic climate control"}','103 hp','138 Nm','Automatic','Front-wheel drive','18 km/l','Not rated','4,300 mm','1,785 mm','1,595 mm','2,600 mm','180 mm','1,170 kg'),
('grand-vitara','Grand Vitara','Maruti Suzuki',2026,'SUV',5,1450000,'{grandvitara.jpg}','{"Dark Blue",White,Black}','{Black,Brown}','{"Panoramic sunroof","360-degree camera","Six airbags"}','101 hp','137 Nm','Automatic','All-wheel drive','20 km/l','Not rated','4,345 mm','1,795 mm','1,645 mm','2,600 mm','210 mm','1,290 kg'),
('victoris','Victoris','Maruti Suzuki',2026,'SUV',5,1400000,'{victoris2.jpg,victoris1.jpg}','{Blue,Black,White}','{Black,Ivory}','{"Panoramic sunroof","Large touchscreen","Six airbags"}','101 hp','139 Nm','Automatic','Front-wheel drive','21 km/l','Not rated','4,360 mm','1,795 mm','1,655 mm','2,600 mm','210 mm','1,260 kg')
ON CONFLICT (slug) DO NOTHING;
