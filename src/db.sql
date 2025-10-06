CREATE DATABASE bookDB;

CREATE TABLE book(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(20),
    description VARCHAR(255)
);

INSERT INTO book
(name, description)
VALUES
("DSA", "This is a important book.");

SELECT * FROM book;

SELECT * FROM book WHERE id=1;

DELETE FROM book WHERE id=4;

UPDATE book SET
name="Data Structures & Algorithms",
description="Very very very important."
WHERE id=1;