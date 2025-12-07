package com.gerenciandordecontatos.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.gerenciandordecontatos.Entities.Contato;
import com.gerenciandordecontatos.Repositories.ContatoRepository;


import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("contatos")
@CrossOrigin
public class ContatoController {
    @Autowired 
    private ContatoRepository contatoRepository;
   

    @GetMapping()
    public List<Contato> listarContatos(@RequestParam(required = false) String nome) {
        if (nome != null) {
            return contatoRepository.findByNomeContainingIgnoreCase(nome);
        } else {
            return contatoRepository.findAll();
        }
    }

     @GetMapping("/{id}")
    public ResponseEntity<Contato> buscarPorId(@PathVariable Long id) {
        return contatoRepository.findById(id)
                .map(contato -> ResponseEntity.ok().body(contato))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping()
    public Contato criarContato(@RequestBody Contato contato) {
        return contatoRepository.save(contato);
    }
   @PutMapping("/{id}") 
    public ResponseEntity<Contato> atualizarContato(@PathVariable Long id, @RequestBody Contato contatoAtualizado) {
        if (!contatoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        contatoAtualizado.setId(id);
        Contato salvo = contatoRepository.save(contatoAtualizado);
        
        return ResponseEntity.ok(salvo);
    }
     @DeleteMapping("/{id}") 
    public ResponseEntity<Void> deletarContato(@PathVariable Long id) {
        if (!contatoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        contatoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}