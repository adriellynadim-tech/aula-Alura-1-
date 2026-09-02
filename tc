-- ==========================================
-- BANCO DE DADOS - MEDSCAN
-- TOMOGRAFIA COMPUTADORIZADA
-- ==========================================


CREATE DATABASE medscan;

USE medscan;


-- ==========================================
-- TABELA DE PACIENTES
-- ==========================================

CREATE TABLE pacientes (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nome VARCHAR(150) NOT NULL,

    cpf VARCHAR(14) NOT NULL UNIQUE,

    email VARCHAR(150),

    telefone VARCHAR(20),

    data_nascimento DATE,

    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- ==========================================
-- TABELA DE EXAMES
-- ==========================================

CREATE TABLE exames (

    id INT AUTO_INCREMENT PRIMARY KEY,

    nome VARCHAR(100) NOT NULL,

    descricao TEXT,

    ativo BOOLEAN DEFAULT TRUE

);


-- ==========================================
-- TABELA DE AGENDAMENTOS
-- ==========================================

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


-- ==========================================
-- EXAMES INICIAIS
-- ==========================================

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


-- ==========================================
-- CONSULTAR EXAMES
-- ==========================================

SELECT *
FROM exames;


-- ==========================================
-- CONSULTAR PACIENTES
-- ==========================================

SELECT *
FROM pacientes;


-- ==========================================
-- CONSULTAR AGENDAMENTOS
-- ==========================================

SELECT
    agendamentos.id,
    pacientes.nome AS paciente,
    exames.nome AS exame,
    agendamentos.data_exame,
    agendamentos.horario,
    agendamentos.status

FROM agendamentos

INNER JOIN pacientes
    ON agendamentos.paciente_id = pacientes.id

INNER JOIN exames
    ON agendamentos.exame_id = exames.id;