package com.gerenciandordecontatos.DTOs;

import java.time.LocalDate;


public record ContatoRequest(
    String nome,
    String email,
    String telefone,
    String endereco,
    String cargo,
    LocalDate aniversario,
    Long grupoId 
) {}