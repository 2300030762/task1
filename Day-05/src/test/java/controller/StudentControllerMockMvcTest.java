package controller;

import model.Student;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import repository.StudentRepository;

import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class StudentControllerMockMvcTest {

    MockMvc mockMvc;
    StudentRepository repository;

    @BeforeEach
    void setup() {
        repository = mock(StudentRepository.class);
        mockMvc = MockMvcBuilders.standaloneSetup(new StudentController(repository)).build();
    }

    @Test
    void getAllStudents() throws Exception {
        when(repository.findAll()).thenReturn(List.of(new Student()));
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void getStudentById() throws Exception {
        when(repository.findById(1L)).thenReturn(Optional.of(new Student()));
        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk());
    }

    @Test
    void deleteStudent() throws Exception {
        when(repository.existsById(1L)).thenReturn(true);
        mockMvc.perform(delete("/students/1"))
                .andExpect(status().isOk());
        verify(repository).deleteById(1L);
    }
}
