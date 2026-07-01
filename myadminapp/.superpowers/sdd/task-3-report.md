# Task 3 Report: Add address mapping in WorkshopServiceImpl

## Status: ✅ Complete

### Changes Made
- **File:** `D:\example05\src\main\java\com\duchoa\example05\service\impl\WorkshopServiceImpl.java`
- **Change:** Added `dto.setAddress(workshop.getAddress());` after `dto.setInstructor(workshop.getInstructor());` in the `getAllWorkshops()` manual mapping block (line 122)

### Verification
- `mvn compile -f D:\example05\pom.xml` — **BUILD SUCCESS** (exit code 0)
