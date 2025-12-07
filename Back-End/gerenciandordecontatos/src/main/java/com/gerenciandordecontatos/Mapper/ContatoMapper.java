package com.gerenciandordecontatos.Mapper;

import com.gerenciandordecontatos.DTOs.ContatoRequest;
import com.gerenciandordecontatos.DTOs.ContatoResponse;
import com.gerenciandordecontatos.Entities.Contato;
import com.gerenciandordecontatos.Entities.Grupo;

public class ContatoMapper {

    // Converte Entidade -> Response (Para devolver pro Front)
    public static ContatoResponse toDTO(Contato contato) {
        return new ContatoResponse(
            contato.getId(),
            contato.getNome(),
            contato.getEmail(),
            contato.getTelefone(),
            contato.getEndereco(),
            contato.getCargo(),
            contato.getAniversario(),
            contato.getGrupo() != null ? contato.getGrupo().getId() : null,
            contato.getGrupo() != null ? contato.getGrupo().getNome() : "Sem Grupo"
        );
    }

    // Converte Request -> Entidade (Para salvar no Banco)
    public static Contato toEntity(ContatoRequest request, Grupo grupo) {
        Contato contato = new Contato();
        contato.setNome(request.nome());
        contato.setEmail(request.email());
        contato.setTelefone(request.telefone());
        contato.setEndereco(request.endereco());
        contato.setCargo(request.cargo());
        contato.setAniversario(request.aniversario());
        contato.setGrupo(grupo); // Setamos o objeto Grupo aqui
        return contato;
    }
}