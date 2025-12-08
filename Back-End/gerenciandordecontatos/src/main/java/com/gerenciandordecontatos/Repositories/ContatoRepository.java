package com.gerenciandordecontatos.Repositories;

import java.util.List;

import com.gerenciandordecontatos.Entities.Contato;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContatoRepository extends JpaRepository<Contato, Long> {
    List<Contato> findByNomeContainingIgnoreCase(String nome);
    boolean existsByTelefone(String telefone);
}