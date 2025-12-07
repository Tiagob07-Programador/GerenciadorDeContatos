package com.gerenciandordecontatos.Mapper;

import com.gerenciandordecontatos.DTOs.GrupoRequest;
import com.gerenciandordecontatos.DTOs.GrupoResponse;
import com.gerenciandordecontatos.Entities.Grupo;

public class GrupoMapper {

    public static GrupoResponse toDTO(Grupo grupo) {
        return new GrupoResponse(grupo.getId(), grupo.getNome());
    }

    public static Grupo toEntity(GrupoRequest request) {
        Grupo grupo = new Grupo();
        grupo.setNome(request.nome());
        return grupo;
    }
}