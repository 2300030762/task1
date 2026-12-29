package controller;

import exception.StudentNotFoundException;
import model.Student;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import repository.StudentRepository;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentControllerTest {

    @Mock
    StudentRepository repository;

    @InjectMocks
    StudentController controller;

    @Test
    void studentCreation() {
        Student s = new Student();
        when(repository.save(s)).thenReturn(s);
        assertSame(s, controller.add(s));
        verify(repository).save(s);
    }

    @Test
    void studentRetrieval() {
        Student s = new Student();
        when(repository.findAll()).thenReturn(List.of(s));
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        assertEquals(1, controller.getAll().size());
        assertSame(s, controller.getById(1L));
    }

    @Test
    void studentNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> controller.getById(99L));
    }

    @Test
    void studentDeletion() {
        when(repository.existsById(1L)).thenReturn(true);
        controller.delete(1L);
        verify(repository).deleteById(1L);
    }
}
