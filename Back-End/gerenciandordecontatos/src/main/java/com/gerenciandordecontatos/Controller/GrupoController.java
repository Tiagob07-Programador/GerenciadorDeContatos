package com.gerenciandordecontatos.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gerenciandordecontatos.DTOs.GrupoRequest;
import com.gerenciandordecontatos.DTOs.GrupoResponse;
import com.gerenciandordecontatos.Service.GrupoService;

import java.util.List;

@RestController
@RequestMapping("grupos")
@CrossOrigin
public class GrupoController {

    @Autowired
    private GrupoService service;

    @GetMapping
    public ResponseEntity<List<GrupoResponse>> listar() {
        return ResponseEntity.ok(service.getGrupos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GrupoResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(service.getGrupoById(id));
    }

    @PostMapping
    public ResponseEntity<GrupoResponse> criar(@RequestBody GrupoRequest request) {
        var novoGrupo = service.saveGrupo(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoGrupo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> atualizar(@PathVariable Long id, @RequestBody GrupoRequest request) {
        service.updateGrupo(request, id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarGrupo(@PathVariable Long id) {
        service.deleteGrupoById(id);
        return ResponseEntity.noContent().build();
    }
}