package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.example.demo.model.Student;

@RestController
@RequestMapping("/students")
public class StudentController {

    private List<Student> students = Arrays.asList(
            new Student(1L, "John Silva", "john@uni.edu", "IT"),
            new Student(2L, "Mary", "mary@uni.edu", "Engineering"));

    @GetMapping
    public List<Student> getStudents() {
        return students;
    }
}
