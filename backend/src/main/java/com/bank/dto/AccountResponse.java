package com.bank.dto;

public class AccountResponse {

    private Integer id;
    private Long accno;
    private String fullName;
    private String dob;
    private String email;
    private String contact;
    private int age;
    private String gender;
    private String accountType;
    private Double balance;
    private String accountStatus;

    public AccountResponse() {
    }

    public AccountResponse(
            Integer id,
            Long accno,
            String fullName,
            String dob,
            String email,
            String contact,
            int age,
            String gender,
            String accountType,
            Double balance,
            String accountStatus) {

        this.id = id;
        this.accno = accno;
        this.fullName = fullName;
        this.dob = dob;
        this.email = email;
        this.contact = contact;
        this.age = age;
        this.gender = gender;
        this.accountType = accountType;
        this.balance = balance;
        this.accountStatus = accountStatus;
    }

    public Integer getId() { return id; }
    public Long getAccno() { return accno; }
    public String getFullName() { return fullName; }
    public String getDob() { return dob; }
    public String getEmail() { return email; }
    public String getContact() { return contact; }
    public int getAge() { return age; }
    public String getGender() { return gender; }
    public String getAccountType() { return accountType; }
    public Double getBalance() { return balance; }
    public String getAccountStatus() { return accountStatus; }
}
