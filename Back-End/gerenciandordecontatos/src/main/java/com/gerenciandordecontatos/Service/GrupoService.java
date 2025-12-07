package com.gerenciandordecontatos.Service;



import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gerenciandordecontatos.DTOs.GrupoRequest;
import com.gerenciandordecontatos.DTOs.GrupoResponse;
import com.gerenciandordecontatos.Entities.Grupo;
import com.gerenciandordecontatos.Mapper.GrupoMapper;
import com.gerenciandordecontatos.Repositories.GrupoRepository;

import java.util.List;

@Service
public class GrupoService {

    @Autowired
    private GrupoRepository repository;

    public List<GrupoResponse> getGrupos() {
        return repository.findAll()
                .stream()
                .map(GrupoMapper::toDTO)
                .toList();
    }

    public GrupoResponse getGrupoById(long id) {
        return repository.findById(id)
                .map(GrupoMapper::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Grupo não encontrado"));
    }

    public GrupoResponse saveGrupo(GrupoRequest request) {
        Grupo grupo = GrupoMapper.toEntity(request);
        Grupo savedGrupo = repository.save(grupo);
        return GrupoMapper.toDTO(savedGrupo);
    }

    public void updateGrupo(GrupoRequest request, long id) {
        Grupo aux = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Grupo não encontrado"));
        
        aux.setNome(request.nome());
        repository.save(aux);
    }

    public void deleteGrupoById(long id) {
        if (repository.existsById(id)) {

            repository.deleteById(id);
        } else {
            throw new EntityNotFoundException("Grupo não existe");
        }
    }
}