USE JAVAL;

-- 1. TRABAJADORES

INSERT INTO TRABAJADORES (dni, apellidos, nombres, genero, fechanac, tipocontrato) VALUES
  ('71458231', 'Quispe Huamán', 'Luis Alberto', 'M', '1985-04-12', 'DIRECTO'),
  ('72845196', 'García Flores', 'María Fernanda', 'F', '1992-08-23', 'TERCERO'),
  ('45672183', 'Mamani Condori', 'José Antonio', 'M', '1978-11-05', 'DIRECTO'),
  ('73912584', 'Rojas Mendoza', 'Andrea Lucía', 'F', '1998-02-17', 'TERCERO'),
  ('68231475', 'Torres Vargas', 'Carlos Eduardo', 'M', '1982-06-30', 'DIRECTO'),
  ('70519342', 'Paredes Salazar', 'Diana Carolina', 'F', '1995-09-14', 'DIRECTO'),
  ('41856329', 'Chávez Ramírez', 'Miguel Ángel', 'M', '1974-12-08', 'TERCERO'),
  ('75184263', 'Vásquez Castillo', 'Daniela Sofía', 'F', '2001-03-21', 'DIRECTO'),
  ('69372518', 'Flores Navarro', 'Jorge Luis', 'M', '1989-07-16', 'TERCERO'),
  ('73461825', 'Gutiérrez Medina', 'Valeria Isabel', 'F', '1997-05-02', 'DIRECTO'),
  ('46283917', 'Huamán Soto', 'Pedro Manuel', 'M', '1972-10-19', 'TERCERO'),
  ('71629483', 'Espinoza León', 'Camila Alejandra', 'F', '2000-01-27', 'DIRECTO'),
  ('68513742', 'Cárdenas Silva', 'Renato Martín', 'M', '1987-03-11', 'DIRECTO'),
  ('74295168', 'Romero Aguilar', 'Paola Andrea', 'F', '1993-11-29', 'TERCERO'),
  ('49172836', 'Díaz Herrera', 'Ricardo Javier', 'M', '1976-08-07', 'DIRECTO'),
  ('72384619', 'Mendoza Cabrera', 'Gabriela Milagros', 'F', '1999-06-15', 'TERCERO'),
  ('67192543', 'Salas Ponce', 'Fernando Alonso', 'M', '1984-02-25', 'DIRECTO'),
  ('75831642', 'Reyes Campos', 'Natalia Beatriz', 'F', '2003-04-09', 'TERCERO'),
  ('43582719', 'Castro Valdez', 'Óscar Enrique', 'M', '1970-09-18', 'DIRECTO'),
  ('70964128', 'Vega Ríos', 'Patricia Elena', 'F', '1988-12-03', 'TERCERO'),
  ('69251837', 'Pérez Arias', 'Andrés Felipe', 'M', '1991-05-22', 'DIRECTO'),
  ('74628315', 'Luna Benavides', 'Claudia Marcela', 'F', '1980-07-13', 'TERCERO'),
  ('48193627', 'Sánchez Torres', 'Manuel Alejandro', 'M', '1975-01-31', 'DIRECTO'),
  ('71582934', 'Navarro Delgado', 'Rosa Milena', 'F', '1996-10-26', 'TERCERO'),
  ('63841275', 'Aguilar Ramos', 'Sebastián Nicolás', 'M', '2002-06-04', 'DIRECTO'),
  ('75419283', 'Cruz Fernández', 'Brenda Carolina', 'F', '1986-04-20', 'TERCERO'),
  ('42761598', 'Valdivia Morales', 'Héctor Raúl', 'M', '1979-09-09', 'DIRECTO'),
  ('73195826', 'Ramos Castañeda', 'Silvia Patricia', 'F', '1994-02-14', 'TERCERO'),
  ('69724381', 'León Pacheco', 'Diego Sebastián', 'M', '1990-12-17', 'DIRECTO'),
  ('76281549', 'Ortega Villanueva', 'Luciana Isabel', 'F', '2001-07-28', 'TERCERO');

-- 2. PROCESOS

