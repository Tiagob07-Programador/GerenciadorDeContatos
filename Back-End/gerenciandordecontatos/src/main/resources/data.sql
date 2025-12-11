
INSERT INTO grupo (id, nome, descricao) VALUES (1, 'Família', 'Contatos de Familiares');
INSERT INTO grupo (id, nome, descricao) VALUES (2, 'Trabalho', 'Contatos Profissionais');
INSERT INTO grupo (id, nome, descricao) VALUES (3, 'Amigos', 'Contatos de Amigos');
INSERT INTO grupo (id, nome, descricao) VALUES (4, 'Faculdade', 'Contatos da Faculdade');
ALTER TABLE grupo ALTER COLUMN id RESTART WITH 5;

INSERT INTO contato (nome, telefone, email, endereco, aniversario, observacao, grupo_id) 
VALUES ('Glauco Todesco', '(15) 99999-1111', 'glauco@email.com', 'Rua da fatec, 123', '2005-08-20', 'Tio', 1);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, observacao, grupo_id) 
VALUES ('Tiago Da Silva', '(15) 98888-2222', 'tiagods@email.com', 'Av. Elias Maluf, 1000', '2000-03-20', 'Dono Da Empresa', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, observacao, grupo_id) 
VALUES ('Diego Leao', '(15) 97777-3333', 'diego@email.com', 'Rua Wanel , 45', '2005-11-20', 'Chefe', 2);

INSERT INTO contato (nome, telefone, email, endereco, aniversario, observacao, grupo_id) 
VALUES ('André Luis', '(15) 96666-4444', 'andre@email.com', 'Av. Sorocaba, 200', '2005-05-05', 'Parceiro de Trabalho', 4);