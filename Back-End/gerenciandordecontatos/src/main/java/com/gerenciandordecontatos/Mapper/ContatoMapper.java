package com.gerenciandordecontatos.Mapper;

import com.gerenciandordecontatos.DTOs.ContatoRequest;
import com.gerenciandordecontatos.DTOs.ContatoResponse;
import com.gerenciandordecontatos.Entities.Contato;
import com.gerenciandordecontatos.Entities.Grupo;

public class ContatoMapper {

    
    public static ContatoResponse toDTO(Contato contato) {
        return new ContatoResponse(
            contato.getId(),
            contato.getNome(),
            contato.getEmail(),
            contato.getTelefone(),
            contato.getEndereco(),
            contato.getObservacao(),
            contato.getAniversario(),
            contato.getGrupo() != null ? contato.getGrupo().getId() : null,
            contato.getGrupo() != null ? contato.getGrupo().getNome() : "Sem Grupo"
        );
    }

    
    public static Contato toEntity(ContatoRequest request, Grupo grupo) {
        Contato contato = new Contato();
        contato.setNome(request.nome());
        contato.setEmail(request.email());
        contato.setTelefone(request.telefone());
        contato.setEndereco(request.endereco());
        contato.setObservacao(request.observacao());
        contato.setAniversario(request.aniversario());
        contato.setGrupo(grupo); 
        return contato;
    }
}