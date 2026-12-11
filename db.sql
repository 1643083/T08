DROP DATABASE IF EXISTS JAVAL;

CREATE DATABASE JAVAL;

USE JAVAL;

CREATE TABLE TRABAJADORES(
  idtrabajador    INT AUTO_INCREMENT PRIMARY KEY,
  dni             VARCHAR(8) NOT NULL UNIQUE,
  apellidos       VARCHAR(60) NOT NULL,
  nombres         VARCHAR(60) NOT NULL,
  genero          ENUM('M','F') NOT NULL,
  fechanac        DATE NOT NULL,
  tipocontrato    ENUM('DIRECTO','TERCERO') NOT NULL
);

CREATE TABLE PROCESOS(
  idproceso       INT AUTO_INCREMENT PRIMARY KEY,
  nombrecom       VARCHAR(60) NOT NULL,
  objetivo        VARCHAR(60) NOT NULL,
  periodo         VARCHAR(10) NOT NULL,
  fechacreacion   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  diahorainicio   DATETIME NOT NULL,
  diahorafin      DATETIME NOT NULL
);

CREATE TABLE CANDIDATOS(
  idcandidato     INT AUTO_INCREMENT PRIMARY KEY,
  idtrabajador    INT NOT NULL,
  idproceso       INT NOT NULL,
  slogan          VARCHAR(60) NOT NULL,
  CONSTRAINT fk_trab FOREIGN KEY (idtrabajador) REFERENCES TRABAJADORES(idtrabajador),
  CONSTRAINT fk_pro FOREIGN KEY (idproceso) REFERENCES PROCESOS(idproceso)
);

CREATE TABLE PROPUESTAS(
  idpropuesta     INT AUTO_INCREMENT PRIMARY KEY,
  idcandidato     INT NOT NULL,
  propuesta       VARCHAR(100) NOT NULL,
  CONSTRAINT fk_can FOREIGN KEY (idcandidato) REFERENCES CANDIDATOS(idcandidato)
);

CREATE TABLE VOTOS(
  idvoto          INT AUTO_INCREMENT PRIMARY KEY,
  idtrabajador    INT NOT NULL, -- quien vota
  idproceso       INT NOT NULL, -- a qué comité
  idcandidato     INT NOT NULL, -- por quién
  CONSTRAINT fk_trab2 FOREIGN KEY (idtrabajador) REFERENCES TRABAJADORES(idtrabajador),
  CONSTRAINT fk_pro2 FOREIGN KEY (idproceso) REFERENCES PROCESOS(idproceso),
  CONSTRAINT fk_can2 FOREIGN KEY (idcandidato) REFERENCES CANDIDATOS(idcandidato),
  UNIQUE (idtrabajador, idproceso) -- para aplicar este constraint
);