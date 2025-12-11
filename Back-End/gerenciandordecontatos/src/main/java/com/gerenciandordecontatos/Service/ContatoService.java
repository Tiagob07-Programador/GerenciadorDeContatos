package com.gerenciandordecontatos.Service;


import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gerenciandordecontatos.DTOs.ContatoRequest;
import com.gerenciandordecontatos.DTOs.ContatoResponse;
import com.gerenciandordecontatos.Entities.Contato;
import com.gerenciandordecontatos.Entities.Grupo;
import com.gerenciandordecontatos.Mapper.ContatoMapper;
import com.gerenciandordecontatos.Repositories.ContatoRepository;
import com.gerenciandordecontatos.Repositories.GrupoRepository;

import java.util.List;

@Service
public class ContatoService {

    @Autowired
    private ContatoRepository repository;

    @Autowired
    private GrupoRepository grupoRepository;

    
    public List<ContatoResponse> getContatos() {
        return repository.findAll()
                .stream()
                .map(ContatoMapper::toDTO)
                .toList();
    }

    public ContatoResponse getContatoById(long id) {
        return repository.findById(id)
                .map(ContatoMapper::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Contato não cadastrado"));
    }

   
    public void deleteContatoById(long id) {
        if (repository.existsById(id))
            repository.deleteById(id);
        else
            throw new EntityNotFoundException("Contato não existe");
    }

    
    public ContatoResponse saveContato(ContatoRequest request) {
       
        Grupo grupo = grupoRepository.findById(request.grupoId())
                .orElseThrow(() -> new EntityNotFoundException("Grupo não encontrado"));

        Contato contato = ContatoMapper.toEntity(request, grupo);
        Contato savedContato = repository.save(contato);
        
        return ContatoMapper.toDTO(savedContato);
    }


    public void updateContato(ContatoRequest request, long id) {
        Contato aux = repository.getReferenceById(id);
        
        
        aux.setNome(request.nome());
        aux.setEmail(request.email());
        aux.setTelefone(request.telefone());
        aux.setEndereco(request.endereco());
        aux.setObservacao(request.observacao());
        aux.setAniversario(request.aniversario());

        
        if (!aux.getGrupo().getId().equals(request.grupoId())) {
             Grupo novoGrupo = grupoRepository.findById(request.grupoId())
                 .orElseThrow(() -> new EntityNotFoundException("Grupo novo não encontrado"));
             aux.setGrupo(novoGrupo);
        }

        repository.save(aux);
    }
}