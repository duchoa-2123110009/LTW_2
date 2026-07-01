package com.duchoa.example05.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.duchoa.example05.entity.Role;

public interface RoleRepo extends JpaRepository<Role, Long> {
    Optional<Role> findByRoleName(String roleName);
}
