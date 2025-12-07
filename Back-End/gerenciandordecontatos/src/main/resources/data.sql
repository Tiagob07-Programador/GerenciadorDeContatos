-- GRUPOS
INSERT INTO grupo (id, nome) VALUES (1, 'Família');
INSERT INTO grupo (id, nome) VALUES (2, 'Trabalho');
INSERT INTO grupo (id, nome) VALUES (3, 'Amigos');
INSERT INTO grupo (id, nome) VALUES (4, 'Faculdade');

-- CONTATOS
-- Note: Usando 'aniversario' e 'grupo_id' para bater com o seu Java
INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('João da Silva', '(11) 99999-1111', 'joao@email.com', 'Rua das Flores, 123', '2005-08-20', 'Engenheiro', 1);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Maria Oliveira', '(11) 98888-2222', 'maria@empresa.com', 'Av. Paulista, 1000', '2000-03-20', 'Gerente', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Carlos Pereira', '(11) 97777-3333', 'carlos@gmail.com', 'Rua do Sol, 45', '2005-11-20', 'Designer', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, cargo, grupo_id) 
VALUES ('Ana Souza', '(11) 96666-4444', 'ana@faculdade.com', 'Av. Nações, 200', '2005-05-05', 'Estudante', 4);