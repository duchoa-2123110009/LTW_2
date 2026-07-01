### Task 3: Add address mapping in WorkshopServiceImpl

**Files:**
- Modify: `D:\example05\src\main\java\com\duchoa\example05\service\impl\WorkshopServiceImpl.java`

- [ ] **Step 1: Add dto.setAddress in getAllWorkshops() manual mapping**

After line 121 (`dto.setInstructor(workshop.getInstructor());`):

```java
                    dto.setInstructor(workshop.getInstructor());
                    dto.setAddress(workshop.getAddress());
```

- [ ] **Step 2: Run the app to verify**

Run: `mvn compile -f D:\example05\pom.xml`
Expected: BUILD SUCCESS