INSERT INTO PROCESOS (nombrecom, objetivo, periodo, fechacreacion, diahorainicio, diahorafin) VALUES
  ('Bienestar y convivencia', 'impulsa la integración y cultura laboral sana', '2027-1', '2026-12-03 13:00:00', '2026-12-05 08:00:00', '2026-12-05 12:00:00'),
  ('Seguridad y salud laboral', 'prevención de riesgos y brigadas de emergencia', '2027-1', '2026-11-30 10:00:00', '2026-12-07 08:00:00', '2026-12-07 12:00:00'),
  ('Innovación y tecnología', 'automatización y mejoras de procesos', '2027-1', '2026-12-02 13:00:00', '2026-12-03 08:00:00', '2026-12-03 12:00:00');

-- 3. CANDIDATOS

INSERT INTO CANDIDATOS (idtrabajador, idproceso, slogan) VALUES
  (3,  1, 'Unidos somos un mejor equipo'),
  (8,  1, 'Un buen ambiente, mejor trabajo'),
  (14, 1, 'Cuerpo sano, mente en paz'),
  (5,  2, 'Prevenir hoy para no lamentar mañana'),
  (11, 2, 'Tu seguridad es nuestra prioridad'),
  (19, 2, 'Trabajo seguro, familia tranquila'),
  (25, 2, 'Cero accidentes, cero excusas'),
  (2,  3, 'Automatiza lo repetitivo, crea lo nuevo'),
  (9,  3, 'Ideas que mueven a la empresa'),
  (16, 3, 'Tecnología al servicio de las personas'),
  (22, 3, 'Menos papel, más eficiencia'),
  (28, 3, 'Innovar es mejorar cada día');

-- 4. PROPUESTAS

INSERT INTO PROPUESTAS (idcandidato, propuesta) VALUES
  (1,  'Talleres mensuales de integración entre áreas'),
  (1,  'Celebración trimestral de cumpleaños del personal'),
  (1,  'Buzón de ideas para mejorar la convivencia'),
  (2,  'Espacios de descanso y pausas activas'),
  (2,  'Mediación para resolver conflictos entre compañeros'),
  (2,  'Reconocimiento mensual al mejor compañero'),
  (3,  'Jornadas de salud mental y manejo del estrés'),
  (3,  'Clases de yoga y estiramientos'),
  (3,  'Campaña de alimentación saludable en el comedor'),
  (4,  'Simulacros de evacuación cada dos meses'),
  (4,  'Capacitación anual obligatoria en prevención de riesgos'),
  (4,  'Señalización renovada en todas las áreas'),
  (5,  'Revisión semanal de equipos de protección personal'),
  (5,  'Brigadas de primeros auxilios por piso'),
  (5,  'Canal anónimo para reportar incidentes'),
  (6,  'Chequeos médicos ocupacionales gratuitos'),
  (6,  'Pausas ergonómicas en puestos de oficina'),
  (6,  'Seguro de salud ampliado para familiares'),
  (7,  'Auditorías mensuales de seguridad en planta'),
  (7,  'Plan de emergencia actualizado y difundido'),
  (7,  'Premios para las áreas sin accidentes'),
  (8,  'Automatizar reportes con herramientas de bajo código'),
  (8,  'Capacitación en Excel avanzado y Power BI'),
  (8,  'Reducir las tareas manuales repetitivas'),
  (9,  'Concurso interno de ideas de mejora'),
  (9,  'Laboratorio de innovación abierto al personal'),
  (9,  'Presupuesto anual para proyectos piloto'),
  (10, 'Soporte técnico más rápido con sistema de tickets'),
  (10, 'Renovación gradual de equipos de cómputo'),
  (10, 'Cursos de ciberseguridad para todo el personal'),
  (11, 'Digitalizar formularios y documentos internos'),
  (11, 'Firma electrónica en trámites administrativos'),
  (11, 'Intranet con acceso a todos los servicios'),
  (12, 'Mentoría entre áreas para compartir buenas prácticas'),
  (12, 'Medir y publicar las mejoras de cada proceso'),
  (12, 'Alianzas con institutos para practicantes en tecnología');

-- 5. VOTOS

INSERT INTO VOTOS (idtrabajador, idproceso, idcandidato) VALUES
  (1,3,8),(4,3,8),(6,3,9),(7,3,9),(10,3,9),(12,3,10),(13,3,11),(15,3,11),(17,3,12),(18,3,9),
  (1,1,1),(2,1,2),(4,1,2),(6,1,3),(7,1,2),(9,1,1),
  (1,2,4),(2,2,5),(3,2,6),(4,2,4);

-- PRUEBA
SELECT idcandidato, COUNT(*) AS total
FROM PROPUESTAS
GROUP BY idcandidato
HAVING COUNT(*) < 3;