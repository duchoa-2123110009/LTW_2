# Task 1 Report: Add address field to Workshop entity

## Steps Completed

### Step 1: Add address field after instructor
- Modified `D:\example05\src\main\java\com\duchoa\example05\entity\Workshop.java`
- Added `@NotBlank private String address;` after the `instructor` field

### Step 2: Verify compilation
- Ran `mvn compile -f D:\example05\pom.xml` → Exit code 0
- Confirmed `Workshop.class` generated at `target/classes/com/duchoa/example05/entity/Workshop.class`

## Result
**Status:** DONE
**Build:** mvn compile: BUILD SUCCESS (exit code 0)
