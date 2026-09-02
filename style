-- =========================================
-- BANCO DE DADOS MEDSCAN
-- TOMOGRAFIA COMPUTADORIZADA
-- =========================================

CREATE DATABASE medscan;

USE medscan;


-- =========================================
-- PACIENTES
-- =========================================

CREATE TABLE pacientes (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nome VARCHAR(150) NOT NULL,

    cpf VARCHAR(14) NOT NULL UNIQUE,

    email VARCHAR(150),

    telefone VARCHAR(20),

    data_nascimento DATE,

    criado_em TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);


-- =========================================
-- EXAMES
-- =========================================

CREATE TABLE exames (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nome VARCHAR(100) NOT NULL,

    descricao TEXT,

    ativo BOOLEAN DEFAULT TRUE
);


-- =========================================
-- AGENDAMENTOS
-- =========================================

CREATE TABLE agendamentos (

    id INT AUTO_INCREMENT PRIMARY KEY,

    paciente_id INT NOT NULL,

    exame_id INT NOT NULL,

    data_exame DATE NOT NULL,

    horario TIME NOT NULL,

    status VARCHAR(30)
        DEFAULT 'Agendado',

    observacoes TEXT,

    criado_em TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (paciente_id)
        REFERENCES pacientes(id),

    FOREIGN KEY (exame_id)
        REFERENCES exames(id)

);


-- =========================================
-- CADASTRO DOS EXAMES
-- =========================================

INSERT INTO exames
(nome, descricao)
VALUES

(
    'TC de Crânio',
    'Tomografia computadorizada da região craniana.'
),

(
    'TC de Tórax',
    'Tomografia computadorizada da região torácica.'
),

(
    'TC de Abdômen',
    'Tomografia computadorizada da região abdominal.'
),

(
    'TC de Coluna',
    'Tomografia computadorizada da coluna vertebral.'
);


-- =========================================
-- EXEMPLO DE PACIENTE
-- =========================================

INSERT INTO pacientes
(nome, cpf, email, telefone)
VALUES
(
    'Paciente Teste',
    '000.000.000-00',
    'teste@email.com',
    '(00) 00000-0000'
);


-- =========================================
-- CONSULTAR EXAMES
-- =========================================

SELECT *
FROM exames;


-- =========================================
-- CONSULTAR PACIENTES
-- =========================================

SELECT *
FROM pacientes;


-- =========================================
-- CONSULTAR AGENDAMENTOS
-- =========================================

SELECT

    a.id,

    p.nome AS paciente,

    e.nome AS exame,

    a.data_exame,

    a.horario,

    a.status

FROM agendamentos a

INNER JOIN pacientes p
    ON a.paciente_id = p.id

INNER JOIN exames e
    ON a.exame_id = e.id;