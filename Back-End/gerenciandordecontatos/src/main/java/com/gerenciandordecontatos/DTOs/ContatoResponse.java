package com.gerenciandordecontatos.DTOs;


import java.time.LocalDate;

// O que o back devolve para o front
public record ContatoResponse(
    Long id,
    String nome,
    String email,
    String telefone,
    String endereco,
    String cargo,
    LocalDate aniversario,
    Long grupoId,
    String nomeGrupo
) {}