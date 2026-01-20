package project2.ems.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import project2.ems.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
}
