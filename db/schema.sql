CREATE TABLE IF NOT EXISTS inventory_catalog (
  id varchar(30) PRIMARY KEY, name varchar(100) NOT NULL, category varchar(30) NOT NULL,
  location varchar(30) NOT NULL, quantity integer NOT NULL CHECK (quantity >= 0),
  minimum integer NOT NULL CHECK(minimum >= 0), cost numeric(12,2) NOT NULL CHECK(cost >= 0),
  unit varchar(20) NOT NULL
);
