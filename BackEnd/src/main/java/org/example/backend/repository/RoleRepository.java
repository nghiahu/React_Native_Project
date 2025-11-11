package org.example.backend.repository;

import org.example.backend.model.entity.Role;
import org.example.backend.model.enums.RoleUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role,Long> {

    Role findRoleByRoleName(RoleUser roleName);
}
