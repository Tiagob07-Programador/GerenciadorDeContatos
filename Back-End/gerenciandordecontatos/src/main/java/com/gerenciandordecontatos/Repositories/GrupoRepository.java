package com.gerenciandordecontatos.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gerenciandordecontatos.Entities.Grupo;

public interface GrupoRepository extends JpaRepository<Grupo, Long> {}
