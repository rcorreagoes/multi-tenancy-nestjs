-- Executado só na primeira inicialização do volume, no banco "tenant".
CREATE DATABASE acme;
CREATE DATABASE globex;

CREATE TABLE "tenant" (
  "host" varchar(255) PRIMARY KEY,
  "name" varchar(63) NOT NULL UNIQUE
);
INSERT INTO "tenant" ("host", "name") VALUES
  ('acme.local', 'acme'),
  ('globex.local', 'globex');

\connect acme
CREATE TABLE "user" (
  "id" serial PRIMARY KEY,
  "name" varchar(50) NOT NULL,
  "password" varchar(200)
);
INSERT INTO "user" ("name", "password") VALUES
  ('Ana (Acme)', 'valor-de-exemplo'),
  ('Bruno (Acme)', 'valor-de-exemplo');

\connect globex
CREATE TABLE "user" (
  "id" serial PRIMARY KEY,
  "name" varchar(50) NOT NULL,
  "password" varchar(200)
);
INSERT INTO "user" ("name", "password") VALUES
  ('Carla (Globex)', 'valor-de-exemplo');
