### Task 1: Add address field to Workshop entity

**Files:**
- Modify: `D:\example05\src\main\java\com\duchoa\example05\entity\Workshop.java`

- [ ] **Step 1: Add address field after instructor**

```java
    private String instructor;

    @NotBlank
    private String address;
```

- [ ] **Step 2: Run the app to verify**

Run: `mvn compile -f D:\example05\pom.xml`
Expected: BUILD SUCCESS
