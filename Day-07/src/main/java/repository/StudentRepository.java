package repository;

import model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // Exercise 2 - Custom methods
    List<Student> findByDepartment(String department);
    List<Student> findByStudentName(String studentName);
    List<Student> findByMarksGreaterThan(int marks);
    Page<Student> findByDepartment(String department, Pageable pageable);
}
