package model;
import jakarta.persistence.*;
@Entity
public class Marks {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long marksId;
    private Long studentId;
    private Long courseId;
    private int marks;
    public Marks() {}
    public Long getMarksId() { return marksId; }
    public void setMarksId(Long marksId) { this.marksId = marksId; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public int getMarks() { return marks; }
    public void setMarks(int marks) { this.marks = marks; }
}
