CREATE TABLE IF NOT EXISTS items (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(255) UNIQUE NOT NULL,
    quantity        INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    cost_price      DECIMAL(10, 2) NOT NULL CHECK (cost_price >= 0),
    retail_price    DECIMAL(10, 2) NOT NULL CHECK (retail_price >= 0)
);

CREATE TABLE IF NOT EXISTS purchases (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    order_date      DATETIME DEFAULT CURRENT_TIMESTAMP,
    supplier_id     VARCHAR(255) NOT NULL,
    FOREIGN KEY     (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE IF NOT EXISTS suppliers (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(255) UNIQUE NOT NULL,
    email           VARCHAR(255),
    phone           VARCHAR(20),
    address         TEXT
);

CREATE TABLE IF NOT EXISTS sales (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    order_date      DATETIME DEFAULT CURRENT_TIMESTAMP,
    customer_id     VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(255) UNIQUE NOT NULL,
    email           VARCHAR(255),
    phone           VARCHAR(20),
    address         TEXT
);

CREATE TABLE IF NOT EXISTS item_purchases (
    item_id         INT,
    purchase_id     INT,
    quantity        INT NOT NULL CHECK (quantity >= 0),
    PRIMARY KEY     (item_id, purchase_id),
    FOREIGN KEY     (item_id) REFERENCES items(id),
    FOREIGN KEY     (purchase_id) REFERENCES purchases(id)
);

CREATE TABLE IF NOT EXISTS item_sales (
    item_id         INT,
    sale_id         INT,
    quantity        INT NOT NULL CHECK (quantity >= 0),
    PRIMARY KEY     (item_id, sale_id),
    FOREIGN KEY     (item_id) REFERENCES items(id),
    FOREIGN KEY     (sale_id) REFERENCES sales(id)
);

CREATE TABLE IF NOT EXISTS stock_adjustments (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    item_id         INT,
    reason          VARCHAR(255) NOT NULL,
    quantity        INT NOT NULL CHECK (quantity >= 0),
    adjustment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    remarks         TEXT NULL,
    FOREIGN KEY     (item_id) REFERENCES items(id)
);

