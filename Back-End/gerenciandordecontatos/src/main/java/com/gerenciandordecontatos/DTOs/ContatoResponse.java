package com.gerenciandordecontatos.DTOs;


import java.time.LocalDate;


public record ContatoResponse(
    Long id,
    String nome,
    String email,
    String telefone,
    String endereco,
    String observacao,
    LocalDate aniversario,
    Long grupoId,
    String nomeGrupo
) {}