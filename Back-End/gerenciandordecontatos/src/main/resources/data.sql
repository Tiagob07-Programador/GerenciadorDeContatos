
INSERT INTO grupo (id, nome) VALUES (1, 'Família');
INSERT INTO grupo (id, nome) VALUES (2, 'Trabalho');
INSERT INTO grupo (id, nome) VALUES (3, 'Amigos');
INSERT INTO grupo (id, nome) VALUES (4, 'Faculdade');
ALTER TABLE grupo ALTER COLUMN id RESTART WITH 5;

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Glauco Todesco', '(15) 99999-1111', 'glauco@email.com', 'Rua da fatec, 123', '2005-08-20', 'Engenheiro', 1);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Tiago Da Silva', '(15) 98888-2222', 'tiagods@email.com', 'Av. Elias Maluf, 1000', '2000-03-20', 'Gerente', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Diego Leao', '(15) 97777-3333', 'diego@email.com', 'Rua Wanel , 45', '2005-11-20', 'Designer', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('André Luis', '(15) 96666-4444', 'andre@email.com', 'Av. Sorocaba, 200', '2005-05-05', 'Estudante', 4);