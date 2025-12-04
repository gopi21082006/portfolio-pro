package com.portfoliopro.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import java.util.Map;

public class PortfolioData {
    
    @NotBlank(message = "Full name is required")
    private String fullName;
    
    @NotBlank(message = "Job title is required")
    private String jobTitle;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;
    
    private String phone;
    
    @NotBlank(message = "Bio is required")
    private String bio;
    
    private String location;
    private String website;
    private String linkedin;
    private String github;
    private String twitter;
    private String dribbble;
    
    private List<String> skills;
    private List<Map<String, Object>> experience;
    private List<Map<String, Object>> education;
    private List<Map<String, Object>> projects;
    
    // Constructors
    public PortfolioData() {}
    
    // Getters and Setters
    public String getFullName() {
        return fullName;
    }
    
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
    
    public String getJobTitle() {
        return jobTitle;
    }
    
    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPhone() {
        return phone;
    }
    
    public void setPhone(String phone) {
        this.phone = phone;
    }
    
    public String getBio() {
        return bio;
    }
    
    public void setBio(String bio) {
        this.bio = bio;
    }
    
    public String getLocation() {
        return location;
    }
    
    public void setLocation(String location) {
        this.location = location;
    }
    
    public String getWebsite() {
        return website;
    }
    
    public void setWebsite(String website) {
        this.website = website;
    }
    
    public String getLinkedin() {
        return linkedin;
    }
    
    public void setLinkedin(String linkedin) {
        this.linkedin = linkedin;
    }
    
    public String getGithub() {
        return github;
    }
    
    public void setGithub(String github) {
        this.github = github;
    }
    
    public String getTwitter() {
        return twitter;
    }
    
    public void setTwitter(String twitter) {
        this.twitter = twitter;
    }
    
    public String getDribbble() {
        return dribbble;
    }
    
    public void setDribbble(String dribbble) {
        this.dribbble = dribbble;
    }
    
    public List<String> getSkills() {
        return skills;
    }
    
    public void setSkills(List<String> skills) {
        this.skills = skills;
    }
    
    public List<Map<String, Object>> getExperience() {
        return experience;
    }
    
    public void setExperience(List<Map<String, Object>> experience) {
        this.experience = experience;
    }
    
    public List<Map<String, Object>> getEducation() {
        return education;
    }
    
    public void setEducation(List<Map<String, Object>> education) {
        this.education = education;
    }
    
    public List<Map<String, Object>> getProjects() {
        return projects;
    }
    
    public void setProjects(List<Map<String, Object>> projects) {
        this.projects = projects;
    }
    
    // Helper method to convert to Map for Firestore
    public Map<String, Object> toMap() {
        return Map.of(
            "fullName", this.fullName,
            "jobTitle", this.jobTitle,
            "email", this.email,
            "phone", this.phone,
            "bio", this.bio,
            "location", this.location,
            "website", this.website,
            "linkedin", this.linkedin,
            "github", this.github,
            "twitter", this.twitter,
            "dribbble", this.dribbble,
            "skills", this.skills,
            "experience", this.experience,
            "education", this.education,
            "projects", this.projects
        );
    }
}