package com.gerenciandordecontatos.Controller;

import org.springframework.web.bind.annotation.*;
import com.gerenciandordecontatos.Entities.Grupo;
import com.gerenciandordecontatos.Repositories.GrupoRepository;

import java.util.List;

@RestController
@RequestMapping("/grupos")
@CrossOrigin(origins = "http://localhost:4200")
public class GrupoController {

    private final GrupoRepository grupoRepository;

    public GrupoController(GrupoRepository grupoRepository) {
        this.grupoRepository = grupoRepository;
    }

    // ✅ BUSCAR POR ID
    @GetMapping("/{id}")
    public Grupo buscarPorId(@PathVariable Long id) {
        return grupoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Grupo não encontrado"));
    }

    // ✅ LISTAR TODOS
    @GetMapping
    public List<Grupo> listar() {
        return grupoRepository.findAll();
    }

    // ✅ CRIAR (POST SEM ID)
    @PostMapping
    public Grupo criar(@RequestBody Grupo grupo) {
        return grupoRepository.save(grupo);
    }

    // ✅ ATUALIZAR (PUT COM ID)
    @PutMapping("/{id}")
    public Grupo atualizar(@PathVariable Long id, @RequestBody Grupo grupo) {
        grupo.setId(id);
        return grupoRepository.save(grupo);
    }

    // ✅ DELETAR
    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        grupoRepository.deleteById(id);
    }
}
