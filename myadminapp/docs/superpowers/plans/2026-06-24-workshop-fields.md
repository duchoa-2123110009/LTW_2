# Workshop Fields Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add address field to Workshop, fix time display and seat availability on frontend

**Architecture:** Backend-first: entity → DTO → service → frontend display

**Tech Stack:** Spring Boot 3.5.6 (Java 21), React 19

---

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

---

### Task 2: Add address field to WorkshopDTO

**Files:**
- Modify: `D:\example05\src\main\java\com\duchoa\example05\payloads\WorkshopDTO.java`

- [ ] **Step 1: Add address field after instructor**

```java
    private String instructor;

    private String address;
```

- [ ] **Step 2: Run the app to verify**

Run: `mvn compile -f D:\example05\pom.xml`
Expected: BUILD SUCCESS

---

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

---

### Task 4: Update WorkshopDetail.jsx — address & time

**Files:**
- Modify: `D:\Frontend_Java\src\pages\products\WorkshopDetail.jsx`

- [ ] **Step 1: Replace hardcoded location with workshop.address**

Lines 260-262:
```jsx
                      <p style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)', margin: 0 }}>Location</p>
                      <p style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, margin: 0 }}>{workshop.address || "To be announced"}</p>
```

- [ ] **Step 2: Add time display after schedule date**

Lines 155-168 (hero section), after the `scheduleDate` span:
```jsx
                  <div className="d-flex align-items-center gap-2">
                    <span className="material-symbols-outlined">schedule</span>
                    <span style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600 }}>
                      {workshop.schedule ? new Date(workshop.schedule).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "TBD"}
                    </span>
                  </div>
```

- [ ] **Step 3: Start frontend to verify**

Run: `npm start` in `D:\Frontend_Java`
Expected: App starts without errors

---

### Task 5: Update Workshop cards with date & seats

**Files:**
- Modify: `D:\Frontend_Java\src\pages\home\WorkshopCard.jsx`
- Modify: `D:\Frontend_Java\src\components\WorkshopCard.jsx`

- [ ] **Step 1: Add date/time/address/seats to pages/home/WorkshopCard.jsx**

After the price line (line 52), before closing `card-body`:
```jsx
          <p className="text-muted small mb-0">
            {workshop.schedule ? new Date(workshop.schedule).toLocaleDateString("vi-VN") : ""}
            {workshop.schedule ? " - " + new Date(workshop.schedule).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0"><span className="material-symbols-outlined" style={{ fontSize: 14 }}>location_on</span> {workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
```

- [ ] **Step 2: Add date/time/address/seats to components/WorkshopCard.jsx**

After the discount line (line 47), before `button`:
```jsx
          <p className="text-muted small mb-0">
            {workshop.schedule ? new Date(workshop.schedule).toLocaleDateString("vi-VN") + " - " + new Date(workshop.schedule).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0">{workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
```

- [ ] **Step 3: Verify frontend compiles**

Run: `npm start` in `D:\Frontend_Java`
Expected: No errors
